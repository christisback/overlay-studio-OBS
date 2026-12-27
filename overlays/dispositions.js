/* Overlay Studio — tout ce qui dépend du TYPE de stream : textes et emplacements (toile 2560 × 1440).
   Utilisé par ecran.html (dessin) ET par le générateur (placement dans OBS) : les deux restent alignés. */
const TYPES = {
  gaming: {
    cam: { bd: [1712, 836, 800, 450], bg: [48, 836, 800, 450], hd: [1712, 70, 800, 450], hg: [48, 70, 800, 450] },
    grosse: [480, 190, 1600, 900],
    fr: { scenes: ['Début', 'Gaming', 'Pause', 'Fin'], debut: ['ÇA COMMENCE', 'BIENTÔT', 'Va te chercher une collation, on part la game!'],
          parti: "C'EST PARTI!", pause: ['PAUSE', 'DE RETOUR BIENTÔT'], depuis: 'En pause depuis',
          fin: ["MERCI D'ÊTRE VENUS!", 'Laisse un follow ✦ On se revoit au prochain live!'], gros: 'GG',
          msg: 'Bienvenue dans la game!  ✦  Laisse un follow pour pas manquer les prochains lives  ✦  GG à tout le monde!' },
    en: { scenes: ['Starting', 'Gaming', 'Break', 'Ending'], debut: ['STARTING', 'SOON', 'Grab a snack, the game is about to start!'],
          parti: "LET'S GO!", pause: ['BREAK', 'BE RIGHT BACK'], depuis: 'On break for',
          fin: ['THANKS FOR WATCHING!', 'Hit follow ✦ See you next stream!'], gros: 'GG',
          msg: 'Welcome to the stream!  ✦  Hit follow so you never miss a live  ✦  GG everyone!' },
  },
  cinema: {
    film: [60, 60, 1920, 1080],
    cam: { bd: [2010, 850, 490, 276] },
    grosse: [480, 190, 1600, 900],
    panneau: [2010, 60, 490, 740],
    fr: { scenes: ['Début', 'Film', 'Entracte', 'Générique'], debut: ['LA SÉANCE', 'COMMENCE BIENTÔT', 'Va te chercher du pop-corn, le film commence!'],
          parti: 'PLACE AU FILM!', pause: ['ENTRACTE', 'LE FILM REPREND BIENTÔT'], depuis: 'Entracte depuis',
          fin: ["MERCI D'AVOIR REGARDÉ!", 'On se revoit au prochain film!'], gros: 'FIN', affiche: 'EN CE MOMENT', titre: 'Le film de ce soir',
          msg: 'Bon film tout le monde!  ✦  Pas de divulgâcheurs dans le chat  ✦  Laisse un follow pour la prochaine soirée cinéma!' },
    en: { scenes: ['Starting', 'Movie', 'Intermission', 'Credits'], debut: ['THE SHOW', 'STARTS SOON', 'Grab your popcorn, the movie is about to start!'],
          parti: 'ROLL THE FILM!', pause: ['INTERMISSION', 'THE MOVIE RESUMES SOON'], depuis: 'Intermission for',
          fin: ['THANKS FOR WATCHING!', 'See you at the next movie night!'], gros: 'THE END', affiche: 'NOW SHOWING', titre: "Tonight's movie",
          msg: 'Enjoy the movie everyone!  ✦  No spoilers in the chat  ✦  Hit follow for the next movie night!' },
  },
  irl: {
    cam: { plein: [0, 0, 2560, 1440] },
    fr: { scenes: ['Début', 'Jasette', 'Pause', 'Fin'], debut: ['ON JASE', 'BIENTÔT', 'Installe-toi confortable, on part ça!'],
          parti: 'ON EST LIVE!', pause: ['PAUSE', 'JE REVIENS'], depuis: 'En pause depuis',
          fin: ["MERCI D'ÊTRE PASSÉS!", 'À la prochaine jasette!'], gros: 'BYE!',
          msg: 'Bienvenue!  ✦  Dis allô dans le chat  ✦  Laisse un follow pour la prochaine jasette!' },
    en: { scenes: ['Starting', 'Just Chatting', 'Break', 'Ending'], debut: ['JUST CHATTING', 'SOON', 'Get comfy, we start soon!'],
          parti: "WE'RE LIVE!", pause: ['BREAK', 'BE RIGHT BACK'], depuis: 'On break for',
          fin: ['THANKS FOR STOPPING BY!', 'See you next time!'], gros: 'BYE!',
          msg: 'Welcome!  ✦  Say hi in the chat  ✦  Hit follow for the next stream!' },
  },
  musique: {
    cam: { gauche: [60, 60, 1680, 945] },
    grosse: [0, 0, 2560, 1440],
    panneau: [1800, 60, 700, 945],
    fr: { scenes: ['Début', 'En spectacle', 'Pause', 'Fin'], debut: ['LE SHOW', 'COMMENCE BIENTÔT', 'Monte le volume!'],
          parti: 'ON Y VA!', pause: ['PAUSE', 'ON REMET ÇA BIENTÔT'], depuis: 'En pause depuis',
          fin: ['MERCI!', "Merci pour l'écoute ✦ On se revoit au prochain show!"], gros: 'ENCORE!', affiche: 'EN ÉCOUTE', titre: 'Le set de ce soir',
          msg: 'Bienvenue au show!  ✦  Tes demandes spéciales dans le chat  ✦  Laisse un follow!' },
    en: { scenes: ['Starting', 'Live Show', 'Break', 'Ending'], debut: ['THE SHOW', 'STARTS SOON', 'Turn it up!'],
          parti: 'HERE WE GO!', pause: ['BREAK', 'BACK IN A MINUTE'], depuis: 'On break for',
          fin: ['THANK YOU!', 'Thanks for listening ✦ See you at the next show!'], gros: 'ENCORE!', affiche: 'NOW PLAYING', titre: "Tonight's set",
          msg: 'Welcome to the show!  ✦  Song requests in the chat  ✦  Hit follow!' },
  },
  podcast: {
    cam: { large: [0, 0, 2560, 1440] },   // rempli par grillePodcast() selon le nombre de personnes
    fr: { scenes: ['Début', 'Plan large', 'Pause', 'Fin'], debut: ['LE PODCAST', 'COMMENCE BIENTÔT', 'Installe-toi, on commence dans quelques minutes!'],
          parti: 'ON EST EN ONDES!', pause: ['PAUSE', 'ON REVIENT TOUT DE SUITE'], depuis: 'En pause depuis',
          fin: ["MERCI D'AVOIR ÉCOUTÉ!", "Abonne-toi pour ne pas manquer le prochain épisode!"], gros: 'À+',
          titre: 'Épisode', cam: 'Cam', regie: 'Régie auto',
          msg: 'Bienvenue au podcast!  ✦  Pose tes questions dans le chat  ✦  Abonne-toi pour le prochain épisode!' },
    en: { scenes: ['Starting', 'Wide shot', 'Break', 'Ending'], debut: ['THE PODCAST', 'STARTS SOON', 'Get comfy, we start in a few minutes!'],
          parti: "WE'RE ON AIR!", pause: ['BREAK', 'BE RIGHT BACK'], depuis: 'On break for',
          fin: ['THANKS FOR LISTENING!', "Subscribe so you don't miss the next episode!"], gros: 'BYE!',
          titre: 'Episode', cam: 'Cam', regie: 'Auto director',
          msg: 'Welcome to the podcast!  ✦  Ask your questions in the chat  ✦  Subscribe for the next episode!' },
  },
};
const CAM_PAUSE = [800, 760, 960, 540];

