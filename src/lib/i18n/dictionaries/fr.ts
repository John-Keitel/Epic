import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    title: "EPIC — La communauté funéraire où chacun a sa place",
    description:
      "Une communauté en ligne gratuite, accueillante et indépendante pour les personnes qui travaillent dans le secteur funéraire. Aucun titre requis. Viens t'asseoir avec nous.",
  },
  language: {
    label: "Changer de langue",
    menuLabel: "Choisir une langue",
  },
  images: {
    add: "Ajouter des photos",
    hint: "Jusqu'à 4 photos, 5 Mo chacune",
    remove: "Retirer la photo {index}",
    attachedAlt: "Photo jointe {index}",
    errors: {
      tooMany: "Tu peux joindre jusqu'à 4 photos.",
      tooLarge: "Chaque photo doit faire 5 Mo maximum.",
      type: "Choisis des images JPG, PNG, WebP ou GIF.",
      uploadFailed: "Impossible d'envoyer cette photo. Réessaie.",
    },
  },
  common: {
    posts: { one: "publication", other: "publications" },
    members: { one: "membre", other: "membres" },
    page: "Page {page}",
    newer: "Plus récent",
    older: "Plus ancien",
    signOut: "Se déconnecter",
  },
  roles: {
    "Funeral director": "Directeur / directrice funéraire",
    Embalmer: "Embaumeur / embaumeuse",
    Arranger: "Conseiller / conseillère funéraire",
    "Funeral home staff": "Personnel de pompes funèbres",
    "Owner / manager": "Propriétaire / responsable",
    "Cremation professional": "Professionnel de la crémation",
    "Pet aftercare": "Accompagnement après décès d'animaux",
    "Student / apprentice": "Étudiant / apprenti",
    Educator: "Enseignant / formatrice",
    "Vendor / partner": "Fournisseur / partenaire",
    Retired: "Retraité",
    Other: "Autre",
  },
  header: {
    mainNav: "Navigation principale",
    nav: {
      community: "Communauté",
      stories: "Histoires",
      gatherings: "Rencontres",
      about: "À propos d'EPIC",
    },
    explore: "Explorer",
    signIn: "Se connecter",
    comeSitWithUs: "Viens t'asseoir avec nous",
  },
  nav: {
    mainLabel: "Communauté",
    home: "Accueil",
    spaces: "Espaces",
    members: "Membres",
    gatherings: "Rencontres",
    notifications: "Notifications",
    alerts: "Alertes",
    settings: "Paramètres",
    me: "Moi",
    moderation: "Modération",
  },
  appShell: {
    youBelong: "Tu es à ta place ici.",
  },
  landing: {
    pill: "Gratuit. Indépendant. Pour tous les métiers du funéraire.",
    title: "Bienvenue sur EPIC",
    subtitle: "La communauté funéraire où chacun a sa place",
    body: "Aucune cotisation. Aucun argument de vente. Aucun titre requis. Juste des gens qui comprennent le métier, la vie et les uns les autres.",
    openCommunity: "Ouvrir la communauté",
    comeSit: "Viens t'asseoir avec nous",
    browseSpaces: "Parcourir les espaces",
    seeWhatsHappening: "Voir ce qui se passe",
    badges: {
      private: "Privé pour les membres",
      roles: "Tous les métiers sont bienvenus",
      noAds: "Jamais de publicité",
    },
    community: {
      title: "Entre donc",
      subtitle: "Quelques-unes des pièces qui t'attendent à l'intérieur.",
      browseAll: "Parcourir tous les espaces",
      visit: "Visiter {name}",
      reactions: {
        hearts: "Cœurs",
        replies: "Réponses",
        claps: "Applaudissements",
      },
      spaces: {
        "front-porch": {
          name: "Le Perron",
          description:
            "Présente-toi, partage une photo ou raconte-nous comment se passe ta semaine.",
          excerpt:
            "Nouveau ici ! Ravi de trouver un endroit où les gens comprennent vraiment.",
        },
        "ive-been-there": {
          name: "Je suis passé par là",
          description:
            "Demande conseil à quelqu'un qui comprend vraiment.",
          excerpt:
            "Comment poser des limites sans culpabiliser ? J'ai du mal à dire non en ce moment.",
        },
        "break-room": {
          name: "La Salle de pause",
          description:
            "Animaux, playlists, passions, humour et la vie en dehors du funéraire.",
          excerpt:
            "Vinyle du dimanche + café = remise à zéro. Qu'y a-t-il sur ta playlist aujourd'hui ?",
        },
      },
    },
    stories: {
      title: "De vraies personnes. De vraies histoires. Un vrai soutien.",
      body: "EPIC est pensé pour tout le métier — directeurs funéraires, embaumeurs, conseillers funéraires, personnel des crématoriums et des transports, étudiants et ceux qui travaillent en coulisses. Ton titre ne te rend pas plus important ici. Tu as ta place.",
      join: "Rejoindre la communauté",
    },
    gatherings: {
      title: "Événements à venir",
      empty: "Aucun événement à venir",
      viewAll: "Voir toutes les rencontres",
      coffeeTitle: "Café virtuel — mercredi, 19 h",
      coffeeBody: "Prends une tasse et joins-toi à la conversation.",
      joyTitle: "Point joie du vendredi",
      joyBody:
        "Partage une réussite, un sourire ou quelque chose de positif de ta semaine.",
      guidelines: "Lire les règles",
    },
    footer: {
      tagline:
        "La communauté funéraire où chacun a sa place. Gratuite, indépendante et construite avec soin pour celles et ceux qui font ce métier.",
      guidelines: "Règles",
      help: "Aide",
      community: "Communauté",
      signIn: "Se connecter",
    },
  },
  auth: {
    login: {
      metaTitle: "Se connecter",
      title: "Content de te revoir",
      subtitle: "La lumière du perron est allumée. Entre.",
      linkError:
        "Nous n'avons pas pu finaliser ce lien de connexion. Réessaie.",
      email: "E-mail",
      password: "Mot de passe",
      forgot: "Oublié ?",
      submitting: "Connexion…",
      submit: "Se connecter",
      newTo: "Nouveau sur EPIC ?",
      comeSit: "Viens t'asseoir avec nous",
      errors: {
        notConfirmed:
          "Ton e-mail n'est pas encore confirmé. Vérifie ta boîte de réception pour le lien ou envoie-en un nouveau ci-dessous.",
        invalid:
          "Cet e-mail et ce mot de passe ne correspondent pas. Réessaie.",
        tooMany:
          "Trop de tentatives. Attends un instant, puis réessaie.",
        sendFailed:
          "Nous n'avons pas pu envoyer cet e-mail. Vérifie ta connexion et réessaie.",
        resendSent:
          "Lien de confirmation envoyé. Vérifie ta boîte de réception et tes spams.",
      },
      resend: {
        sending: "Envoi…",
        cooldown: "Renvoyer dans {seconds} s",
        label: "Renvoyer l'e-mail de confirmation",
      },
    },
    join: {
      metaTitle: "Rejoindre EPIC",
      title: "Prends une chaise.",
      body: "EPIC est une communauté gratuite pour toutes les personnes qui travaillent dans et autour du secteur funéraire. Aucun titre, employeur ou statut de carrière ne rend quelqu'un plus important qu'un autre.",
      benefits: [
        "Gratuit, sans paywall pour la participation habituelle.",
        "Aucune publicité de fournisseurs, démarchage ou contenu sponsorisé dans le fil.",
        "Non partisan, sans lobbying et attaché à la confidentialité des membres.",
      ],
      alreadyMember: "Déjà membre ?",
      signIn: "Se connecter",
      form: {
        displayName: "Nom sous lequel on t'appelle",
        handle: "Pseudo",
        handleTitle: "3 à 30 lettres, chiffres ou tirets bas",
        role: "Que fais-tu dans la vie ?",
        optional: "(facultatif)",
        preferNot: "Préfère ne pas répondre",
        region: "Région",
        regionPlaceholder: "Ohio, ou simplement « Midwest »",
        email: "E-mail",
        emailPlaceholder: "toi@exemple.fr",
        password: "Mot de passe",
        passwordPlaceholder: "Au moins 8 caractères",
        agreeBefore: "J'accepte les ",
        guidelines: "règles de la communauté",
        agreeAfter:
          " et l'approche de confidentialité. Je comprends qu'EPIC est gratuite, non commerciale et non politique.",
        submitting: "Ouverture de la porte…",
        submit: "Rejoindre EPIC",
        errors: {
          displayName: "Indique-nous le nom sous lequel tu souhaites apparaître.",
          handle: "Ton pseudo doit contenir au moins 3 lettres ou chiffres.",
          password: "Choisis un mot de passe d'au moins 8 caractères.",
          existing:
            "Cet e-mail a déjà un compte EPIC. Essaie de te connecter ou réinitialise ton mot de passe si tu ne t'en souviens pas.",
          network:
            "Nous n'avons pas pu joindre le service d'inscription. Vérifie ta connexion et réessaie.",
          resendFailed:
            "Nous n'avons pas pu envoyer cet e-mail. Vérifie ta connexion et réessaie.",
          resendSent:
            "Lien de confirmation renvoyé. Vérifie ta boîte de réception et tes spams.",
        },
        sent: {
          title: "Vérifie tes e-mails",
          body: "Nous avons envoyé un lien de confirmation à {email}. Ouvre-le pour terminer ton inscription à EPIC ; tu pourras ensuite te présenter sur Le Perron.",
          hint: "Tu ne le vois pas ? Vérifie tes spams ou attends un instant et renvoie-le.",
          sending: "Envoi…",
          cooldown: "Renvoyer dans {seconds} s",
          resend: "Renvoyer l'e-mail de confirmation",
          back: "Retour à la connexion",
        },
      },
    },
    forgot: {
      metaTitle: "Réinitialiser le mot de passe",
      title: "Mot de passe oublié ?",
      subtitle:
        "Nous t'enverrons un lien sécurisé par e-mail pour en choisir un nouveau.",
      email: "E-mail",
      sending: "Envoi…",
      submit: "Envoyer le lien de réinitialisation",
      sentTitle: "Vérifie tes e-mails",
      sentBody:
        "Si un compte existe pour {email}, un lien de réinitialisation est en route.",
      againCooldown: "Renvoyer dans {seconds} s",
      again: "Renvoyer",
      sendFailed:
        "Nous n'avons pas pu envoyer cet e-mail. Vérifie ta connexion et réessaie.",
    },
    reset: {
      metaTitle: "Choisir un nouveau mot de passe",
      title: "Choisis un nouveau mot de passe",
      subtitle: "Fais-en quelque chose que toi seul connais.",
      newPassword: "Nouveau mot de passe",
      confirm: "Confirmer le mot de passe",
      errors: {
        short: "Choisis un mot de passe d'au moins 8 caractères.",
        mismatch: "Les mots de passe ne correspondent pas.",
      },
      saving: "Enregistrement…",
      submit: "Enregistrer le nouveau mot de passe",
    },
  },
  welcome: {
    metaTitle: "Bienvenue sur EPIC",
    notReadyTitle: "Ton profil est en cours de préparation",
    notReadyBody:
      "Actualise dans un instant. Si cela persiste, utilise le moyen de contact sur la page Aide et un modérateur réglera la situation.",
    step: "Étape une sur une",
    title: "Bienvenue, {name}",
    body: "Tu es des nôtres. Ajoute quelques mots sur toi pour que les gens puissent te trouver et t'accueillir. Tout ici est facultatif et tu contrôles ce que les autres membres voient.",
  },
  profile: {
    handle: "Pseudo",
    handleNote:
      "Les pseudos sont définitifs pour l'instant. Contacte un modérateur si tu dois le changer.",
    displayName: "Nom sous lequel on t'appelle",
    role: "Que fais-tu dans la vie ?",
    preferNot: "Préfère ne pas répondre",
    region: "Région",
    regionPlaceholder: "Ohio, ou simplement « Midwest »",
    bio: "Un peu à propos de toi",
    bioPlaceholder:
      "Tes années dans le métier, ce qui te tient à cœur ou ce que tu aimerais apprendre.",
    showOnProfile: "Afficher sur mon profil",
    showRole: "Mon rôle",
    showRegion: "Ma région",
    showBio: "Ma bio",
    visibilityNote:
      "Ton nom et ton pseudo sont toujours visibles par les membres connectés. Les champs masqués ne sont jamais envoyés aux autres membres.",
    saving: "Enregistrement…",
    save: "Enregistrer le profil",
    onboardingAgreeBefore: "En entrant, tu acceptes nos ",
    onboardingAgreeLink: "règles de la communauté",
    onboardingAgreeAfter:
      ". Sois bienveillant, protège la confidentialité et garde EPIC à l'abri du démarchage et de la politique.",
    onboardingSubmitting: "Ouverture de la porte…",
    onboardingSubmit: "Entrer sur EPIC",
  },
  settings: {
    title: "Paramètres",
    subtitle:
      "Tu contrôles ce que les autres membres voient. Les champs masqués ne leur sont jamais exposés.",
    blockedTitle: "Membres bloqués",
    blockedBody:
      "Bloquer masque leurs publications et réponses pour toi. Ils ne sont pas prévenus.",
    noBlocked: "Tu n'as bloqué personne.",
    unblock: "Débloquer",
    accountTitle: "Compte",
    signedInAs: "Connecté en tant que",
    thisAccount: "ce compte",
    dataNoteBefore:
      "Pour télécharger tes données, utilise le moyen de contact sur la ",
    helpPage: "page Aide",
    dataNoteAfter:
      ". Nous conservons le minimum d'informations personnelles sensibles.",
    deleteTitle: "Supprimer le compte",
    deleteDesc:
      "Supprime définitivement ton profil, tes publications, réponses, réactions et notifications. Cette action est irréversible.",
  },
  deleteAccount: {
    confirm:
      "Supprimer {email} ? Cela supprime définitivement ton compte, ton profil, tes publications, réponses, réactions et notifications. Cette action est irréversible.",
    deleting: "Suppression du compte…",
    submit: "Supprimer mon compte",
  },
  deletePost: {
    confirm: "Supprimer cette publication ? Cette action est irréversible.",
    deleting: "Suppression…",
    submit: "Supprimer",
  },
  home: {
    greeting: "Content de te voir, {name}",
    subtitle:
      "La lumière du perron est allumée. Voici ce dont parle la communauté.",
    allSpaces: "Tous les espaces",
    membershipPaused:
      "Ton adhésion n'est pas encore active, la publication est donc en pause. Tu peux continuer à lire la communauté.",
    emptyTitle: "La première chaise est pour toi",
    emptyBody:
      "Rien n'a encore été publié. Dis bonjour sur Le Perron.",
    feedPagesLabel: "Pages du fil",
  },
  posts: {
    formerMember: "Ancien membre",
    memberFallback: "Membre EPIC",
    backToHome: "Retour à l'accueil",
    block: "Bloquer",
    blockNamed: "Bloquer {name}",
    replies: {
      empty: "Aucune réponse pour l'instant",
      one: "{count} réponse",
      other: "{count} réponses",
    },
    replyPaused:
      "Les réponses sont en pause pendant l'examen du statut de ton adhésion.",
    commentLabel: "Ajouter une réponse",
    commentPlaceholder: "Sois chaleureux, utile et toi-même.",
    commentNote: "Aucun détail de dossier ni information identifiante.",
    commentSubmit: "Répondre",
    commentSending: "Envoi…",
  },
  composer: {
    title: "Titre",
    optional: "(facultatif)",
    titlePlaceholder: "Donne-lui un court titre",
    prompt: "À quoi penses-tu dans {space} ?",
    bodyPlaceholder:
      "Partage une question, une histoire ou une petite victoire. De vraies personnes t'écoutent.",
    note: "Merci de ne pas partager de noms, de photos ni de détails identifiants sur les familles ou les personnes que tu accompagnes.",
    submit: "Partager avec EPIC",
    posting: "Publication…",
  },
  reactions: {
    heart: "Cœur",
    torch: "Torche",
    clap: "Applaudissement",
  },
  report: {
    trigger: "Signaler",
    whatsWrong: "Quel est le problème ?",
    chooseReason: "Choisis un motif",
    detailsPlaceholder:
      "Tout ce qu'un modérateur devrait savoir (facultatif)",
    submit: "Envoyer le signalement",
    sending: "Envoi…",
    reasons: {
      "Harassment or personal attack": "Harcèlement ou attaque personnelle",
      "Identifies a family or deceased person":
        "Identifie une famille ou une personne décédée",
      "Confidential business information":
        "Informations commerciales confidentielles",
      "Spam or solicitation": "Spam ou démarchage",
      "Political or partisan content": "Contenu politique ou partisan",
      "Misleading or unsafe advice": "Conseil trompeur ou dangereux",
      "Something else": "Autre chose",
    },
  },
  spaces: {
    names: {
      "front-porch": "Le Perron",
      campfire: "Le Feu de camp",
      "break-room": "La Salle de pause",
      "ask-epic": "Demander à EPIC",
      "ive-been-there": "Je suis passé par là",
    },
    descriptions: {
      "front-porch":
        "Présente-toi, partage une photo ou raconte-nous comment se passe ta semaine. Tout le monde commence ici.",
      campfire:
        "Histoires, souvenirs et expériences professionnelles partagés avec sensibilité. Ce qui t'a rendu fier et ce qui t'a changé.",
      "break-room":
        "Conversations légères, humour, animaux, playlists et encouragements du quotidien. La vie en dehors du funéraire a aussi sa place ici.",
      "ask-epic":
        "Questions pratiques et conseils entre pairs. Une expérience réelle de personnes qui comprennent le métier.",
      "ive-been-there":
        "Expériences soutenantes et leçons tirées de moments professionnels difficiles. Demande de l'aide à quelqu'un qui comprend vraiment.",
    },
    guides: {
      default: {
        tagline: "Une pièce pour la conversation qui convient au moment.",
        about:
          "Prends ton temps, observe l'ambiance et apporte ce qui rendra la journée de quelqu'un d'autre un peu plus légère.",
        rules: [
          "Commence par la bienveillance. Suppose la bonne intention.",
          "Protège les familles et les personnes que nous accompagnons — aucun nom ni détail identifiant.",
          "Pas de démarchage, de recrutement ni d'autopromotion.",
          "Garde la politique et les débats partisans hors de cette pièce.",
        ],
      },
      "front-porch": {
        tagline: "Prends une chaise et dis bonjour.",
        about:
          "C'est ici que la communauté commence. Présente-toi, raconte comment se passe ta semaine ou partage une petite victoire. Tous les rôles du funéraire sont bienvenus ici — le bureau, la salle d'embaumement, le crématorium et tout ce qu'il y a entre les deux.",
        rules: [
          "Présente-toi et fais en sorte que le prochain nouveau se sente chez lui.",
          "Partage autant ou aussi peu que tu le souhaites.",
          "Les photos sont bienvenues si elles n'identifient ni une famille ni une personne décédée.",
          "Pas de démarchage, de recrutement ni d'autopromotion.",
        ],
      },
      campfire: {
        tagline: "Des histoires qui méritent d'être transmises.",
        about:
          "Certains moments de ce métier restent avec nous. Cette pièce est pour les histoires, souvenirs et leçons durement acquises qui ont façonné ta façon de travailler — partagés avec égard pour les personnes concernées.",
        rules: [
          "Raconte l'histoire sans détails identifiants sur les familles ou les personnes décédées.",
          "Honore les morts et les vivants à parts égales.",
          "Demande avant de partager l'histoire de quelqu'un d'autre.",
          "Les contenus sensibles vont derrière un avertissement clair.",
        ],
      },
      "break-room": {
        tagline: "La vie en dehors du service compte aussi.",
        about:
          "Animaux, playlists, passions, mauvais jeux de mots et les petites choses qui t'aident à souffler après une longue journée. Toutes les conversations n'ont pas à porter sur le métier.",
        rules: [
          "Garde un ton léger et accueillant.",
          "Pas de politique ni de débats partisans.",
          "Les mèmes et photos sont bienvenus — garde-les bienveillants.",
          "Pas de démarchage ni de recrutement.",
        ],
      },
      "ask-epic": {
        tagline: "Une expérience réelle de personnes qui comprennent.",
        about:
          "Questions pratiques, réponses honnêtes et conseils de pairs qui sont passés par là. Aucune question n'est trop petite et personne n'attend de toi que tu saches tout dès le premier jour.",
        rules: [
          "Pose la question qui te préoccupe vraiment.",
          "Partage ce qui a marché — et ce qui n'a pas marché.",
          "Ne présente pas de conseils médicaux, juridiques ou financiers comme des faits.",
          "Respecte le fait que chaque entreprise et chaque région fonctionne différemment.",
        ],
      },
      "ive-been-there": {
        tagline: "Tu n'as pas à porter cela seul.",
        about:
          "Jours difficiles, moments lourds et les leçons qui ont suivi. C'est une pièce soutenante pour demander de l'aide à quelqu'un qui comprend vraiment — et pour la rendre quand tu le peux.",
        rules: [
          "Réponds avec empathie avant de donner des conseils.",
          "Protège la confidentialité — aucun nom ni détail identifiant.",
          "Aucun jugement sur la façon dont quelqu'un fait face.",
          "Si quelqu'un est en crise, encourage un soutien professionnel et utilise la page Aide.",
        ],
      },
    },
  },
  spacesList: {
    title: "Espaces",
    subtitle:
      "Quelques pièces, pas cent forums vides. Choisis celle qui convient au moment et prends une chaise.",
    yourSpaces: "Tes espaces",
    allSpaces: "Tous les espaces",
    joined: "Rejoint",
    visit: "Visiter",
    last: "dernier {time}",
  },
  space: {
    allSpacesBack: "Tous les espaces",
    readFeed: "Lire le fil",
    join: "Rejoindre l'espace",
    joined: "Rejoint",
    joinTitle: "Rejoindre cet espace",
    leaveTitle: "Quitter cet espace",
    tabsLabel: "Sections de l'espace",
    tabFeed: "Fil",
    tabAbout: "À propos",
    tabMembers: "Membres",
    postingPaused:
      "La publication est en pause pendant l'examen du statut de ton adhésion.",
    conversation: "Conversation",
    new: "Nouveau",
    top: "Populaire",
    emptyTitle: "Lance la conversation",
    emptyBody:
      "Cette pièce est calme. Tu pourrais être la première personne à dire quelque chose qui donne envie de se rassembler.",
    feedPagesLabel: "Pages du fil de l'espace",
    topNote: "Publications populaires selon l'activité récente",
    about: {
      title: "À propos de {name}",
      houseRules: "Règles de la maison",
      guidelines: "Règles de la communauté",
      getHelp: "Obtenir de l'aide",
      findPeopleTitle: "Trouve tes gens",
      findPeopleBody:
        "Vois qui passe du temps dans {name} et de quoi ils parlent.",
      meetMembers: "Rencontrer les membres",
      goToFeed: "Aller au fil",
      anotherRoomTitle: "Tu cherches une autre pièce ?",
      anotherRoomBody:
        "EPIC a quelques espaces, pas cent forums vides. Parcours le reste de la communauté.",
      allSpaces: "Tous les espaces",
    },
    members: {
      title: "Membres de {name}",
      body: "Les personnes qui considèrent cette pièce comme chez elles, ainsi que les voix qui font vivre la conversation.",
      joinedTitle: "Ont rejoint cet espace",
      noJoined:
        "Personne n'a encore rejoint. Sois la première personne — utilise le bouton rejoindre en haut de cet espace.",
      contributorsTitle: "Principaux contributeurs",
      noPosts:
        "Aucune publication pour l'instant. La première voix dans cette pièce pourrait être la tienne.",
      you: "Toi",
      backToFeed: "Retour au fil de {name}",
    },
  },
  members: {
    title: "Membres",
    subtitle:
      "Trouve tes gens. Tous les métiers du funéraire sont bienvenus ici, du bureau au crématorium et tout ce qu'il y a entre les deux.",
    searchLabel: "Rechercher des membres",
    searchPlaceholder: "Rechercher par nom ou pseudo",
    search: "Rechercher",
    emptyTitle: "Aucun membre trouvé",
    emptyBody:
      "Essaie un autre nom ou invite un collègue à rejoindre EPIC.",
    pagesLabel: "Pages des membres",
    previous: "Précédent",
    more: "Plus de membres",
  },
  gatherings: {
    title: "Rencontres",
    subtitle:
      "Retrouvons-nous, en ligne ou en personne. Planifie un événement à venir et il apparaîtra sur la page d'accueil.",
    formTitle: "Planifier une rencontre",
    titleLabel: "Titre de l'événement",
    titlePlaceholder: "Café virtuel, point joie du vendredi…",
    whenLabel: "Date et heure",
    locationLabel: "Lieu ou lien",
    locationPlaceholder: "En ligne, ou une ville et un lieu",
    detailsLabel: "Détails",
    detailsPlaceholder: "Que doivent savoir les membres avant de participer ?",
    optional: "(facultatif)",
    submit: "Planifier la rencontre",
    submitting: "Planification…",
    upcomingTitle: "Rencontres à venir",
    pastTitle: "Rencontres passées",
    emptyTitle: "Aucun événement à venir",
    emptyBody:
      "Planifie la première rencontre pour que la communauté sache ce qui arrive.",
    paused:
      "La planification est en pause pendant la vérification de ton adhésion.",
    host: "Organisé par {name}",
    deleteConfirm: "Supprimer cette rencontre ? Cette action est irréversible.",
    deleting: "Suppression…",
    delete: "Supprimer",
    past: "Passé",
  },
  memberProfile: {
    memberSince: "Membre depuis {time}",
    editProfile: "Modifier le profil",
    recentPosts: "Publications récentes",
    noPosts: "Aucune publication pour l'instant. Dis bonjour quand tu veux.",
  },
  notifications: {
    title: "Notifications",
    subtitle: "Réponses, mentions et messages de l'équipe de modération.",
    markAllRead: "Tout marquer comme lu",
    emptyTitle: "Tout est calme pour l'instant",
    emptyBody: "Quand quelqu'un te répond, cela apparaîtra ici.",
    actorFallback: "Un modérateur",
    nameFallback: "EPIC",
    reply: "a répondu à ta publication.",
    mention: "t'a mentionné.",
    moderation: "t'a envoyé une note de modération.",
    view: "Voir",
  },
  admin: {
    eyebrow: "Outils de modération",
    title: "Santé de la communauté",
    subtitle:
      "Examine les signalements avec leur contexte, consigne un motif pour chaque action et protège une communauté accueillante.",
    metrics: {
      activeMembers: "Membres actifs",
      postsThisWeek: "Publications cette semaine",
      replies: "Réponses",
      openReports: "Signalements ouverts",
    },
    queueTitle: "File des signalements",
    waiting: "{count} en attente",
    queueEmpty:
      "Rien dans la file. Merci de veiller sur la pièce.",
    reportedBy: "Signalé par {name}",
    memberFallback: "un membre",
    openPost: "Ouvrir la publication",
    openDiscussion: "Ouvrir la discussion",
    statusLabel: "statut : {status}",
    unavailable: "Le contenu n'est plus disponible.",
    reasonPlaceholder:
      "Motif de l'action (consigné dans le journal d'audit)",
    remove: "Retirer le contenu",
    restore: "Restaurer",
    restrict: "Restreindre le membre",
    reinstate: "Rétablir",
    warn: "Envoyer un avertissement",
    resolved: "Marquer comme résolu",
    dismiss: "Rejeter",
    newestMembers: "Derniers membres",
    statuses: {
      pending: "en attente",
      active: "actif",
      restricted: "restreint",
      deactivated: "désactivé",
    },
    roles: {
      member: "membre",
      moderator: "modérateur",
      admin: "administrateur",
    },
    types: {
      post: "publication",
      comment: "commentaire",
      member: "membre",
    },
    reportStatuses: {
      open: "ouvert",
      reviewing: "en cours d'examen",
      resolved: "résolu",
      dismissed: "rejeté",
    },
  },
  help: {
    metaTitle: "Aide",
    eyebrow: "Assistance",
    title: "Aide et contact",
    subtitle:
      "De vraies personnes gèrent EPIC. Si quelque chose te semble anormal, dangereux ou déroutant, dis-le-nous.",
    faq: [
      {
        question: "EPIC est-il vraiment gratuit ?",
        answer:
          "Oui. La participation habituelle est gratuite et il n'y a pas de paywall. EPIC n'a pas de publicité de fournisseurs, de placements sponsorisés dans le fil ni de vente d'informations sur les membres.",
      },
      {
        question: "Qui peut rejoindre ?",
        answer:
          "Les personnes en activité ou retraitées du secteur funéraire et les étudiants du métier. Tous les rôles sont bienvenus : directeurs funéraires, embaumeurs, conseillers funéraires, personnel des transports et de la crémation, équipes administratives, propriétaires, fournisseurs au service du métier et enseignants. Les détails finaux d'éligibilité et de vérification sont confirmés avant l'intégration.",
      },
      {
        question: "Pourquoi dois-je vérifier mon e-mail ?",
        answer:
          "La vérification par e-mail maintient une communauté réelle et réduit le spam. Tu dois vérifier ton e-mail avant de pouvoir publier. Si ton lien de confirmation a expiré, connecte-toi et demandes-en un nouveau.",
      },
      {
        question: "Comment signaler quelque chose ?",
        answer:
          "Utilise le contrôle Signaler sur une publication, une réponse ou un profil de membre. Choisis un motif et ajoute du contexte si tu peux. Les signalements arrivent dans la file de modération et sont examinés en tenant compte de la conversation environnante.",
      },
      {
        question: "Comment bloquer quelqu'un ?",
        answer:
          "Utilise Bloquer sur une publication, une réponse ou un profil de membre, ou gère ta liste dans les Paramètres. Bloquer masque ses publications et réponses pour toi, sans le prévenir.",
      },
      {
        question: "Puis-je supprimer mon compte ou télécharger mes données ?",
        answer:
          "Oui. Tu peux supprimer ton compte depuis les Paramètres. Pour exporter tes données ou demander une désactivation, contacte l'équipe à l'adresse ci-dessous. Nous conservons le minimum d'informations personnelles sensibles.",
      },
      {
        question: "Qu'est-ce qui n'est pas prévu pour l'instant ?",
        answer:
          "Les applications mobiles natives, la messagerie directe, les événements, les offres d'emploi, les catalogues de fournisseurs et les réponses automatisées de la communauté ne sont prévus que si les membres expriment un besoin réel. La première mission est une communauté sûre et active.",
      },
    ],
    contactTitle: "Contacter l'équipe",
    contactBody:
      "Pour des préoccupations urgentes de sécurité, des menaces, du harcèlement, du doxxing ou des problèmes de confidentialité, envoie un e-mail à l'équipe de modération. Inclus un lien vers le contenu et autant de contexte que tu peux partager en toute sécurité.",
    contactNote:
      "Remplace cette adresse par le contact officiel d'EPIC avant le lancement public.",
    readBefore: "Lis les ",
    guidelines: "règles de la communauté",
    readMiddle: " ou retourne ",
    home: "à l'accueil",
    readAfter: ".",
  },
  guidelines: {
    metaTitle: "Règles de la communauté",
    eyebrow: "À propos d'EPIC",
    title: "Règles de la communauté",
    intro:
      "EPIC est un clubhouse pour les personnes qui travaillent dans le funéraire. Il est gratuit, indépendant, non commercial et non politique. Ces règles protègent la confiance qui rend le fait de venir ici précieux.",
    people: {
      title: "Les personnes et les relations d'abord",
      items: [
        "Traite chaque membre avec respect, quel que soit son titre ou son rôle.",
        "Pas de démarchage, de publicité de fournisseurs, de sollicitation ni de visibilité payante.",
        "Pas de campagnes politiques, de débats partisans ni de lobbying. EPIC n'est pas l'endroit pour cela.",
        "Désapprouve les idées, pas les personnes. Le harcèlement, les menaces et les attaques personnelles ne sont pas bienvenus.",
      ],
    },
    families: {
      title: "Protéger les familles et les informations confidentielles",
      items: [
        "Ne partage pas de noms, de photos, de détails de dossier ni d'histoires identifiantes sur des personnes décédées ou des familles sans autorité et consentement appropriés.",
        "Ne publie pas d'informations commerciales confidentielles ni rien qui pourrait identifier une famille que tu accompagnes.",
        "Demande-toi : la famille se reconnaîtrait-elle ici ? Si oui, ne le publie pas. Partage la leçon, pas le dossier.",
      ],
    },
    conversations: {
      title: "Des conversations utiles",
      items: [
        "Pose de vraies questions. Partage ce qui a réellement aidé.",
        "Pas de spam, d'affirmations trompeuses ni de conseils dangereux présentés comme des recommandations professionnelles, juridiques, cliniques ou réglementaires.",
        "Si une conversation devient urgente ou dangereuse, signale-la. Les modérateurs peuvent agir rapidement.",
      ],
    },
    privacy: {
      title: "Confidentialité et sécurité",
      items: [
        "Le contenu des membres est privé pour les membres connectés et n'est pas indexé par les moteurs de recherche publics.",
        "Tu choisis quels champs de profil les autres membres peuvent voir. Les champs masqués ne sont jamais exposés.",
        "Signale une publication, une réponse ou un membre via le contrôle Signaler. Bloque toute personne avec qui tu ne souhaites pas interagir.",
      ],
      helpBefore:
        "Pour des menaces, du harcèlement, du doxxing ou des préoccupations urgentes de confidentialité, utilise le moyen de contact sur la ",
      helpLink: "page Aide",
      helpAfter: ".",
    },
    moderation: {
      title: "Comment fonctionne la modération",
      paragraphs: [
        "Les signalements arrivent dans une file de modération. Un modérateur examine le contenu dans son contexte et peut le masquer ou le retirer, avertir ou restreindre un compte, ou ne rien faire. Les actions sont consignées avec un motif. La modération existe pour protéger une communauté accueillante et confidentielle, pas pour contrôler les personnalités.",
        "Les niveaux d'accès sont appliqués côté serveur : invité, membre en attente, membre actif, modérateur et administrateur. Un membre n'est jamais traité comme moins important en raison d'un intitulé de poste.",
      ],
    },
    shortTitle: "La version courte",
    shortBody:
      "Sois bienveillant. Protège les familles. Partage ce qui aide. Pas de vente, pas de politique, pas de sales types. Chacun a sa place.",
    join: "Rejoindre EPIC",
    getHelp: "Obtenir de l'aide",
  },
  notFound: {
    eyebrow: "404",
    title: "Cette chaise est vide",
    body: "La page que tu cherchais a peut-être été déplacée, supprimée ou n'a jamais existé. Le perron est toujours ouvert.",
    goHome: "Retour à l'accueil",
    browseSpaces: "Parcourir les espaces",
  },
  actions: {
    signInRequired: "Connecte-toi pour continuer.",
    profileNotReady: "Ton profil de membre n'est pas encore prêt.",
    membershipInactive:
      "Ton adhésion n'est pas active. Contacte un modérateur.",
    genericError: "Un problème est survenu. Réessaie.",
    chooseSpace: "Choisis un espace pour ta publication.",
    postTooShort: "Partage un peu plus avant de publier.",
    postTooLong: "Les publications sont limitées à 5 000 caractères.",
    titleTooLong: "Les titres sont limités à 120 caractères.",
    postSaveFailed:
      "Nous n'avons pas pu enregistrer cette publication. Réessaie.",
    postNotFound: "Cette publication est introuvable.",
    postDeleteFailed:
      "Nous n'avons pas pu supprimer cette publication. Réessaie.",
    discussionNotFound: "Cette discussion est introuvable.",
    replyEmpty: "Écris d'abord une réponse.",
    replyTooLong: "Les réponses sont limitées à 2 000 caractères.",
    replySaveFailed:
      "Nous n'avons pas pu enregistrer cette réponse. Réessaie.",
    replyPosted: "Réponse publiée.",
    reportTypeUnsupported: "Ce type de signalement n'est pas pris en charge.",
    reportReasonRequired: "Choisis un motif pour le signalement.",
    reportDetailsTooLong: "Garde les détails sous 1 000 caractères.",
    reportFailed:
      "Nous n'avons pas pu enregistrer ce signalement. Réessaie.",
    reportSuccess:
      "Merci. Un modérateur va l'examiner. Pour des préoccupations urgentes de sécurité, utilise le moyen de contact dans Aide.",
    displayNameRequired:
      "Ajoute le nom que les membres doivent voir.",
    displayNameTooLong:
      "Garde ton nom affiché sous 60 caractères.",
    bioTooLong: "Les bios sont limitées à 500 caractères.",
    profileSaveFailed:
      "Nous n'avons pas pu enregistrer ton profil. Réessaie.",
    profileUpdated: "Profil mis à jour.",
    accountDeleteFailed:
      "Nous n'avons pas pu supprimer ton compte. Réessaie.",
    gatheringTitleRequired: "Ajoute un titre pour la rencontre.",
    gatheringTitleTooLong:
      "Les titres des rencontres sont limités à 120 caractères.",
    gatheringDateRequired: "Choisis une date et une heure pour la rencontre.",
    gatheringDatePast: "Choisis une date et une heure futures.",
    gatheringDetailsTooLong: "Les détails sont limités à 2 000 caractères.",
    gatheringLocationTooLong: "Les lieux sont limités à 120 caractères.",
    gatheringNotFound: "Cette rencontre est introuvable.",
    gatheringSaveFailed:
      "Nous n'avons pas pu planifier cette rencontre. Réessaie.",
    gatheringDeleteFailed:
      "Nous n'avons pas pu supprimer cette rencontre. Réessaie.",
  },
  authErrors: {
    accountExists:
      "Cet e-mail a déjà un compte EPIC. Essaie plutôt de te connecter.",
    rateLimit:
      "Trop d'e-mails envoyés récemment. Attends un peu, puis réessaie.",
    unauthorizedAddress:
      "Cette adresse ne peut pas encore recevoir les e-mails d'EPIC. Si tu gères ce site, ajoute l'adresse à ton organisation Supabase ou configure un SMTP personnalisé.",
    signupDisabled: "Les nouvelles inscriptions sont en pause pour le moment.",
  },
  time: {
    justNow: "à l'instant",
    minutes: "il y a {count} min",
    hours: "il y a {count} h",
    days: "il y a {count} j",
  },
};

export default fr;
