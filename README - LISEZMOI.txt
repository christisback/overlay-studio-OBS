OVERLAY STUDIO
==============

ENGLISH
-------
Overlay Studio is free. Thanks for trying it!

1. Unzip this folder somewhere it will STAY (e.g. Documents\Overlay Studio).
   OBS loads the screens from this folder. If you move it later, redo steps 2 and 3.
2. Open "Overlay Studio.html" (double-click, it opens in your browser).
   Enter your name, pick your stream type (Gaming, Movie night, IRL, Music, Podcast), theme and texts.
   The preview updates live.
3. Click "Create my OBS collection". A .json file lands in your Downloads.
4. In OBS: Scene Collection menu → Import → "…" → pick the file → Import.
   Then Scene Collection menu → choose "Overlay Studio - YourName".
5. In the main scene (Gaming, Movie, Just Chatting or Live Show), double-click "My webcam" and pick
   your camera. Movie night: also double-click "My movie" and pick your video player window.

You get 4 scenes: Starting (countdown), the main scene, Break, Ending.
Hidden bonus in the main scene: "Big cam", "Glitch effect" (and the chat for Movie / Music).
Show them with the eye icon in OBS, a hotkey or a Stream Deck key.

STREAM DECK (optional)
6. In section 7 of the page, pick your model (Mini, 15-key Stream Deck or XL),
   then click "Create my Stream Deck profile".
7. In the Stream Deck app, install Elgato's "OBS Studio" plugin (Marketplace, free).
8. Double-click the .streamDeckProfile file: the profile is added to your Stream Deck.
   The keys work when OBS is open with your Overlay Studio collection.

   "Key style": 10 styles to choose from. The preview updates right away.

MICS
Each mic comes with 4 filters already set: background noise, silences, even volume and limiter.
To change them: in the OBS audio mixer, mic menu → Filters. If the start of a soft voice's sentences gets cut,
lower both thresholds in filter 2. If you play an instrument into the mic, turn off filter 1.

ALERTS
Paste one URL per line, as many as you want. From 2 URLs up, they are grouped in the "My alerts" scene.
These URLs are private: don't show them live and don't share the files the page creates.

CHAT
The "My chat" source is always created, inside a frame in your theme's colors. If you didn't paste your chat URL
in the page, double-click "My chat" in OBS and paste it there.
Twitch: you can type just your channel name, the page builds the chat URL for you.

PODCAST AND AUTO DIRECTOR (2 to 4 people, one mic per person)
- Each person gets a "Cam – name" scene, a webcam and a mic ("Mic – name"), plus a "Wide shot".
- The director puts whoever is talking on screen: wide shot when several people talk or after 5 seconds of
  silence. It never touches the Starting, Break and Ending scenes.
- Once: in OBS, Tools → WebSocket Server Settings → check "Enable WebSocket server". Enter the same port and
  password in the page before creating your collection.
- If you switch scenes by hand, the director waits 15 seconds before taking over again.
- Stream Deck AUTO key (or the eye of the source in the "Auto director" scene): turns the director on or off.

LIVE DIRECTOR SETTINGS
- In the Overlay Studio page (Podcast type): "Open the director settings", with OBS running. Use the same names, port and
  password as in your collection. Or in OBS: click the "Auto director" scene, then right-click the
  "Auto director (do not delete)" source → Interact. Then go back to your "Wide shot" scene: the window stays open.
  Do it before you go live, because the "Auto director" scene goes on screen.
- 1) Set your mic volumes in OBS first. 2) One person at a time: when they talk, the bar goes past the white line; when
  they are quiet, it stays below. Slider to the left = more sensitive.
- Wrong camera comes up: raise "Ignore the neighbor's voice", or make that mic less sensitive.
- Too many cuts: raise "Minimum shot length". Too slow: lower "Reaction".
- Everything applies right away and OBS keeps your settings.

TV DIRECTOR (podcast)
- "Extra cameras": click "Add a camera" (up to 8), name it and pick "Wide shot" or "Side".
  The first wide camera becomes the "Wide shot" scene, with the title on top. The "Everyone" scene shows all webcams in a grid.
  In OBS, double-click each "Camera – …" to pick the right device.
- Several USB cameras: plug them into different ports on the computer, not all into the same USB hub.
- "Zoom": one "Zoom – name" scene per person, using the same webcam closer up (no extra camera needed).
- When one person talks for a while, the director switches angles: their camera, their zoom, their camera,
  side shot… In silence or when several talk, it rotates between the wide shots. Pick the delay in the page
  ("Never" = simple director).
