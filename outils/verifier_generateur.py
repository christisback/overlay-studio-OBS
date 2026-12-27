"""Vérifie le générateur : pour chaque type, ouvre la page en mode essai (Edge sans fenêtre),
contrôle la collection OBS et le profil Stream Deck produits.
Usage : python -I verifier_generateur.py [dossier_sortie]"""
import tempfile, base64, io, json, re, subprocess, sys, zipfile, os, html
from pathlib import Path

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
PAGE = Path(__file__).resolve().parent.parent / "Overlay Studio.html"
SORTIE = Path(sys.argv[1]) if len(sys.argv) > 1 else None
CODES = {"mini": "20GAI9901", "moyen": "20GAA9902", "xl": "20GAT9902"}
erreurs = []

def dom(ty, t, deck, extra=""):
    url = PAGE.as_uri() + f"?essai=1&ty={ty}&t={t}&deck={deck}{extra}"
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as prof:
      r = subprocess.run([EDGE, "--headless=new", "--user-data-dir=" + prof, "--disable-gpu", "--virtual-time-budget=4000", "--dump-dom", url],
                       capture_output=True, text=True, encoding="utf-8")
    return r.stdout

def verifier(ty, t, deck, extra="", nom=None):
    d = dom(ty, t, deck, extra)
    col = re.findall(r'<pre id="essai">(\{.*?)</pre>', d, re.S)
    prof = re.findall(r'<pre id="essai_deck">([A-Za-z0-9+/=]+)</pre>', d)
    if not col or not prof:
        erreurs.append(f"{ty}/{deck}: sortie essai absente"); return
    c = json.loads(html.unescape(col[-1]))
    noms = {s["name"]: s for s in c["sources"]}
    scenes = [s for s in c["sources"] if s["id"] == "scene"]
    plusieurs = re.search(r"&al=(\d+)", extra)
    assert (len(scenes) == 4 + bool(plusieurs) or ty == "podcast") and [s["name"] for s in scenes] == [x["name"] for x in c["scene_order"]]
    tous = [s["name"] for s in c["sources"]]
    if len(set(tous)) != len(tous): erreurs.append(f"{ty}: noms en double {[n for n in tous if tous.count(n) > 1]}")
    for s in scenes:
        for it in s["settings"]["items"]:
            if it["name"] not in noms or noms[it["name"]]["uuid"] != it["source_uuid"]:
                erreurs.append(f"{ty}: élément {it['name']} sans source")
    for s in scenes:
        for it in s["settings"]["items"]:
            r = it.get("pos_rel"); b = it.get("bounds_rel")
            if not r or abs((r["x"] * 720 + 1280) * c["resolution"]["x"] / 2560 - it["pos"]["x"]) > 0.6 or abs(b["x"] * 720 * c["resolution"]["x"] / 2560 - it["bounds"]["x"]) > 0.6:
                erreurs.append(f"{ty}: position relative fausse pour {it['name']}")
    for src in c["sources"]:
        u = src["settings"].get("url", "")
        if u.startswith("http") and ".invalid/" not in u: erreurs.append(f"{ty}: vraie adresse web dans l'essai : {u}")
    if plusieurs:
        al = [s for s in scenes if s["name"] == "Mes alertes"]
        dans = [noms[i["name"]]["settings"]["url"] for i in al[0]["settings"]["items"]] if al else []
        if dans != [f"https://site{i+1}.invalid/a?token=x{i}" for i in range(int(plusieurs[1]))]: erreurs.append(f"{ty}: alertes {dans}")
        if sum(i["name"] == "Mes alertes" and i["visible"] for s in scenes for i in s["settings"]["items"]) < 3: erreurs.append(f"{ty}: alertes absentes des scènes")
    principale = scenes[1]
    ids = {it["id"]: it for it in principale["settings"]["items"]}
    z = zipfile.ZipFile(io.BytesIO(base64.b64decode(prof[-1])))
    if z.testzip(): erreurs.append(f"{ty}/{deck}: zip abîmé")
    pk = json.loads(z.read("package.json"))
    if pk["DeviceModel"] != CODES[deck]: erreurs.append(f"{ty}/{deck}: mauvais modèle")
    man = [n for n in z.namelist() if n.count("/") == 2 and n.endswith("manifest.json")]
    m = json.loads(z.read(man[0]))
    pages = [n for n in z.namelist() if n.count("/") == 4 and n.endswith("manifest.json")]
    attendu = len(m["Pages"]["Pages"]) + 1
    if len(pages) != attendu or (ty != "podcast" and attendu != 2): erreurs.append(f"{ty}/{deck}: {len(pages)} pages")
    audio = [v["name"] for k, v in c.items() if re.match(r"(Aux|Desktop)AudioDevice\d", k)]
    FILTRES = ["noise_suppress_filter", "noise_gate_filter", "compressor_filter", "limiter_filter"]
    mics = [v for k, v in c.items() if k.startswith("AuxAudioDevice")]
    if not mics or any([f["id"] for f in m2.get("filters", [])] != FILTRES for m2 in mics): erreurs.append(f"{ty}: filtres de micro absents")
    medias = {i["name"] for i in c["sources"] if i["id"] == "ffmpeg_source"}
    lignes, actions = [], {}
    for num, pid in enumerate(m["Pages"]["Pages"]):
      pg = next(n for n in pages if pid.upper() in n)
      acts = json.loads(z.read(pg))["Controllers"][0]["Actions"]
      if not acts: erreurs.append(f"{ty}/{deck}: page {num+1} vide")
      if len(m["Pages"]["Pages"]) > 1: lignes.append(f"   -- page {num+1}")
      for cle, a in sorted(acts.items(), key=lambda kv: tuple(map(int, kv[0].split(",")))[::-1]):
        actions[f"{num}:{cle}"] = a
        st = a["Settings"]
        octets = []
        for e in a["States"]:
            img = pg.rsplit("/", 1)[0] + "/" + e["Image"]
            if img not in z.namelist(): erreurs.append(f"{ty}/{deck}: image {img} manquante")
            else: octets.append(z.read(img))
        if (a["UUID"].endswith(".scene") or st.get("type") == "mute") and octets[0] == octets[-1]: erreurs.append(f"{ty}/{deck}: {st} même image actif / inactif")
        if a["UUID"].startswith("com.elgato.streamdeck.page"):
            if a["Plugin"]["UUID"] != "com.elgato.streamdeck.page": erreurs.append(f"{ty}: touche page sans plugin Pages")
        if a["UUID"].endswith(".scene") and st["scene"] not in [s["name"] for s in scenes]:
            erreurs.append(f"{ty}: touche scène {st['scene']} inconnue")
        if a["UUID"].endswith(".source"):
            sc = next((x for x in scenes if x["name"] == st["scene"]), None)
            it = sc and {i["id"]: i for i in sc["settings"]["items"]}.get(st["sceneitemid"])
            if not it or it["name"] != st["sceneitemname"] or st["collection"] != c["name"]:
                erreurs.append(f"{ty}: touche visibilité {st} ne correspond pas")
        if a["UUID"].endswith(".mixeraudio") and st["source"] not in audio: erreurs.append(f"{ty}: son {st['source']} inconnu")
        if a["UUID"].endswith(".source.media") and st["source"] not in medias: erreurs.append(f"{ty}: média {st['source']} inconnu")
        lignes.append(f"   {cle:>4}  {a['UUID'].split('.')[-1]:<12} {st.get('scene') or st.get('sceneitemname') or st.get('source') or st.get('name') or ''}{(' %+d' % st['step']) if 'step' in st else ''}")
    if ty == "podcast":
        nb = sum(1 for a in actions.values())
        if pk["RequiredPlugins"] != (["com.elgato.obsstudio", "com.elgato.streamdeck.page"] if len(pages) > 2 else ["com.elgato.obsstudio"]):
            erreurs.append(f"{ty}/{deck}: plugins requis {pk['RequiredPlugins']}")
    print(f"== {ty} / {t} / {deck} : scènes {[s['name'] for s in scenes]}, {len(actions)} touches")
    print("\n".join(lignes))
    if SORTIE:
        SORTIE.mkdir(parents=True, exist_ok=True)
        (SORTIE / f"essai_{nom or ty}_{deck}.streamDeckProfile").write_bytes(base64.b64decode(prof[-1]))
        (SORTIE / f"essai_{nom or ty}.json").write_text(json.dumps(c, ensure_ascii=False, indent=2), encoding="utf-8")
        for n in z.namelist():
            if n.endswith(".png") and ty == "gaming":
                (SORTIE / "icones").mkdir(exist_ok=True)
                (SORTIE / "icones" / f"{deck}_{n.rsplit('/',1)[1]}").write_bytes(z.read(n))

