# Overlay Studio

<p align="center"><img src="images/logo.png" alt="Overlay Studio" width="800"></p>

**[English](#english) | [Français](#français)**

**[Leave a tip / Laisser un pourboire](https://ko-fi.com/christisback)**

![Overlay Studio](images/page.png)

## English

Create your OBS overlays and Stream Deck keys in a few clicks. It's a page that opens in your browser: nothing to install, and nothing you type is sent over the Internet.

### What it does

- **5 stream types**: gaming, movie night, IRL, music and podcast.
- **8 themes**, with Starting (countdown), Break and Ending screens.
- **Mics already set up**: background noise, silences, volume and limiter.
- **Alerts and chat**: paste as many alert URLs as you want.
- **Podcasts with 2, 3 or 4 people**: the auto director puts whoever is talking on screen.
- **Stream Deck** Mini, 15-key or XL, with 10 key styles.

### Screenshots

The 8 themes, on the Starting screen:

![The 8 themes](images/themes.png)

A podcast with 3 people, in the Film noir theme:

![Podcast](images/podcast.png)

The 10 Stream Deck key styles. For each style, the top row shows the keys when they are on, and the bottom row when they are off:

![Key styles](images/touches.png)

### Setup

1. Click **Code → Download ZIP**, then unzip the folder somewhere it will stay. OBS loads the screens from this folder.
2. Open **Overlay Studio.html** and make your choices. You can switch to French at the top. The preview updates live.
3. Click **Create my OBS collection**.
4. In OBS: **Scene Collection → Import**, pick the file, then select your new collection.
5. For the Stream Deck: install Elgato's free "OBS Studio" plugin, click **Create my Stream Deck profile**, then double-click the file you get.

Your existing scenes and profiles are not touched. The full guide is in [README - LISEZMOI.txt](README%20-%20LISEZMOI.txt).

You need OBS Studio 30 or newer, on Windows. The Mac version is in beta. The keys need Stream Deck 6.5 or newer.

> **Don't share the files the page creates for you.** They can contain your WebSocket password and your private alert URLs.

### Adjust the auto director

In a podcast, the auto director reads the level of each mic and switches the camera for you. You can change its settings while OBS is running, and the changes apply right away.

![Auto director settings](images/director.png)

**Once, before you create your collection:** in OBS, open **Tools → WebSocket Server Settings** and check **Enable WebSocket server**. Copy the port and password into the Overlay Studio page.

**To open the settings in OBS:**

1. In the **Scenes** list, click the **Auto director** scene.
2. In the **Sources** list, right-click **Auto director (do not delete)**.
3. Click **Interact**. The settings open in their own window.
4. Go back to your **Wide shot** scene. The settings window stays open, and the director starts switching cameras again.

Do this before you go live: clicking the Auto director scene puts it on screen for your viewers, unless OBS is in Studio Mode.

**You can also open them from the Overlay Studio page:** choose **Podcast**, enter the same names, port and password as in your collection, then click **Open the director settings**.

**What to change:**

| Problem | Setting |
|---|---|
| The camera doesn't come up when someone talks | Move that person's mic slider to the left |
| The camera comes up when nobody is talking | Move that person's mic slider to the right |
| The wrong person comes up | Raise **Ignore the neighbor's voice** |
| It switches too often | Raise **Minimum shot length** |
| It reacts too slowly | Lower **Reaction** |

To set a mic, have one person talk at a time. The bar should go past the white line when they talk, and stay below it when they are quiet.

**To turn it on or off,** press the **AUTO** key on the Stream Deck, or the button at the top of the settings. If you switch scenes by hand, the director waits 15 seconds before it takes over again.

### License

Overlay Studio is free. You can use it on your streams, even if they make money, change it and share it. You can't sell it. The full text is in [LICENSE](LICENSE).

Fonts are under the [SIL Open Font License](overlays/polices/OFL.txt). Sounds are royalty-free, and their sources are listed in [sons](sons/).

### Tips

Overlay Studio is free and will stay free. If you want to support me, you can [leave a tip on Ko-fi](https://ko-fi.com/christisback). Thank you!

<p align='center'><a href='https://ko-fi.com/christisback'><img src='images/tip_en.png' alt='Leave a tip on Ko-fi' width='450'></a></p>

## Français

Crée tes overlays OBS et tes touches de Stream Deck en quelques clics. C'est une page qui s'ouvre dans ton navigateur : rien à installer, et rien de ce que tu y écris n'est envoyé sur Internet.

### Ce que ça fait

- **5 types de stream** : gaming, cinéma, IRL, musique et podcast.
- **8 thèmes**, avec les écrans Début (compte à rebours), Pause et Fin.
- **Micros déjà réglés** : bruit de fond, silences, volume et limiteur.
- **Alertes et chat** : colle autant d'adresses d'alertes que tu veux.
- **Podcast à 2, 3 ou 4 personnes** : la régie automatique met à l'écran la personne qui parle.
- **Stream Deck** Mini, 15 touches ou XL, avec 10 styles de touches.

Les captures d'écran sont dans la [partie en anglais](#screenshots).

### Installation

1. Clique sur **Code → Download ZIP**, puis décompresse le dossier à un endroit où il va rester. OBS lit les écrans dans ce dossier.
2. Ouvre **Overlay Studio.html** et fais tes choix. Si la page est en anglais, clique sur **Français** en haut. L'aperçu change en direct.
3. Clique sur **Créer ma collection OBS**.
4. Dans OBS : **Collection de scènes → Importer**, choisis le fichier, puis sélectionne ta nouvelle collection.
5. Pour le Stream Deck : installe le plugin gratuit « OBS Studio » d'Elgato, clique sur **Créer mon profil Stream Deck**, puis double-clique sur le fichier reçu.

Tes anciennes scènes et tes anciens profils ne sont pas touchés. Le guide complet est dans [README - LISEZMOI.txt](README%20-%20LISEZMOI.txt).

Il te faut OBS Studio 30 ou plus récent, sur Windows. La version Mac est en bêta. Pour les touches, il te faut Stream Deck 6.5 ou plus récent.

> **Ne partage pas les fichiers que la page crée pour toi.** Ils peuvent contenir ton mot de passe WebSocket et tes adresses d'alertes privées.

### Régler la régie automatique

Dans un podcast, la régie automatique lit le niveau de chaque micro et change de caméra pour toi. Tu peux modifier ses réglages pendant qu'OBS roule, et ça s'applique tout de suite.

**Une seule fois, avant de créer ta collection :** dans OBS, ouvre **Outils → Paramètres du serveur WebSocket** et coche **Activer le serveur WebSocket**. Copie le port et le mot de passe dans la page Overlay Studio.

**Pour ouvrir les réglages dans OBS :**

1. Dans la liste **Scènes**, clique sur la scène **Régie auto**.
2. Dans la liste **Sources**, fais un clic droit sur **Régie auto (ne pas supprimer)**.
3. Clique sur **Interagir**. Les réglages s'ouvrent dans leur propre fenêtre.
4. Retourne à ta scène **Plan large**. La fenêtre des réglages reste ouverte, et la régie recommence à changer de caméra.

Fais-le avant d'être en direct : cliquer sur la scène Régie auto la met à l'écran pour ton public, sauf si OBS est en mode Studio.

**Tu peux aussi les ouvrir à partir de la page Overlay Studio :** choisis **Podcast**, entre les mêmes noms, port et mot de passe que dans ta collection, puis clique sur **Ouvrir les réglages de la régie**.

**Quoi changer :**

| Problème | Réglage |
|---|---|
| La caméra ne sort pas quand quelqu'un parle | Glisse le curseur de son micro vers la gauche |
| La caméra sort quand personne ne parle | Glisse le curseur de son micro vers la droite |
| La mauvaise personne sort | Monte **Ignorer la voix du voisin** |
| Ça change trop souvent | Monte **Durée minimum d'un plan** |
| Ça réagit trop lentement | Baisse **Réaction** |

Pour régler un micro, faites parler une personne à la fois. La barre doit dépasser la ligne blanche quand elle parle, et rester en dessous quand elle se tait.

**Pour l'allumer ou l'éteindre,** appuie sur la touche **AUTO** du Stream Deck, ou sur le bouton en haut des réglages. Si tu changes de scène à la main, la régie attend 15 secondes avant de reprendre.

### Licence

Overlay Studio est gratuit. Tu peux l'utiliser sur tes streams, même s'ils te rapportent de l'argent, le modifier et le partager. Tu ne peux pas le vendre. Le texte complet est dans [LICENSE](LICENSE).

Les polices sont sous licence [SIL Open Font License](overlays/polices/OFL.txt). Les sons sont libres de droits, et leurs sources sont dans [sons](sons/).

### Pourboires

Overlay Studio est gratuit et va le rester. Si tu veux m'encourager, tu peux [laisser un pourboire sur Ko-fi](https://ko-fi.com/christisback). Merci!

<p align='center'><a href='https://ko-fi.com/christisback'><img src='images/tip_fr.png' alt='Laisse un pourboire sur Ko-fi' width='450'></a></p>