- To adjust a zoom: in the "Zoom – name" scene, move or resize the webcam with the mouse.

PODCAST STREAM DECK KEYS (on several pages: ▶ and ◀ keys switch pages)
- Scenes, cameras, mute per mic, AUTO, LIVE, REC (same as the other types).
- VOLUME + / −: raises or lowers one person's mic by 3 dB.
- NAME: shows or hides the person's name on their camera.
- TOPIC: shows the topic card. Each time it appears, it moves to the next topic in your list.
- SOUNDS (INTRO, APPLAUSE, LAUGH, DRUMS): double-click "Sound – …" once in OBS ("Sounds" scene) to pick your file.
- CHAPTER: adds a marker to the recording. Needs the "Hybrid MP4" format (Settings → Output → Recording),
  OBS 30.2 or newer.
- REPLAY turns on the replay buffer, CLIP saves the last seconds. Enable once: Settings → Output → Replay Buffer.

Your existing scenes and Stream Deck profiles are not touched: everything is added separately.

Works with OBS Studio 30+ and Stream Deck 6.5+, on Windows. Mac: beta.

FRANÇAIS
--------
Overlay Studio est gratuit. Merci de l'essayer!

1. Décompresse ce dossier à un endroit où il va RESTER (ex. : Documents\Overlay Studio).
   OBS va chercher les écrans dans ce dossier. Si tu le déplaces plus tard, refais les étapes 2 et 3.
