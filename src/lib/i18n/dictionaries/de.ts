import type { Dictionary } from "./en";

const de: Dictionary = {
  meta: {
    title: "EPIC — Die Trauer-Gemeinschaft, in der alle dazugehören",
    description:
      "Eine kostenlose, einladende, unabhängige Online-Gemeinschaft für Menschen, die im Bestattungswesen arbeiten. Keine Titel nötig. Setz dich zu uns.",
  },
  language: {
    label: "Sprache ändern",
    menuLabel: "Sprache wählen",
  },
  images: {
    add: "Fotos hinzufügen",
    hint: "Bis zu 4 Fotos, je 5 MB",
    remove: "Foto {index} entfernen",
    attachedAlt: "Angehängtes Foto {index}",
    errors: {
      tooMany: "Du kannst bis zu 4 Fotos anhängen.",
      tooLarge: "Jedes Foto darf höchstens 5 MB groß sein.",
      type: "Wähle JPG-, PNG-, WebP- oder GIF-Bilder.",
      uploadFailed: "Das Foto konnte nicht hochgeladen werden. Bitte versuche es erneut.",
    },
  },
  common: {
    posts: { one: "Beitrag", other: "Beiträge" },
    members: { one: "Mitglied", other: "Mitglieder" },
    page: "Seite {page}",
    newer: "Neuer",
    older: "Älter",
    signOut: "Abmelden",
  },
  roles: {
    "Funeral director": "Bestatter / Bestatterin",
    Embalmer: "Einbalsamierer / Einbalsamiererin",
    Arranger: "Trauerfall-Organisation",
    "Funeral home staff": "Personal im Bestattungshaus",
    "Owner / manager": "Inhaber / Leitung",
    "Cremation professional": "Fachkraft für Feuerbestattung",
    "Pet aftercare": "Tiernachsorge",
    "Student / apprentice": "Studierende / Auszubildende",
    Educator: "Lehrkraft",
    "Vendor / partner": "Anbieter / Partner",
    Retired: "Im Ruhestand",
    Other: "Sonstiges",
  },
  header: {
    mainNav: "Hauptnavigation",
    nav: {
      community: "Gemeinschaft",
      stories: "Geschichten",
      gatherings: "Treffen",
      about: "Über EPIC",
    },
    explore: "Entdecken",
    signIn: "Anmelden",
    comeSitWithUs: "Setz dich zu uns",
  },
  nav: {
    mainLabel: "Gemeinschaft",
    home: "Startseite",
    spaces: "Räume",
    members: "Mitglieder",
    gatherings: "Treffen",
    notifications: "Benachrichtigungen",
    alerts: "Hinweise",
    settings: "Einstellungen",
    me: "Ich",
    moderation: "Moderation",
  },
  appShell: {
    youBelong: "Du gehörst hierher.",
  },
  landing: {
    pill: "Kostenlos. Unabhängig. Für alle im Bestattungswesen.",
    title: "Willkommen bei EPIC",
    subtitle: "Die Trauer-Gemeinschaft, in der alle dazugehören",
    body: "Keine Mitgliedsbeiträge. Keine Verkaufsgespräche. Keine Titel nötig. Nur Menschen, die die Arbeit, das Leben und einander verstehen.",
    openCommunity: "Gemeinschaft öffnen",
    comeSit: "Setz dich zu uns",
    browseSpaces: "Räume entdecken",
    seeWhatsHappening: "Schau, was los ist",
    badges: {
      private: "Privat für Mitglieder",
      roles: "Jede Rolle willkommen",
      noAds: "Niemals Werbung",
    },
    community: {
      title: "Komm rein",
      subtitle: "Ein paar der Räume, die drinnen auf dich warten.",
      browseAll: "Alle Räume entdecken",
      visit: "{name} besuchen",
      reactions: {
        hearts: "Herzen",
        replies: "Antworten",
        claps: "Applaus",
      },
      spaces: {
        "front-porch": {
          name: "Die Veranda",
          description:
            "Stell dich vor, teile ein Foto oder erzähl uns, wie deine Woche läuft.",
          excerpt:
            "Neu hier! Ich freue mich, einen Ort zu finden, an dem die Leute es einfach verstehen.",
        },
        "ive-been-there": {
          name: "Ich war auch schon dort",
          description:
            "Bitte jemanden um Rat, der es wirklich versteht.",
          excerpt:
            "Wie setzt du Grenzen, ohne dich schuldig zu fühlen? Mir fällt es gerade schwer, Nein zu sagen.",
        },
        "break-room": {
          name: "Der Pausenraum",
          description:
            "Haustiere, Playlists, Hobbys, Humor und das Leben außerhalb des Bestattungswesens.",
          excerpt:
            "Sonntagsplatte + Kaffee = Reset. Was läuft heute auf deiner Playlist?",
        },
      },
    },
    stories: {
      title: "Echte Menschen. Echte Geschichten. Echte Unterstützung.",
      body: "EPIC ist für den ganzen Beruf gemacht — Bestatter, Einbalsamierer, Trauerfall-Organisation, Personal in Krematorien und beim Überführen, Studierende und die Menschen hinter den Kulissen. Dein Titel macht dich hier nicht wichtiger. Du gehörst dazu.",
      join: "Der Gemeinschaft beitreten",
    },
    gatherings: {
      title: "Kommende Veranstaltungen",
      empty: "Keine kommenden Veranstaltungen",
      viewAll: "Alle Treffen ansehen",
      coffeeTitle: "Virtueller Kaffee — Mittwoch, 19 Uhr",
      coffeeBody: "Schnapp dir eine Tasse und mach mit.",
      joyTitle: "Freitags-Freudentreff",
      joyBody:
        "Teile einen Erfolg, ein Lächeln oder etwas Gutes aus deiner Woche.",
      guidelines: "Regeln lesen",
    },
    footer: {
      tagline:
        "Die Trauer-Gemeinschaft, in der alle dazugehören. Kostenlos, unabhängig und mit Sorgfalt für die Menschen gemacht, die diese Arbeit tun.",
      guidelines: "Regeln",
      help: "Hilfe",
      community: "Gemeinschaft",
      signIn: "Anmelden",
    },
  },
  auth: {
    login: {
      metaTitle: "Anmelden",
      title: "Willkommen zurück",
      subtitle: "Das Verandenlicht ist an. Komm rein.",
      linkError:
        "Wir konnten diesen Anmeldelink nicht abschließen. Bitte versuche es erneut.",
      email: "E-Mail",
      password: "Passwort",
      forgot: "Vergessen?",
      submitting: "Anmeldung läuft…",
      submit: "Anmelden",
      newTo: "Neu bei EPIC?",
      comeSit: "Setz dich zu uns",
      errors: {
        notConfirmed:
          "Deine E-Mail ist noch nicht bestätigt. Prüfe deinen Posteingang auf den Link oder sende unten einen neuen.",
        invalid:
          "E-Mail und Passwort haben nicht übereingestimmt. Bitte versuche es erneut.",
        tooMany:
          "Zu viele Versuche. Warte einen Moment und versuche es dann erneut.",
        sendFailed:
          "Wir konnten diese E-Mail nicht senden. Prüfe deine Verbindung und versuche es erneut.",
        resendSent:
          "Bestätigungslink gesendet. Prüfe deinen Posteingang und den Spamordner.",
      },
      resend: {
        sending: "Wird gesendet…",
        cooldown: "Erneut senden in {seconds} s",
        label: "Bestätigungs-E-Mail erneut senden",
      },
    },
    join: {
      metaTitle: "EPIC beitreten",
      title: "Zieh dir einen Stuhl heran.",
      body: "EPIC ist eine kostenlose Gemeinschaft für alle, die im und rund um das Bestattungswesen arbeiten. Kein Titel, Arbeitgeber oder Karrierestatus macht jemanden wichtiger als andere.",
      benefits: [
        "Kostenlose Teilnahme, ohne Paywall für die normale Beteiligung.",
        "Keine Anbieterwerbung, keine Kaltakquise und keine gesponserten Beiträge im Feed.",
        "Unpolitisch, kein Lobbying und ernsthaft um die Privatsphäre der Mitglieder bemüht.",
      ],
      alreadyMember: "Schon Mitglied?",
      signIn: "Anmelden",
      form: {
        displayName: "Name, mit dem du angesprochen wirst",
        handle: "Benutzername",
        handleTitle: "3–30 Buchstaben, Zahlen oder Unterstriche",
        role: "Was machst du beruflich?",
        optional: "(optional)",
        preferNot: "Möchte ich nicht sagen",
        region: "Region",
        regionPlaceholder: "Ohio oder einfach „Mittelwesten“",
        email: "E-Mail",
        emailPlaceholder: "du@beispiel.de",
        password: "Passwort",
        passwordPlaceholder: "Mindestens 8 Zeichen",
        agreeBefore: "Ich stimme den ",
        guidelines: "Gemeinschaftsregeln",
        agreeAfter:
          " und dem Privatsphäre-Ansatz zu. Mir ist klar, dass EPIC kostenlos, gemeinnützig und unpolitisch ist.",
        submitting: "Tür wird geöffnet…",
        submit: "EPIC beitreten",
        errors: {
          displayName: "Nenn uns den Namen, mit dem du angesprochen werden möchtest.",
          handle: "Dein Benutzername braucht mindestens 3 Buchstaben oder Zahlen.",
          password: "Wähle ein Passwort mit mindestens 8 Zeichen.",
          existing:
            "Für diese E-Mail gibt es bereits ein EPIC-Konto. Versuche dich anzumelden oder setze dein Passwort zurück, falls du es vergessen hast.",
          network:
            "Wir konnten den Anmeldedienst nicht erreichen. Prüfe deine Verbindung und versuche es erneut.",
          resendFailed:
            "Wir konnten diese E-Mail nicht senden. Prüfe deine Verbindung und versuche es erneut.",
          resendSent:
            "Bestätigungslink erneut gesendet. Prüfe deinen Posteingang und den Spamordner.",
        },
        sent: {
          title: "Prüfe deine E-Mail",
          body: "Wir haben einen Bestätigungslink an {email} gesendet. Öffne ihn, um deinen Beitritt zu EPIC abzuschließen; danach kannst du dich auf der Veranda vorstellen.",
          hint: "Nicht gefunden? Prüfe deinen Spamordner oder warte einen Moment und sende erneut.",
          sending: "Wird gesendet…",
          cooldown: "Erneut senden in {seconds} s",
          resend: "Bestätigungs-E-Mail erneut senden",
          back: "Zurück zur Anmeldung",
        },
      },
    },
    forgot: {
      metaTitle: "Passwort zurücksetzen",
      title: "Passwort vergessen?",
      subtitle:
        "Wir senden dir einen sicheren Link per E-Mail, um ein neues zu wählen.",
      email: "E-Mail",
      sending: "Wird gesendet…",
      submit: "Link zum Zurücksetzen senden",
      sentTitle: "Prüfe deine E-Mail",
      sentBody:
        "Falls es ein Konto für {email} gibt, ist ein Link zum Zurücksetzen unterwegs.",
      againCooldown: "Erneut senden in {seconds} s",
      again: "Erneut senden",
      sendFailed:
        "Wir konnten diese E-Mail nicht senden. Prüfe deine Verbindung und versuche es erneut.",
    },
    reset: {
      metaTitle: "Neues Passwort wählen",
      title: "Neues Passwort wählen",
      subtitle: "Mach es zu etwas, das nur du kennst.",
      newPassword: "Neues Passwort",
      confirm: "Passwort bestätigen",
      errors: {
        short: "Wähle ein Passwort mit mindestens 8 Zeichen.",
        mismatch: "Die Passwörter stimmen nicht überein.",
      },
      saving: "Wird gespeichert…",
      submit: "Neues Passwort speichern",
    },
  },
  welcome: {
    metaTitle: "Willkommen bei EPIC",
    notReadyTitle: "Dein Profil wird noch vorbereitet",
    notReadyBody:
      "Bitte aktualisiere in einem Moment. Falls das weiterhin passiert, nutze den Kontaktweg auf der Hilfeseite und eine Moderationsperson kümmert sich darum.",
    step: "Schritt eins von eins",
    title: "Willkommen, {name}",
    body: "Du bist drin. Erzähl ein bisschen über dich, damit andere dich finden und willkommen heißen können. Alles hier ist optional und du bestimmst, was andere Mitglieder sehen.",
  },
  profile: {
    handle: "Benutzername",
    handleNote:
      "Benutzernamen sind vorerst dauerhaft. Kontaktiere eine Moderationsperson, wenn du ihn ändern möchtest.",
    displayName: "Name, mit dem du angesprochen wirst",
    role: "Was machst du beruflich?",
    preferNot: "Möchte ich nicht sagen",
    region: "Region",
    regionPlaceholder: "Ohio oder einfach „Mittelwesten“",
    bio: "Ein bisschen über dich",
    bioPlaceholder:
      "Jahre in der Arbeit, was dir wichtig ist oder was du gerne lernen würdest.",
    showOnProfile: "Auf meinem Profil zeigen",
    showRole: "Meine Rolle",
    showRegion: "Meine Region",
    showBio: "Meine Biografie",
    visibilityNote:
      "Dein Name und Benutzername sind für angemeldete Mitglieder immer sichtbar. Verborgene Felder werden nie an andere Mitglieder gesendet.",
    saving: "Wird gespeichert…",
    save: "Profil speichern",
    onboardingAgreeBefore: "Indem du eintrittst, stimmst du unseren ",
    onboardingAgreeLink: "Gemeinschaftsregeln",
    onboardingAgreeAfter:
      " zu. Sei freundlich, schütze Vertraulichkeit und halte EPIC frei von Verkaufsgesprächen und Politik.",
    onboardingSubmitting: "Tür wird geöffnet…",
    onboardingSubmit: "EPIC betreten",
  },
  settings: {
    title: "Einstellungen",
    subtitle:
      "Du bestimmst, was andere Mitglieder sehen. Verborgene Felder werden ihnen nie offengelegt.",
    blockedTitle: "Blockierte Mitglieder",
    blockedBody:
      "Blockieren blendet deren Beiträge und Antworten für dich aus. Sie werden nicht benachrichtigt.",
    noBlocked: "Du hast niemanden blockiert.",
    unblock: "Entsperren",
    accountTitle: "Konto",
    signedInAs: "Angemeldet als",
    thisAccount: "dieses Konto",
    dataNoteBefore:
      "Um deine Daten herunterzuladen, nutze den Kontaktweg auf der ",
    helpPage: "Hilfeseite",
    dataNoteAfter:
      ". Wir halten sensible persönliche Informationen auf ein Minimum.",
    deleteTitle: "Konto löschen",
    deleteDesc:
      "Entfernt dein Profil, deine Beiträge, Antworten, Reaktionen und Benachrichtigungen dauerhaft. Dies kann nicht rückgängig gemacht werden.",
  },
  deleteAccount: {
    confirm:
      "{email} löschen? Dadurch werden dein Konto, Profil, Beiträge, Antworten, Reaktionen und Benachrichtigungen dauerhaft entfernt. Dies kann nicht rückgängig gemacht werden.",
    deleting: "Konto wird gelöscht…",
    submit: "Mein Konto löschen",
  },
  deletePost: {
    confirm: "Diesen Beitrag löschen? Dies kann nicht rückgängig gemacht werden.",
    deleting: "Wird gelöscht…",
    submit: "Löschen",
  },
  home: {
    greeting: "Schön, dich zu sehen, {name}",
    subtitle:
      "Das Verandenlicht ist an. Darüber spricht die Gemeinschaft gerade.",
    allSpaces: "Alle Räume",
    membershipPaused:
      "Deine Mitgliedschaft ist noch nicht aktiv, daher ist das Veröffentlichen pausiert. Du kannst die Gemeinschaft weiterhin lesen.",
    emptyTitle: "Der erste Stuhl gehört dir",
    emptyBody:
      "Noch nichts veröffentlicht. Sag Hallo auf der Veranda.",
    feedPagesLabel: "Feed-Seiten",
  },
  posts: {
    formerMember: "Ehemaliges Mitglied",
    memberFallback: "EPIC-Mitglied",
    backToHome: "Zurück zur Startseite",
    block: "Blockieren",
    blockNamed: "{name} blockieren",
    replies: {
      empty: "Noch keine Antworten",
      one: "{count} Antwort",
      other: "{count} Antworten",
    },
    replyPaused:
      "Antworten sind pausiert, während dein Mitgliedsstatus geprüft wird.",
    commentLabel: "Antwort hinzufügen",
    commentPlaceholder: "Sei warmherzig, hilfreich und du selbst.",
    commentNote: "Keine Falldetails oder identifizierenden Informationen.",
    commentSubmit: "Antworten",
    commentSending: "Wird gesendet…",
  },
  composer: {
    title: "Titel",
    optional: "(optional)",
    titlePlaceholder: "Gib eine kurze Überschrift",
    prompt: "Was beschäftigt dich in {space}?",
    bodyPlaceholder:
      "Teile eine Frage, eine Geschichte oder einen kleinen Erfolg. Echte Menschen hören zu.",
    note: "Bitte teile keine Namen, Fotos oder identifizierenden Details über Familien oder die Menschen, die du betreust.",
    submit: "Mit EPIC teilen",
    posting: "Wird veröffentlicht…",
  },
  reactions: {
    heart: "Herz",
    torch: "Fackel",
    clap: "Applaus",
  },
  report: {
    trigger: "Melden",
    whatsWrong: "Was stimmt nicht?",
    chooseReason: "Grund wählen",
    detailsPlaceholder:
      "Was eine Moderationsperson wissen sollte (optional)",
    submit: "Meldung senden",
    sending: "Wird gesendet…",
    reasons: {
      "Harassment or personal attack": "Belästigung oder persönlicher Angriff",
      "Identifies a family or deceased person":
        "Identifiziert eine Familie oder eine verstorbene Person",
      "Confidential business information":
        "Vertrauliche Geschäftsinformationen",
      "Spam or solicitation": "Spam oder Kaltakquise",
      "Political or partisan content": "Politische oder parteiische Inhalte",
      "Misleading or unsafe advice": "Irreführender oder unsicherer Rat",
      "Something else": "Etwas anderes",
    },
  },
  spaces: {
    names: {
      "front-porch": "Die Veranda",
      campfire: "Das Lagerfeuer",
      "break-room": "Der Pausenraum",
      "ask-epic": "Frag EPIC",
      "ive-been-there": "Ich war auch schon dort",
    },
    descriptions: {
      "front-porch":
        "Stell dich vor, teile ein Foto oder erzähl uns, wie deine Woche läuft. Alle fangen hier an.",
      campfire:
        "Geschichten, Erinnerungen und berufliche Erfahrungen, einfühlsam geteilt. Was dich stolz gemacht und was dich verändert hat.",
      "break-room":
        "Leichte Gespräche, Humor, Haustiere, Playlists und alltägliche Ermutigung. Auch das Leben außerhalb des Bestattungswesens gehört hierher.",
      "ask-epic":
        "Praktische Fragen und Ratschläge von Kollegen. Echte Erfahrung von Menschen, die die Arbeit verstehen.",
      "ive-been-there":
        "Unterstützende Erfahrungen und Lektionen aus schwierigen beruflichen Momenten. Bitte jemanden um Hilfe, der es wirklich versteht.",
    },
    guides: {
      default: {
        tagline: "Ein Raum für das Gespräch, das zum Moment passt.",
        about:
          "Lass dir Zeit, lies den Raum und bring ein, was den Tag von jemand anderem ein bisschen leichter macht.",
        rules: [
          "Beginne mit Freundlichkeit. Geh von guten Absichten aus.",
          "Schütze Familien und die Menschen, die wir betreuen — keine Namen oder identifizierenden Details.",
          "Keine Verkaufsgespräche, Anwerbung oder Eigenwerbung.",
          "Halte Politik und Parteidebatten aus diesem Raum heraus.",
        ],
      },
      "front-porch": {
        tagline: "Zieh dir einen Stuhl heran und sag Hallo.",
        about:
          "Hier beginnt die Gemeinschaft. Stell dich vor, erzähl, wie deine Woche läuft, oder teile einen kleinen Erfolg. Jede Rolle im Bestattungswesen ist hier willkommen — das Büro, die Einbalsamierung, das Krematorium und alles dazwischen.",
        rules: [
          "Stell dich vor und heiße das nächste neue Gesicht willkommen.",
          "Teile so viel oder so wenig, wie du dich wohlfühlst.",
          "Fotos sind willkommen, solange sie keine Familie und keine verstorbene Person identifizieren.",
          "Keine Verkaufsgespräche, Anwerbung oder Eigenwerbung.",
        ],
      },
      campfire: {
        tagline: "Geschichten, die es wert sind, weitergegeben zu werden.",
        about:
          "Manche Momente dieser Arbeit bleiben bei uns. Dieser Raum ist für die Geschichten, Erinnerungen und hart erarbeiteten Lektionen, die deine Art zu arbeiten geprägt haben — geteilt mit Rücksicht auf die beteiligten Menschen.",
        rules: [
          "Erzähl die Geschichte ohne identifizierende Details über Familien oder verstorbene Personen.",
          "Ehre die Toten und die Lebenden gleichermaßen.",
          "Frag erst, bevor du die Geschichte eines anderen teilst.",
          "Sensible Inhalte gehören hinter einen klaren Inhaltshinweis.",
        ],
      },
      "break-room": {
        tagline: "Das Leben außerhalb des Dienstes zählt auch.",
        about:
          "Haustiere, Playlists, Hobbys, schlechte Wortwitze und die kleinen Dinge, die dir nach einem langen Tag beim Abschalten helfen. Nicht jedes Gespräch muss über die Arbeit sein.",
        rules: [
          "Halte es leicht und einladend.",
          "Keine Politik oder Parteidebatten.",
          "Memes und Fotos sind willkommen — bitte freundlich halten.",
          "Keine Verkaufsgespräche oder Anwerbung.",
        ],
      },
      "ask-epic": {
        tagline: "Echte Erfahrung von Menschen, die es verstehen.",
        about:
          "Praktische Fragen, ehrliche Antworten und Ratschläge von Kollegen, die schon dort waren. Keine Frage ist zu klein, und niemand erwartet, dass du am ersten Tag alles weißt.",
        rules: [
          "Stell die Frage, die dich wirklich beschäftigt.",
          "Teile, was funktioniert hat — und was nicht.",
          "Gib keine medizinischen, rechtlichen oder finanziellen Ratschläge als Tatsache aus.",
          "Respektiere, dass jedes Unternehmen und jede Region anders arbeitet.",
        ],
      },
      "ive-been-there": {
        tagline: "Du musst es nicht allein tragen.",
        about:
          "Schwere Tage, belastende Momente und die Lektionen, die danach kamen. Dies ist ein unterstützender Raum, um jemanden um Hilfe zu bitten, der es wirklich versteht — und sie zurückzugeben, wenn du kannst.",
        rules: [
          "Antworte mit Empathie, bevor du Ratschläge gibst.",
          "Schütze Vertraulichkeit — keine Namen oder identifizierenden Details.",
          "Kein Urteil darüber, wie jemand zurechtkommt.",
          "Wenn jemand in einer Krise ist, ermutige zu professioneller Unterstützung und nutze die Hilfeseite.",
        ],
      },
    },
  },
  spacesList: {
    title: "Räume",
    subtitle:
      "Ein paar Räume, nicht hundert leere Foren. Wähle den, der zum Moment passt, und zieh dir einen Stuhl heran.",
    yourSpaces: "Deine Räume",
    allSpaces: "Alle Räume",
    joined: "Beigetreten",
    visit: "Besuchen",
    last: "zuletzt {time}",
  },
  space: {
    allSpacesBack: "Alle Räume",
    readFeed: "Feed lesen",
    join: "Raum beitreten",
    joined: "Beigetreten",
    joinTitle: "Diesem Raum beitreten",
    leaveTitle: "Diesen Raum verlassen",
    tabsLabel: "Raumbereiche",
    tabFeed: "Feed",
    tabAbout: "Über",
    tabMembers: "Mitglieder",
    postingPaused:
      "Veröffentlichen ist pausiert, während dein Mitgliedsstatus geprüft wird.",
    conversation: "Gespräch",
    new: "Neu",
    top: "Top",
    emptyTitle: "Starte das Gespräch",
    emptyBody:
      "Dieser Raum ist ruhig. Du könntest die erste Person sein, die etwas sagt, das es wert ist, sich zu versammeln.",
    feedPagesLabel: "Seiten des Raum-Feeds",
    topNote: "Top-Beiträge aus der letzten Aktivität",
    about: {
      title: "Über {name}",
      houseRules: "Hausregeln",
      guidelines: "Gemeinschaftsregeln",
      getHelp: "Hilfe holen",
      findPeopleTitle: "Finde deine Leute",
      findPeopleBody:
        "Sieh, wer Zeit in {name} verbringt und worüber sie sprechen.",
      meetMembers: "Mitglieder kennenlernen",
      goToFeed: "Zum Feed gehen",
      anotherRoomTitle: "Suchst du einen anderen Raum?",
      anotherRoomBody:
        "EPIC hat ein paar Räume, nicht hundert leere Foren. Entdecke den Rest der Gemeinschaft.",
      allSpaces: "Alle Räume",
    },
    members: {
      title: "Mitglieder von {name}",
      body: "Die Menschen, die diesen Raum ihr Zuhause nennen, und die Stimmen, die das Gespräch am Leben halten.",
      joinedTitle: "Diesem Raum beigetreten",
      noJoined:
        "Noch ist niemand beigetreten. Sei die erste Person — nutze den Beitreten-Button oben in diesem Raum.",
      contributorsTitle: "Top-Beitragende",
      noPosts:
        "Noch keine Beiträge. Die erste Stimme in diesem Raum könnte deine sein.",
      you: "Du",
      backToFeed: "Zurück zum Feed von {name}",
    },
  },
  members: {
    title: "Mitglieder",
    subtitle:
      "Finde deine Leute. Jede Rolle im Bestattungswesen ist willkommen, vom Büro bis zum Krematorium und alles dazwischen.",
    searchLabel: "Mitglieder suchen",
    searchPlaceholder: "Nach Name oder Benutzername suchen",
    search: "Suchen",
    emptyTitle: "Keine Mitglieder gefunden",
    emptyBody:
      "Versuche einen anderen Namen oder lade eine Kollegin oder einen Kollegen ein, EPIC beizutreten.",
    pagesLabel: "Mitgliederseiten",
    previous: "Zurück",
    more: "Weitere Mitglieder",
  },
  gatherings: {
    title: "Treffen",
    subtitle:
      "Kommt zusammen, online oder persönlich. Plane eine kommende Veranstaltung, die mit der Öffentlichkeit geteilt wird.",
    formTitle: "Treffen planen",
    titleLabel: "Titel der Veranstaltung",
    titlePlaceholder: "Virtueller Kaffee, Freitags-Freudentreff…",
    whenLabel: "Datum und Uhrzeit",
    locationLabel: "Ort oder Link",
    locationPlaceholder: "Online oder Stadt und Ort",
    detailsLabel: "Details",
    detailsPlaceholder: "Was sollten Mitglieder wissen, bevor sie teilnehmen?",
    optional: "(optional)",
    submit: "Treffen planen",
    submitting: "Wird geplant…",
    upcomingTitle: "Kommende Treffen",
    pastTitle: "Vergangene Treffen",
    emptyTitle: "Keine kommenden Veranstaltungen",
    emptyBody:
      "Plane das erste Treffen, damit die Gemeinschaft weiß, was als Nächstes kommt.",
    paused:
      "Das Planen ist pausiert, während dein Mitgliedsstatus geprüft wird.",
    host: "Geleitet von {name}",
    deleteConfirm:
      "Dieses Treffen löschen? Das kann nicht rückgängig gemacht werden.",
    deleting: "Wird gelöscht…",
    delete: "Löschen",
    past: "Vergangen",
  },
  memberProfile: {
    memberSince: "Mitglied seit {time}",
    editProfile: "Profil bearbeiten",
    recentPosts: "Letzte Beiträge",
    noPosts: "Noch keine Beiträge. Sag Hallo, wenn du bereit bist.",
  },
  notifications: {
    title: "Benachrichtigungen",
    subtitle: "Antworten, Erwähnungen und Hinweise des Moderationsteams.",
    markAllRead: "Alle als gelesen markieren",
    emptyTitle: "Gerade ist es still",
    emptyBody:
      "Wenn jemand dir antwortet, erscheint es hier.",
    actorFallback: "Eine Moderationsperson",
    nameFallback: "EPIC",
    reply: "hat auf deinen Beitrag geantwortet.",
    mention: "hat dich erwähnt.",
    moderation: "hat dir einen Moderationshinweis geschickt.",
    view: "Ansehen",
  },
  admin: {
    eyebrow: "Moderationswerkzeuge",
    title: "Gemeinschaftsgesundheit",
    subtitle:
      "Prüfe Meldungen im Kontext, halte für jede Aktion einen Grund fest und schütze eine einladende Gemeinschaft.",
    metrics: {
      activeMembers: "Aktive Mitglieder",
      postsThisWeek: "Beiträge diese Woche",
      replies: "Antworten",
      openReports: "Offene Meldungen",
    },
    queueTitle: "Meldungswarteschlange",
    waiting: "{count} wartend",
    queueEmpty:
      "Nichts in der Warteschlange. Danke, dass du auf den Raum achtest.",
    reportedBy: "Gemeldet von {name}",
    memberFallback: "einem Mitglied",
    openPost: "Beitrag öffnen",
    openDiscussion: "Diskussion öffnen",
    statusLabel: "Status: {status}",
    unavailable: "Inhalt ist nicht mehr verfügbar.",
    reasonPlaceholder:
      "Grund für die Aktion (wird im Prüfprotokoll festgehalten)",
    remove: "Inhalt entfernen",
    restore: "Wiederherstellen",
    restrict: "Mitglied einschränken",
    reinstate: "Wieder zulassen",
    warn: "Verwarnung senden",
    resolved: "Als erledigt markieren",
    dismiss: "Verwerfen",
    newestMembers: "Neueste Mitglieder",
    statuses: {
      pending: "ausstehend",
      active: "aktiv",
      restricted: "eingeschränkt",
      deactivated: "deaktiviert",
    },
    roles: {
      member: "Mitglied",
      moderator: "Moderator",
      admin: "Administrator",
    },
    types: {
      post: "Beitrag",
      comment: "Kommentar",
      member: "Mitglied",
    },
    reportStatuses: {
      open: "offen",
      reviewing: "in Prüfung",
      resolved: "erledigt",
      dismissed: "verworfen",
    },
  },
  help: {
    metaTitle: "Hilfe",
    eyebrow: "Unterstützung",
    title: "Hilfe und Kontakt",
    subtitle:
      "Echte Menschen betreiben EPIC. Wenn sich etwas falsch, unsicher oder verwirrend anfühlt, sag es uns.",
    faq: [
      {
        question: "Ist EPIC wirklich kostenlos?",
        answer:
          "Ja. Die normale Teilnahme ist kostenlos und es gibt keine Paywall. EPIC hat keine Anbieterwerbung, keine gesponserten Feed-Platzierungen und verkauft keine Mitgliedsinformationen.",
      },
      {
        question: "Wer kann beitreten?",
        answer:
          "Aktuelle und ehemalige Beschäftigte im Bestattungswesen sowie Studierende des Berufs. Jede Rolle ist willkommen: Bestatter, Einbalsamierer, Trauerfall-Organisation, Personal für Überführungen und Feuerbestattung, Verwaltungsteams, Inhaber, Anbieter, die den Beruf bedienen, und Lehrkräfte. Die endgültigen Teilnahme- und Verifizierungsdetails werden vor dem Onboarding bestätigt.",
      },
      {
        question: "Warum muss ich meine E-Mail bestätigen?",
        answer:
          "Die E-Mail-Bestätigung hält die Gemeinschaft echt und reduziert Spam. Du musst deine E-Mail bestätigen, bevor du Beiträge veröffentlichen kannst. Wenn dein Bestätigungslink abgelaufen ist, melde dich an und fordere einen neuen an.",
      },
      {
        question: "Wie melde ich etwas?",
        answer:
          "Nutze die Schaltfläche Melden bei einem Beitrag, einer Antwort oder einem Mitgliederprofil. Wähle einen Grund und füge nach Möglichkeit Kontext hinzu. Meldungen gehen in die Moderationswarteschlange und werden mit dem umgebenden Gespräch im Blick geprüft.",
      },
      {
        question: "Wie blockiere ich jemanden?",
        answer:
          "Nutze Blockieren bei einem Beitrag, einer Antwort oder einem Mitgliederprofil oder verwalte deine Liste in den Einstellungen. Blockieren blendet deren Beiträge und Antworten für dich aus, und sie werden nicht benachrichtigt.",
      },
      {
        question: "Kann ich mein Konto löschen oder meine Daten herunterladen?",
        answer:
          "Ja. Du kannst dein Konto in den Einstellungen löschen. Für einen Datenexport oder eine Deaktivierungsanfrage kontaktiere das Team über die Adresse unten. Wir speichern so wenige sensible persönliche Informationen wie möglich.",
      },
      {
        question: "Was fehlt vorerst?",
        answer:
          "Native Apps, Direktnachrichten, Veranstaltungen, Stellenangebote, Anbieterkataloge und automatisierte Gemeinschaftsantworten sind nur geplant, wenn Mitglieder einen echten Bedarf zeigen. Die erste Aufgabe ist eine sichere, aktive Gemeinschaft.",
      },
    ],
    contactTitle: "Kontaktiere das Team",
    contactBody:
      "Bei dringenden Sicherheitsbedenken, Drohungen, Belästigung, Doxxing oder Datenschutzfragen schreibe dem Moderationsteam eine E-Mail. Füge einen Link zum Inhalt und so viel Kontext bei, wie du sicher teilen kannst.",
    contactNote:
      "Ersetze diese Adresse vor dem öffentlichen Start durch den offiziellen EPIC-Kontakt.",
    readBefore: "Lies die ",
    guidelines: "Gemeinschaftsregeln",
    readMiddle: " oder kehre ",
    home: "zur Startseite",
    readAfter: " zurück.",
  },
  guidelines: {
    metaTitle: "Gemeinschaftsregeln",
    eyebrow: "Über EPIC",
    title: "Gemeinschaftsregeln",
    intro:
      "EPIC ist ein Clubhaus für Menschen, die im Bestattungswesen arbeiten. Es ist kostenlos, unabhängig, nicht kommerziell und unpolitisch. Diese Regeln schützen das Vertrauen, das es lohnenswert macht, hier zu sein.",
    people: {
      title: "Zuerst die Menschen und Beziehungen",
      items: [
        "Behandle jedes Mitglied mit Respekt, unabhängig von Titel oder Rolle.",
        "Keine Verkaufsgespräche, Anbieterwerbung, Kaltakquise oder bezahlte Sichtbarkeit.",
        "Keine politischen Kampagnen, Parteidebatten oder Lobbyarbeit. EPIC ist nicht der Ort dafür.",
        "Diskutiere über Ideen, nicht über Menschen. Belästigung, Drohungen und persönliche Angriffe sind nicht willkommen.",
      ],
    },
    families: {
      title: "Schütze Familien und vertrauliche Informationen",
      items: [
        "Teile keine Namen, Fotos, Falldetails oder identifizierenden Geschichten über verstorbene Personen oder Familien ohne angemessene Befugnis und Zustimmung.",
        "Veröffentliche keine vertraulichen Geschäftsinformationen oder etwas, das eine Familie identifizieren könnte, die du betreust.",
        "Frag dich: Würde die Familie sich hier wiedererkennen? Wenn ja, poste es nicht. Teile die Lektion, nicht den Fall.",
      ],
    },
    conversations: {
      title: "Hilfreiche Gespräche",
      items: [
        "Stell echte Fragen. Teile, was tatsächlich geholfen hat.",
        "Kein Spam, irreführende Behauptungen oder unsichere Ratschläge, die als berufliche, rechtliche, klinische oder regulatorische Anleitung dargestellt werden.",
        "Wenn ein Gespräch dringend oder unsicher wird, melde es. Die Moderation kann schnell handeln.",
      ],
    },
    privacy: {
      title: "Privatsphäre und Sicherheit",
      items: [
        "Mitgliederinhalte sind privat für angemeldete Mitglieder und werden nicht von öffentlichen Suchmaschinen indexiert.",
        "Du bestimmst, welche Profilfelder andere Mitglieder sehen können. Verborgene Felder werden nie offengelegt.",
        "Melde einen Beitrag, eine Antwort oder ein Mitglied über die Schaltfläche Melden. Blockiere jeden, mit dem du nicht interagieren möchtest.",
      ],
      helpBefore:
        "Bei Drohungen, Belästigung, Doxxing oder dringenden Datenschutzbedenken nutze den Kontaktweg auf der ",
      helpLink: "Hilfeseite",
      helpAfter: ".",
    },
    moderation: {
      title: "So funktioniert die Moderation",
      paragraphs: [
        "Meldungen gehen in eine Moderationswarteschlange. Eine Moderationsperson prüft den Inhalt im Kontext und kann ihn ausblenden oder entfernen, ein Konto verwarnen oder einschränken oder nichts tun. Aktionen werden mit einem Grund festgehalten. Moderation dient dem Schutz einer einladenden, vertraulichen Gemeinschaft und nicht der Kontrolle von Persönlichkeit.",
        "Zugriffsstufen werden auf dem Server durchgesetzt: Gast, ausstehendes Mitglied, aktives Mitglied, Moderator und Administrator. Ein Mitglied wird wegen einer Berufsbezeichnung nie als weniger wichtig behandelt.",
      ],
    },
    shortTitle: "Die Kurzfassung",
    shortBody:
      "Sei freundlich. Schütze Familien. Teile, was hilft. Kein Verkauf, keine Politik, keine Rüpel. Alle gehören dazu.",
    join: "EPIC beitreten",
    getHelp: "Hilfe holen",
  },
  notFound: {
    eyebrow: "404",
    title: "Dieser Stuhl ist leer",
    body: "Die gesuchte Seite wurde möglicherweise verschoben, entfernt oder hat nie existiert. Die Veranda ist noch offen.",
    goHome: "Zur Startseite",
    browseSpaces: "Räume entdecken",
  },
  actions: {
    signInRequired: "Bitte melde dich an, um fortzufahren.",
    profileNotReady: "Dein Mitgliederprofil ist noch nicht bereit.",
    membershipInactive:
      "Deine Mitgliedschaft ist nicht aktiv. Kontaktiere eine Moderationsperson.",
    genericError: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    chooseSpace: "Wähle einen Raum für deinen Beitrag.",
    postTooShort: "Teile ein bisschen mehr, bevor du veröffentlichst.",
    postTooLong: "Beiträge sind auf 5.000 Zeichen begrenzt.",
    titleTooLong: "Titel sind auf 120 Zeichen begrenzt.",
    postSaveFailed:
      "Wir konnten diesen Beitrag nicht speichern. Bitte versuche es erneut.",
    postNotFound: "Dieser Beitrag konnte nicht gefunden werden.",
    postDeleteFailed:
      "Wir konnten diesen Beitrag nicht löschen. Bitte versuche es erneut.",
    discussionNotFound: "Diese Diskussion konnte nicht gefunden werden.",
    replyEmpty: "Schreibe zuerst eine Antwort.",
    replyTooLong: "Antworten sind auf 2.000 Zeichen begrenzt.",
    replySaveFailed:
      "Wir konnten diese Antwort nicht speichern. Bitte versuche es erneut.",
    replyPosted: "Antwort veröffentlicht.",
    reportTypeUnsupported: "Dieser Meldungstyp wird nicht unterstützt.",
    reportReasonRequired: "Wähle einen Grund für die Meldung.",
    reportDetailsTooLong: "Halte Details unter 1.000 Zeichen.",
    reportFailed:
      "Wir konnten diese Meldung nicht einreichen. Bitte versuche es erneut.",
    reportSuccess:
      "Danke. Eine Moderationsperson wird dies prüfen. Bei dringenden Sicherheitsbedenken nutze den Kontaktweg in der Hilfe.",
    displayNameRequired:
      "Füge den Namen hinzu, den Mitglieder sehen sollen.",
    displayNameTooLong:
      "Halte deinen Anzeigenamen unter 60 Zeichen.",
    bioTooLong: "Biografien sind auf 500 Zeichen begrenzt.",
    profileSaveFailed:
      "Wir konnten dein Profil nicht speichern. Bitte versuche es erneut.",
    profileUpdated: "Profil aktualisiert.",
    accountDeleteFailed:
      "Wir konnten dein Konto nicht löschen. Bitte versuche es erneut.",
    gatheringTitleRequired: "Gib einen Titel für das Treffen an.",
    gatheringTitleTooLong: "Titel von Treffen sind auf 120 Zeichen begrenzt.",
    gatheringDateRequired: "Wähle ein Datum und eine Uhrzeit für das Treffen.",
    gatheringDatePast: "Wähle ein Datum und eine Uhrzeit in der Zukunft.",
    gatheringDetailsTooLong: "Details sind auf 2.000 Zeichen begrenzt.",
    gatheringLocationTooLong: "Orte sind auf 120 Zeichen begrenzt.",
    gatheringNotFound: "Dieses Treffen konnte nicht gefunden werden.",
    gatheringSaveFailed:
      "Wir konnten dieses Treffen nicht planen. Bitte versuche es erneut.",
    gatheringDeleteFailed:
      "Wir konnten dieses Treffen nicht löschen. Bitte versuche es erneut.",
  },
  authErrors: {
    accountExists:
      "Für diese E-Mail gibt es bereits ein EPIC-Konto. Versuche stattdessen, dich anzumelden.",
    rateLimit:
      "Zu viele E-Mails in kurzer Zeit gesendet. Warte etwas und versuche es dann erneut.",
    unauthorizedAddress:
      "Diese Adresse kann noch keine EPIC-Mails empfangen. Wenn du diese Website betreibst, füge die Adresse deiner Supabase-Organisation hinzu oder konfiguriere eigenes SMTP.",
    signupDisabled: "Neue Registrierungen sind gerade pausiert.",
  },
  time: {
    justNow: "gerade eben",
    minutes: "vor {count} Min.",
    hours: "vor {count} Std.",
    days: "vor {count} T.",
  },
};

export default de;