/* Podcast : emplacement de chaque webcam dans le plan large, selon le nombre de personnes (2 à 4) */
function grillePodcast(nb, avecTitre) {   // avecTitre : à 4, on laisse de la place en haut pour le titre
  if (nb <= 2) return [[60, 300, 1200, 675], [1300, 300, 1200, 675]];
  if (nb === 3) return [[60, 400, 780, 439], [890, 400, 780, 439], [1720, 400, 780, 439]];
  if (avecTitre) return [[260, 130, 1000, 562], [1300, 130, 1000, 562], [260, 732, 1000, 562], [1300, 732, 1000, 562]];
  return [[220, 70, 1040, 585], [1300, 70, 1040, 585], [220, 705, 1040, 585], [1300, 705, 1040, 585]];
}
/* Podcast : nom de la scène d'une personne (« Cam – Alex ») */
function sceneCam(lg, nom) { return TYPES.podcast[lg].cam + ' – ' + nom; }

/* Rectangle de la cam de l'écran principal, selon le type et le coin choisi */
function rectCam(type, coin) {
  const c = TYPES[type].cam;
  return c[coin] || Object.values(c)[0];
}

/* Couleurs et polices des thèmes (aussi utilisées pour les icônes du Stream Deck) */
const THEMES = {
  neon:  { nom: { fr: 'Néon synthwave', en: 'Neon synthwave' }, c1: '#ff2bd6', c2: '#00f0ff', c3: '#8a2bff', c4: '#ffe14d', fond: '#07021a', police: 'Orbitron' },
  cyber: { nom: { fr: 'Cyberpunk', en: 'Cyberpunk' }, c1: '#fcee0a', c2: '#00f0ff', c3: '#ff003c', c4: '#ffffff', fond: '#0a0a0f', police: 'Chakra Petch' },
  pixel: { nom: { fr: 'Pixel 8-bit', en: 'Pixel 8-bit' }, c1: '#ff004d', c2: '#29adff', c3: '#00e436', c4: '#ffec27', fond: '#1d2b53', police: 'Press Start 2P' },
  luxe:  { nom: { fr: 'Or et noir luxe', en: 'Gold & black luxury' }, c1: '#d4af37', c2: '#f5e6a8', c3: '#8a6d1f', c4: '#fff4cf', fond: '#0b0905', police: 'Cinzel' },
  // Lot 2 — cinéma
  retro:     { nom: { fr: 'Salle rétro', en: 'Retro theater' }, c1: '#e63946', c2: '#ffd166', c3: '#8b0f1f', c4: '#fff3d6', fond: '#1a0306', police: 'Limelight' },
  noir:      { nom: { fr: 'Film noir', en: 'Film noir' }, c1: '#f2f2f2', c2: '#c9c9c9', c3: '#777777', c4: '#e8dfc8', fond: '#050505', police: 'Special Elite' },
  drivein:   { nom: { fr: 'Drive-in 50s', en: '50s drive-in' }, c1: '#ff4f9a', c2: '#2ee6d6', c3: '#ff9f1c', c4: '#fff4d6', fond: '#140f3a', police: 'Lobster' },
  hollywood: { nom: { fr: 'Hollywood', en: 'Hollywood' }, c1: '#f5c542', c2: '#ffffff', c3: '#c8102e', c4: '#ffe9a8', fond: '#07070d', police: 'Playfair Display' },
};

/* Fenêtre de chat de l'écran principal : [x, y, l, h] et si elle est visible au départ.
   Gaming : du côté opposé à la cam ; IRL : à droite ; cinéma, musique, podcast : cachée au départ (touche CHAT). */
function zoneChat(type, coin) {
  if (type === 'gaming') return { r: [(coin || 'bd')[1] === 'd' ? 40 : 1960, 120, 560, 900], visible: true };
  if (type === 'irl') return { r: [1960, 120, 560, 900], visible: true };
  if (TYPES[type].panneau) return { r: TYPES[type].panneau, visible: false };
  return { r: [1960, 120, 560, 900], visible: false };
}
