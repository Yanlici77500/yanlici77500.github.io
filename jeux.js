// ============================================================
//  C'est le seul fichier à modifier pour mettre le site à jour.
// ============================================================

window.SITE = {
  nom: "Les jeux que j'ai créés",
  intro: "Jeux vidéo jouables ou en cours de développement.",
  en: {
    nom: "The games I've made",
    intro: "Video games, playable or in development."
  }
};

// Pour ajouter un jeu : copie un bloc { ... }, colle-le tout en haut de la
// liste et change les textes. N'oublie pas la virgule après l'accolade.
// Le premier jeu de la liste est celui affiché en grand.
//
//  - liens : les pages où jouer. Avec un seul lien, "Jouer" l'ouvre ; avec
//            plusieurs, le visiteur choisit. Ils commencent par https://
//  - date  : année-mois-jour, par exemple "2026-12-28"
//  - etat  : "Jouable", "En développement", "Prototype" ou "Archivé"
//  - avec  : les personnes avec qui tu as fait le jeu (enlève la ligne sinon)
//  - image : mets l'image dans le dossier "images" (laisse "" s'il n'y en a
//            pas : une jaquette avec le titre est créée toute seule)
//  - description : entre deux accents graves ` `, saute une ligne pour
//            faire un nouveau paragraphe
//  - en    : les textes en anglais (genre, description, et titre s'il change).
//            Sans ce bloc, le texte français s'affiche aussi en anglais.
//            L'état est traduit tout seul.

window.JEUX = [
  {
    titre: "Room 12",
    liens: {
      "Game Jolt": "https://gamejolt.com/games/chambre-12/1139375",
      "itch.io": "https://yanlici.itch.io/chambre-12"
    },
    plateforme: "PC",
    genre: "Horreur",
    etat: "En développement",
    date: "2026-12-28",
    outils: "Unreal Engine",
    image: "images/room-12.webp",
    description: `Tu es dans le couloir d'une maison fermée à clé, avec une lampe torche pour seule lumière. Et quelque chose marche dans le noir.

Fouille les pièces, trouve les clés et sors. Accroupis-toi pour ne pas être entendu, cache-toi, retiens ta respiration. Économise tes piles et lis les notes pour comprendre ce qui s'est passé ici. Il y a 2 fins.

C'est une version de test (0.2.0) : dis-moi où tu es resté bloqué, ce qui t'a paru bizarre et si le jeu ramait, en précisant ta carte graphique.

Attention : sursauts et lumières qui clignotent. La progression n'est pas sauvegardée si tu quittes.

Il faut Windows 10 ou 11 (64 bits) et une carte graphique de jeu. Le jeu est en français, anglais, espagnol et allemand. Décompresse tout le dossier avant de lancer « Room 12.exe ».`,
    en: {
      genre: "Horror",
      description: `You are in the hallway of a locked house, with a flashlight as your only light. And something is walking around in the dark.

Search the rooms, find the keys and get out. Crouch so you can't be heard, hide, hold your breath. Save your batteries and read the notes to understand what happened here. There are 2 endings.

This is a test version (0.2.0). Tell me where you got stuck, what felt strange, and whether it ran slowly (with your graphics card).

Warning: jump scares and flickering lights. Your progress is not saved if you quit.

You need Windows 10 or 11 (64-bit) and a gaming graphics card. The game is in English, French, Spanish and German. Unzip the whole folder before running "Room 12.exe".`
    }
  },
  {
    titre: "Forgotten School: Chapter 1",
    liens: {
      "Game Jolt": "https://gamejolt.com/games/PlaygroundsDownfall/980324",
      "itch.io": "https://shrimpsdevs.itch.io/forgottenschool-chapter1"
    },
    plateforme: "PC",
    genre: "Horreur, énigmes",
    etat: "Jouable",
    date: "2025-03-18",
    outils: "Unreal Engine",
    avec: "Evrost",
    image: "images/forgotten-school.webp",
    description: `Cette école a été fermée, puis abandonnée. Avec le temps, tout le monde l'a oubliée. Aujourd'hui, tu te tiens seul devant ses portes. Et elles ne sont pas fermées.

En 2039, tu es entré dans une garderie. Pourquoi ?

Commandes : ZQSD pour bouger, E ou la souris pour interagir, F pour la lampe torche. La manette marche aussi.

Le jeu tourne sur Windows, en français, anglais et espagnol. Sur Game Jolt, il s'appelle « Playground's Downfall: Chapter 1 ».

Attention : jeu réservé aux 18 ans et plus, avec de la violence et du sang.`,
    en: {
      genre: "Horror, puzzle",
      description: `This school was closed, then abandoned. Over time, everyone forgot about it. Today, you stand alone before its doors. And they are not closed.

You went into a daycare center in 2039. Why?

Controls: WASD to move, E or mouse to interact, F for the flashlight. Gamepads work too.

The game runs on Windows, in English, French and Spanish. On Game Jolt, it is called "Playground's Downfall: Chapter 1".

Warning: for ages 18 and over, with violence and blood.`
    }
  }
];