2. Ouvre « Overlay Studio.html » (double-clic, il s'ouvre dans ton navigateur).
   Entre ton nom, choisis ton type de stream (Gaming, Cinéma, IRL, Musique, Podcast), ton thème et tes textes.
   L'aperçu change en direct.
3. Clique sur « Créer ma collection OBS ». Un fichier .json arrive dans tes Téléchargements.
4. Dans OBS : menu Collection de scènes → Importer → « … » → choisis le fichier → Importer.
   Puis menu Collection de scènes → choisis « Overlay Studio - TonNom ».
5. Dans la scène principale (Gaming, Film, Jasette ou En spectacle), double-clique sur « Ma webcam »
   et choisis ta caméra. Cinéma : double-clique aussi sur « Mon film » et choisis la fenêtre de ton lecteur.

Tu as 4 scènes : Début (compte à rebours), la scène principale, Pause, Fin.
Bonus cachés dans la scène principale : « Grosse cam », « Effet glitch » (et le chat en Cinéma / Musique).
Rends-les visibles avec l'œil dans OBS, un raccourci clavier ou une touche de Stream Deck.

STREAM DECK (facultatif)
6. Dans la section 7 de la page, choisis ton modèle (Mini, Stream Deck 15 touches ou XL),
   puis clique sur « Créer mon profil Stream Deck ».
7. Dans l'app Stream Deck, installe le plugin « OBS Studio » d'Elgato (Marketplace, gratuit).
8. Double-clique sur le fichier .streamDeckProfile reçu : le profil s'ajoute à ton Stream Deck.
   Les touches fonctionnent quand OBS est ouvert avec ta collection Overlay Studio.

   « Style des touches » : 10 styles au choix. L'aperçu change tout de suite.

MICROS
Chaque micro arrive avec 4 filtres déjà réglés : bruit de fond, silences, volume égal et limiteur.
Pour les changer : dans le mixeur audio d'OBS, menu du micro → Filtres. Si les débuts de phrase d'une voix douce sont
coupés, baisse les deux seuils du filtre 2. Si tu joues d'un instrument dans le micro, désactive le filtre 1.

ALERTES
Colle une adresse par ligne, autant que tu veux. À partir de 2 adresses, elles sont réunies dans la scène « Mes alertes ».
Ces adresses sont privées : ne les montre pas en direct et ne partage pas les fichiers créés par la page.

CHAT
La source « Mon chat » est toujours créée, dans un cadre aux couleurs du thème. Si tu n'as pas collé
l'adresse de ton chat dans la page, double-clique sur « Mon chat » dans OBS et colle-la là.
Twitch : tu peux écrire seulement le nom de ta chaîne, la page fait l'adresse du chat toute seule.

PODCAST ET RÉGIE AUTOMATIQUE (2 à 4 personnes, un micro par personne)
- Chaque personne a sa scène « Cam – nom », sa webcam et son micro (« Micro – nom »), plus un « Plan large ».
- La régie met à l'écran la caméra de la personne qui parle : plan large quand plusieurs parlent ou après
  5 secondes de silence. Elle ne touche jamais aux scènes Début, Pause et Fin.
- À faire une fois : dans OBS, Outils → Paramètres du serveur WebSocket → coche « Activer le serveur WebSocket ».
  Entre le même port et le même mot de passe dans la page avant de créer ta collection.
- Si tu changes de scène à la main, la régie attend 15 secondes avant de reprendre.
- Touche AUTO du Stream Deck (ou l'œil de la source dans la scène « Régie auto ») : allume ou éteint la régie.

RÉGLER LA RÉGIE EN DIRECT
- Dans la page Overlay Studio (type Podcast) : « Ouvrir les réglages de la régie », avec OBS ouvert. Mets les mêmes noms,
  port et mot de passe que dans ta collection. Ou dans OBS : clique sur la scène « Régie auto », puis clic droit sur la source
  « Régie auto (ne pas supprimer) » → Interagir. Retourne ensuite à ta scène « Plan large » : la fenêtre reste ouverte.
  À faire avant d'être en direct, parce que la scène « Régie auto » se met à l'écran.
- 1) Règle d'abord le volume des micros dans OBS. 2) Une personne à la fois : quand elle parle, la barre dépasse la ligne
  blanche ; quand elle se tait, la barre reste en dessous. Curseur vers la gauche = plus sensible.
- La mauvaise caméra sort : monte « Ignorer la voix du voisin », ou rends ce micro moins sensible.
- Ça change trop souvent : allonge la « Durée minimum d'un plan ». Trop lent : baisse la « Réaction ».
- Tout s'applique tout de suite et OBS garde tes réglages.

RÉGIE TÉLÉ (podcast)
- « Caméras en plus » : clique sur « Ajouter une caméra » (8 au maximum), donne-lui un nom et choisis « Plan large » ou « De côté ».
  La première caméra large devient la scène « Plan large », avec le titre en haut. La scène « Tous ensemble » montre toutes les
  webcams dans une grille. Dans OBS, double-clique sur chaque « Caméra – … » pour choisir la bonne caméra.
- Plusieurs caméras USB : branche-les sur des prises différentes de l'ordinateur, pas toutes sur le même multiprise USB.
- « Zoom » : une scène « Zoom – nom » par personne, avec la même webcam rapprochée (pas besoin d'une autre caméra).
- Quand une personne parle longtemps, la régie change d'angle : sa caméra, son zoom, sa caméra, plan de côté…
  En silence ou quand plusieurs parlent, elle alterne entre les plans larges. Choisis le délai dans la page
  (« Jamais » = régie simple).
- Le zoom est réglable : dans la scène « Zoom – nom », déplace ou agrandis la webcam avec la souris.

TOUCHES PODCAST DU STREAM DECK (sur plusieurs pages : touches ▶ et ◀ pour changer de page)
- Couleurs : bleu = caméra, orange = zoom, mauve = scène, vert = micro ouvert, ROUGE = micro coupé, JAUNE = à l'écran maintenant.
- XL : chaque personne a sa colonne (caméra, micro, zoom). À droite, les autres caméras. En bas, les scènes et le direct.
- Scènes, caméras, muet par micro, AUTO, LIVE, REC (comme les autres types).
- VOLUME + / − : monte ou baisse le micro d'une personne de 3 dB.
- NOM : affiche ou cache le nom de la personne sur sa caméra.
- SUJET : affiche la carte du sujet. Chaque fois qu'elle apparaît, elle passe au sujet suivant de ta liste.
- SONS (INTRO, BRAVO, RIRE, TAMBOUR) : double-clique une fois sur « Son – … » dans OBS (scène « Sons »)
  pour choisir ton fichier son.
- CHAPITRE : ajoute un repère dans l'enregistrement. Il faut le format « MP4 hybride »
  (Paramètres → Sortie → Enregistrement), OBS 30.2 ou plus récent.
- MÉMOIRE allume la mémoire de relecture, CLIP enregistre les dernières secondes. À activer une fois :
  Paramètres → Sortie → Mémoire de relecture.

Tes anciennes scènes et tes anciens profils Stream Deck ne sont pas touchés : tout est ajouté à part.
Pour revenir à tes anciennes scènes : menu Collection de scènes → ton ancienne collection.

Fonctionne avec OBS Studio 30 ou plus récent et Stream Deck 6.5 ou plus récent, sur Windows. Mac : bêta.

Polices / Fonts : SIL Open Font License 1.1 (overlays/polices/OFL.txt).
License: free. You can use it (even on streams that make money), change it and share it, but not sell it (see LICENSE).
Licence : gratuit. Tu peux l'utiliser (même sur des streams qui te rapportent), le modifier et le partager, mais pas le vendre (voir LICENSE).