essais = []
def ajouter(*a): essais.append(a)
for ty, t in [("gaming", "neon"), ("cinema", "luxe"), ("irl", "pixel"), ("musique", "cyber")]:
    ajouter(ty, t, "xl")
ajouter("gaming", "cyber", "moyen")
ajouter("podcast", "neon", "xl", "&nb=3&plus=3", "podcast3")
ajouter("podcast", "cyber", "xl", "&nb=4&plus=3", "podcast4xl")
ajouter("podcast", "luxe", "moyen", "&nb=4&plus=2&zoom=0", "podcast4")
ajouter("podcast", "drivein", "mini", "&nb=2", "podcast2")
ajouter("podcast", "neon", "xl", "", "podcast_defaut")
for t in ["retro", "noir", "drivein", "hollywood"]:
    ajouter("cinema", t, "xl", "", "cinema_" + t)
ajouter("gaming", "pixel", "mini")
ajouter("gaming", "pixel", "xl", "&w=0&res=2560x1440", "sans_widgets")
ajouter("podcast", "noir", "xl", "&nb=4&plus=8&titre=Daily%20Buffer%20Podcast", "podcast_8cams")
ajouter("podcast", "noir", "moyen", "&nb=4&plus=5", "podcast_5cams")
for i, st in enumerate(["neon", "glace", "arcade", "image", "sobre", "pixel", "bd", "pastel"]):   # styles de touches
    ajouter(*(("podcast", "noir", "xl", "&nb=4&plus=3&style=" + st) if i % 2 else ("gaming", "neon", "xl", "&style=" + st)), "style_" + st)
ajouter("gaming", "neon", "xl", "&al=4", "alertes4")
ajouter("podcast", "noir", "xl", "&nb=4&al=3", "podcast_alertes3")
# Pages ouvertes 4 à la fois (chacune avec son profil Edge), puis vérifiées dans l'ordre
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(4) as ex:
    pages_lues = dict(zip([a[:3] + (a[3] if len(a) > 3 else "",) for a in essais], ex.map(lambda a: dom(*a[:4]), essais)))
dom = lambda ty, t, deck, extra="": pages_lues[(ty, t, deck, extra)]
for a in essais: verifier(*a)
print("\nERREURS :" if erreurs else "\nAucune erreur.", *erreurs, sep="\n")
