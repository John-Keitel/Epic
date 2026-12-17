import type { Dictionary } from "./en";

const es: Dictionary = {
  meta: {
    title: "EPIC — La comunidad funeraria donde todos pertenecen",
    description:
      "Una comunidad en línea gratuita, acogedora e independiente para quienes trabajan en servicios funerarios. No se requieren títulos. Ven a sentarte con nosotros.",
  },
  language: {
    label: "Cambiar idioma",
    menuLabel: "Elige un idioma",
  },
  images: {
    add: "Añadir fotos",
    hint: "Hasta 4 fotos, 5 MB cada una",
    remove: "Quitar foto {index}",
    attachedAlt: "Foto adjunta {index}",
    errors: {
      tooMany: "Puedes adjuntar hasta 4 fotos.",
      tooLarge: "Cada foto debe pesar 5 MB o menos.",
      type: "Elige imágenes JPG, PNG, WebP o GIF.",
      uploadFailed: "No pudimos subir esa foto. Inténtalo de nuevo.",
    },
  },
  common: {
    posts: { one: "publicación", other: "publicaciones" },
    members: { one: "miembro", other: "miembros" },
    page: "Página {page}",
    newer: "Más recientes",
    older: "Más antiguas",
    signOut: "Cerrar sesión",
  },
  roles: {
    "Funeral director": "Director funerario",
    Embalmer: "Embalsamador",
    Arranger: "Organizador de servicios",
    "Funeral home staff": "Personal de funeraria",
    "Owner / manager": "Propietario / gerente",
    "Cremation professional": "Profesional de cremación",
    "Pet aftercare": "Cuidado posterior de mascotas",
    "Student / apprentice": "Estudiante / aprendiz",
    Educator: "Educador",
    "Vendor / partner": "Proveedor / socio",
    Retired: "Jubilado",
    Other: "Otro",
  },
  header: {
    mainNav: "Principal",
    nav: {
      community: "Comunidad",
      stories: "Historias",
      gatherings: "Encuentros",
      about: "Acerca de EPIC",
    },
    explore: "Explorar",
    signIn: "Iniciar sesión",
    comeSitWithUs: "Ven a sentarte",
  },
  nav: {
    mainLabel: "Comunidad",
    home: "Inicio",
    spaces: "Espacios",
    members: "Miembros",
    gatherings: "Encuentros",
    notifications: "Notificaciones",
    alerts: "Alertas",
    settings: "Configuración",
    me: "Yo",
    moderation: "Moderación",
  },
  appShell: {
    youBelong: "Aquí perteneces.",
  },
  landing: {
    pill: "Gratis. Independiente. Para todos en servicios funerarios.",
    title: "Bienvenido a EPIC",
    subtitle: "La comunidad funeraria donde todos pertenecen",
    body: "Sin cuotas de membresía. Sin discursos de ventas. Sin títulos obligatorios. Solo personas que entienden el trabajo, la vida y a los demás.",
    openCommunity: "Abrir la comunidad",
    comeSit: "Ven a sentarte con nosotros",
    browseSpaces: "Explorar espacios",
    seeWhatsHappening: "Mira qué está pasando",
    badges: {
      private: "Privado para miembros",
      roles: "Todos los roles son bienvenidos",
      noAds: "Sin anuncios, nunca",
    },
    community: {
      title: "Pasa adelante",
      subtitle: "Algunas de las salas que te esperan adentro.",
      browseAll: "Ver todos los espacios",
      visit: "Visitar {name}",
      reactions: {
        hearts: "Corazones",
        replies: "Respuestas",
        claps: "Aplausos",
      },
      spaces: {
        "front-porch": {
          name: "El Porche",
          description:
            "Preséntate, comparte una foto o cuéntanos cómo va tu semana.",
          excerpt:
            "¡Soy nuevo aquí! Me emociona encontrar un lugar donde la gente de verdad me entiende.",
        },
        "ive-been-there": {
          name: "He Pasado Por Eso",
          description:
            "Pide consejo a alguien que de verdad entiende.",
          excerpt:
            "¿Cómo pones límites sin sentir culpa? Últimamente me cuesta mucho decir que no.",
        },
        "break-room": {
          name: "La Sala de Descanso",
          description:
            "Mascotas, listas de música, pasatiempos, humor y la vida fuera de los servicios funerarios.",
          excerpt:
            "Vinilo del domingo + café = reinicio. ¿Qué suena en tu lista hoy?",
        },
      },
    },
    stories: {
      title: "Personas reales. Historias reales. Apoyo real.",
      body: "EPIC está hecha para toda la profesión: directores funerarios, embalsamadores, organizadores de servicios, personal de cremación y traslados, estudiantes y quienes trabajan tras bambalinas. Tu título no te hace más importante aquí. Tú perteneces.",
      join: "Únete a la comunidad",
    },
    gatherings: {
      title: "Próximos eventos",
      empty: "No hay próximos eventos",
      viewAll: "Ver todos los encuentros",
      coffeeTitle: "Café virtual — miércoles, 7 p. m.",
      coffeeBody: "Toma una taza y únete a la conversación.",
      joyTitle: "Encuentro de alegría del viernes",
      joyBody:
        "Comparte un logro, una sonrisa o algo bueno de tu semana.",
      guidelines: "Leer las normas",
    },
    footer: {
      tagline:
        "La comunidad funeraria donde todos pertenecen. Gratis, independiente y hecha con cariño para quienes hacen este trabajo.",
      guidelines: "Normas",
      help: "Ayuda",
      community: "Comunidad",
      signIn: "Iniciar sesión",
    },
  },
  auth: {
    login: {
      metaTitle: "Iniciar sesión",
      title: "Bienvenido de nuevo",
      subtitle: "La luz del porche está encendida. Pasa.",
      linkError:
        "No pudimos completar ese enlace de inicio de sesión. Inténtalo de nuevo.",
      email: "Correo electrónico",
      password: "Contraseña",
      forgot: "¿La olvidaste?",
      submitting: "Iniciando sesión…",
      submit: "Iniciar sesión",
      newTo: "¿Nuevo en EPIC?",
      comeSit: "Ven a sentarte con nosotros",
      errors: {
        notConfirmed:
          "Tu correo aún no está confirmado. Revisa tu bandeja de entrada para el enlace o envía uno nuevo abajo.",
        invalid: "El correo y la contraseña no coinciden. Inténtalo de nuevo.",
        tooMany:
          "Demasiados intentos. Espera un momento e inténtalo de nuevo.",
        sendFailed:
          "No pudimos enviar ese correo. Revisa tu conexión e inténtalo de nuevo.",
        resendSent:
          "Enlace de confirmación enviado. Revisa tu bandeja de entrada y la carpeta de correo no deseado.",
      },
      resend: {
        sending: "Enviando…",
        cooldown: "Reenviar en {seconds} s",
        label: "Reenviar correo de confirmación",
      },
    },
    join: {
      metaTitle: "Únete a EPIC",
      title: "Acerca una silla.",
      body: "EPIC es una comunidad gratuita para todos los que trabajan en y alrededor de los servicios funerarios. Ningún título, empleador o puesto hace que alguien sea más importante que otra persona.",
      benefits: [
        "Gratis unirse, sin muro de pago para la participación habitual.",
        "Sin publicidad de proveedores, solicitudes ni contenido patrocinado en el feed.",
        "Apartidista, sin cabildeo y muy comprometida con la privacidad de los miembros.",
      ],
      alreadyMember: "¿Ya eres miembro?",
      signIn: "Iniciar sesión",
      form: {
        displayName: "Nombre con el que te identificas",
        handle: "Usuario",
        handleTitle: "De 3 a 30 letras, números o guiones bajos",
        role: "¿A qué te dedicas?",
        optional: "(opcional)",
        preferNot: "Prefiero no decirlo",
        region: "Región",
        regionPlaceholder: "Ohio, o simplemente “Medio Oeste”",
        email: "Correo electrónico",
        emailPlaceholder: "tu@ejemplo.com",
        password: "Contraseña",
        passwordPlaceholder: "Al menos 8 caracteres",
        agreeBefore: "Acepto las ",
        guidelines: "normas de la comunidad",
        agreeAfter:
          " y el enfoque de privacidad. Entiendo que EPIC es gratuita, no comercial y apartidista.",
        submitting: "Abriendo la puerta…",
        submit: "Únete a EPIC",
        errors: {
          displayName: "Dinos el nombre con el que te gustaría aparecer.",
          handle: "Tu usuario necesita al menos 3 letras o números.",
          password: "Elige una contraseña de al menos 8 caracteres.",
          existing:
            "Ese correo ya tiene una cuenta de EPIC. Intenta iniciar sesión o restablece tu contraseña si no la recuerdas.",
          network:
            "No pudimos conectar con el servicio de registro. Revisa tu conexión e inténtalo de nuevo.",
          resendFailed:
            "No pudimos enviar ese correo. Revisa tu conexión e inténtalo de nuevo.",
          resendSent:
            "Enlace de confirmación enviado de nuevo. Revisa tu bandeja de entrada y la carpeta de correo no deseado.",
        },
        sent: {
          title: "Revisa tu correo",
          body: "Enviamos un enlace de confirmación a {email}. Ábrelo para terminar de unirte a EPIC; después podrás presentarte en El Porche.",
          hint: "¿No lo ves? Revisa tu carpeta de correo no deseado o espera un momento y reenvíalo.",
          sending: "Enviando…",
          cooldown: "Reenviar en {seconds} s",
          resend: "Reenviar correo de confirmación",
          back: "Volver a iniciar sesión",
        },
      },
    },
    forgot: {
      metaTitle: "Restablecer contraseña",
      title: "¿Olvidaste tu contraseña?",
      subtitle: "Te enviaremos por correo un enlace seguro para elegir una nueva.",
      email: "Correo electrónico",
      sending: "Enviando…",
      submit: "Enviar enlace de restablecimiento",
      sentTitle: "Revisa tu correo",
      sentBody:
        "Si existe una cuenta para {email}, un enlace de restablecimiento va en camino.",
      againCooldown: "Enviar de nuevo en {seconds} s",
      again: "Enviar de nuevo",
      sendFailed:
        "No pudimos enviar ese correo. Revisa tu conexión e inténtalo de nuevo.",
    },
    reset: {
      metaTitle: "Elige una nueva contraseña",
      title: "Elige una nueva contraseña",
      subtitle: "Haz que sea algo que solo tú sepas.",
      newPassword: "Nueva contraseña",
      confirm: "Confirmar contraseña",
      errors: {
        short: "Elige una contraseña de al menos 8 caracteres.",
        mismatch: "Las contraseñas no coinciden.",
      },
      saving: "Guardando…",
      submit: "Guardar nueva contraseña",
    },
  },
  welcome: {
    metaTitle: "Bienvenido a EPIC",
    notReadyTitle: "Tu perfil aún se está preparando",
    notReadyBody:
      "Actualiza en un momento. Si esto sigue pasando, usa la ruta de contacto en la página de Ayuda y un moderador lo resolverá.",
    step: "Paso uno de uno",
    title: "Bienvenido, {name}",
    body: "Ya estás dentro. Cuéntanos un poco sobre ti para que la gente pueda encontrarte y darte la bienvenida. Todo aquí es opcional y tú controlas lo que ven los demás miembros.",
  },
  profile: {
    handle: "Usuario",
    handleNote:
      "Los usuarios son permanentes por ahora. Contacta a un moderador si necesitas cambiarlo.",
    displayName: "Nombre con el que te identificas",
    role: "¿A qué te dedicas?",
    preferNot: "Prefiero no decirlo",
    region: "Región",
    regionPlaceholder: "Ohio, o simplemente “Medio Oeste”",
    bio: "Un poco sobre ti",
    bioPlaceholder:
      "Años en el trabajo, lo que te importa o lo que te encantaría aprender.",
    showOnProfile: "Mostrar en mi perfil",
    showRole: "Mi rol",
    showRegion: "Mi región",
    showBio: "Mi biografía",
    visibilityNote:
      "Tu nombre y usuario siempre son visibles para los miembros con sesión iniciada. Los campos ocultos nunca se envían a otros miembros.",
    saving: "Guardando…",
    save: "Guardar perfil",
    onboardingAgreeBefore: "Al entrar aceptas nuestras ",
    onboardingAgreeLink: "normas de la comunidad",
    onboardingAgreeAfter:
      ". Sé amable, protege la confidencialidad y mantén a EPIC libre de ventas y política.",
    onboardingSubmitting: "Abriendo la puerta…",
    onboardingSubmit: "Entrar a EPIC",
  },
  settings: {
    title: "Configuración",
    subtitle:
      "Tú controlas lo que ven los demás miembros. Los campos ocultos nunca se exponen.",
    blockedTitle: "Miembros bloqueados",
    blockedBody:
      "Bloquear oculta sus publicaciones y respuestas para ti. No se les notifica.",
    noBlocked: "No has bloqueado a nadie.",
    unblock: "Desbloquear",
    accountTitle: "Cuenta",
    signedInAs: "Sesión iniciada como",
    thisAccount: "esta cuenta",
    dataNoteBefore:
      "Para descargar tus datos, usa la ruta de contacto en la ",
    helpPage: "página de Ayuda",
    dataNoteAfter:
      ". Mantenemos la información personal sensible al mínimo.",
    deleteTitle: "Eliminar cuenta",
    deleteDesc:
      "Elimina permanentemente tu perfil, publicaciones, respuestas, reacciones y notificaciones. Esto no se puede deshacer.",
  },
  deleteAccount: {
    confirm:
      "¿Eliminar {email}? Esto elimina permanentemente tu cuenta, perfil, publicaciones, respuestas, reacciones y notificaciones. No se puede deshacer.",
    deleting: "Eliminando cuenta…",
    submit: "Eliminar mi cuenta",
  },
  deletePost: {
    confirm: "¿Eliminar esta publicación? No se puede deshacer.",
    deleting: "Eliminando…",
    submit: "Eliminar",
  },
  home: {
    greeting: "Qué bueno verte, {name}",
    subtitle:
      "La luz del porche está encendida. Esto es de lo que habla la comunidad.",
    allSpaces: "Todos los espacios",
    membershipPaused:
      "Tu membresía aún no está activa, así que publicar está en pausa. Puedes seguir leyendo la comunidad.",
    emptyTitle: "La primera silla es tuya",
    emptyBody:
      "Aún no se ha publicado nada. Saluda en El Porche.",
    feedPagesLabel: "Páginas del feed",
  },
  posts: {
    formerMember: "Antiguo miembro",
    memberFallback: "Miembro de EPIC",
    backToHome: "Volver al inicio",
    block: "Bloquear",
    blockNamed: "Bloquear a {name}",
    replies: {
      empty: "Aún no hay respuestas",
      one: "{count} respuesta",
      other: "{count} respuestas",
    },
    replyPaused:
      "Las respuestas están en pausa mientras se revisa el estado de tu membresía.",
    commentLabel: "Añadir una respuesta",
    commentPlaceholder: "Sé cálido, sé útil, sé tú mismo.",
    commentNote: "Sin detalles de casos ni información identificable.",
    commentSubmit: "Responder",
    commentSending: "Enviando…",
  },
  composer: {
    title: "Título",
    optional: "(opcional)",
    titlePlaceholder: "Dale un titular breve",
    prompt: "¿Qué tienes en mente en {space}?",
    bodyPlaceholder:
      "Comparte una pregunta, una historia o un pequeño logro. Hay personas reales escuchando.",
    note: "Por favor, no compartas nombres, fotos ni detalles identificables sobre familias o las personas a las que sirves.",
    submit: "Compartir con EPIC",
    posting: "Publicando…",
  },
  reactions: {
    heart: "Corazón",
    torch: "Antorcha",
    clap: "Aplauso",
  },
  report: {
    trigger: "Reportar",
    whatsWrong: "¿Qué está mal?",
    chooseReason: "Elige un motivo",
    detailsPlaceholder: "Algo que un moderador deba saber (opcional)",
    submit: "Enviar reporte",
    sending: "Enviando…",
    reasons: {
      "Harassment or personal attack": "Acoso o ataque personal",
      "Identifies a family or deceased person":
        "Identifica a una familia o a una persona fallecida",
      "Confidential business information":
        "Información comercial confidencial",
      "Spam or solicitation": "Spam o solicitud comercial",
      "Political or partisan content": "Contenido político o partidista",
      "Misleading or unsafe advice": "Consejo engañoso o peligroso",
      "Something else": "Otra cosa",
    },
  },
  spaces: {
    names: {
      "front-porch": "El Porche",
      campfire: "La Fogata",
      "break-room": "La Sala de Descanso",
      "ask-epic": "Pregunta a EPIC",
      "ive-been-there": "He Pasado Por Eso",
    },
    descriptions: {
      "front-porch":
        "Preséntate, comparte una foto o cuéntanos cómo va tu semana. Todos empiezan aquí.",
      campfire:
        "Historias, recuerdos y experiencias profesionales compartidas con sensibilidad. Lo que te hizo sentir orgulloso, lo que te cambió.",
      "break-room":
        "Conversación ligera, humor, mascotas, listas de música y ánimo cotidiano. La vida fuera de los servicios funerarios también cabe aquí.",
      "ask-epic":
        "Preguntas prácticas y consejos de colegas. Experiencia real de personas que entienden el trabajo.",
      "ive-been-there":
        "Experiencias de apoyo y lecciones aprendidas en momentos profesionales difíciles. Pide ayuda a alguien que de verdad entienda.",
    },
    guides: {
      default: {
        tagline: "Una sala para la conversación que encaja con el momento.",
        about:
          "Tómate tu tiempo, mira el ambiente y aporta algo que aligere un poco el día de otra persona.",
        rules: [
          "Empieza con amabilidad. Supón buena intención.",
          "Protege a las familias y a las personas a las que servimos: sin nombres ni detalles identificables.",
          "Sin discursos de ventas, reclutamiento ni autopromoción.",
          "Mantén la política y los debates partidistas fuera de esta sala.",
        ],
      },
      "front-porch": {
        tagline: "Acerca una silla y saluda.",
        about:
          "Aquí empieza la comunidad. Preséntate, cuenta cómo va tu semana o comparte un pequeño logro. Todos los roles de los servicios funerarios son bienvenidos: oficina, sala de embalsamamiento, crematorio y todo lo que hay entre medio.",
        rules: [
          "Preséntate y haz que la próxima persona nueva se sienta en casa.",
          "Comparte todo lo que te resulte cómodo, ni más ni menos.",
          "Las fotos son bienvenidas siempre que no identifiquen a una familia o a una persona fallecida.",
          "Sin discursos de ventas, reclutamiento ni autopromoción.",
        ],
      },
      campfire: {
        tagline: "Historias que vale la pena transmitir.",
        about:
          "Algunos momentos de este trabajo se quedan con nosotros. Esta sala es para las historias, recuerdos y lecciones ganadas con esfuerzo que formaron tu manera de ejercer, compartidas con cuidado por las personas involucradas.",
        rules: [
          "Cuenta la historia sin detalles identificables sobre familias o personas fallecidas.",
          "Honra a los muertos y a los vivos por igual.",
          "Pide permiso antes de compartir la historia de otra persona.",
          "El contenido sensible va detrás de una nota de contenido clara.",
        ],
      },
      "break-room": {
        tagline: "La vida fuera del servicio también importa.",
        about:
          "Mascotas, listas de música, pasatiempos, chistes malos y las pequeñas cosas que te ayudan a recargar después de un día largo. No toda conversación tiene que ser sobre el trabajo.",
        rules: [
          "Mantén un ambiente ligero y acogedor.",
          "Sin política ni debates partidistas.",
          "Los memes y las fotos son bienvenidos; que sean amables.",
          "Sin discursos de ventas ni reclutamiento.",
        ],
      },
      "ask-epic": {
        tagline: "Experiencia real de personas que lo entienden.",
        about:
          "Preguntas prácticas, respuestas honestas y consejos de colegas que han estado ahí. Ninguna pregunta es demasiado pequeña y nadie espera que sepas todo el primer día.",
        rules: [
          "Haz la pregunta que de verdad te está dando vueltas.",
          "Comparte lo que funcionó y lo que no.",
          "No des consejos médicos, legales o financieros como hechos.",
          "Respeta que cada funeraria y región hace las cosas de manera diferente.",
        ],
      },
      "ive-been-there": {
        tagline: "No tienes que cargarlo solo.",
        about:
          "Días difíciles, momentos pesados y las lecciones que vinieron después. Esta es una sala de apoyo para pedir ayuda a alguien que de verdad entiende y para ofrecerla cuando puedas.",
        rules: [
          "Responde con empatía antes de dar consejos.",
          "Protege la confidencialidad: sin nombres ni detalles identificables.",
          "Sin juicios sobre cómo alguien está sobrellevando las cosas.",
          "Si alguien está en crisis, anima a buscar apoyo profesional y usa la página de Ayuda.",
        ],
      },
    },
  },
  spacesList: {
    title: "Espacios",
    subtitle:
      "Unas pocas salas, no cien foros vacíos. Elige la que encaje con el momento y acerca una silla.",
    yourSpaces: "Tus espacios",
    allSpaces: "Todos los espacios",
    joined: "Unido",
    visit: "Visitar",
    last: "última {time}",
  },
  space: {
    allSpacesBack: "Todos los espacios",
    readFeed: "Leer el feed",
    join: "Unirse al espacio",
    joined: "Unido",
    joinTitle: "Unirse a este espacio",
    leaveTitle: "Salir de este espacio",
    tabsLabel: "Secciones del espacio",
    tabFeed: "Feed",
    tabAbout: "Acerca de",
    tabMembers: "Miembros",
    postingPaused:
      "Publicar está en pausa mientras se revisa el estado de tu membresía.",
    conversation: "Conversación",
    new: "Nuevas",
    top: "Populares",
    emptyTitle: "Inicia la conversación",
    emptyBody:
      "Esta sala está tranquila. Podrías ser la primera persona en decir algo que valga la pena compartir.",
    feedPagesLabel: "Páginas del feed del espacio",
    topNote: "Publicaciones populares por actividad reciente",
    about: {
      title: "Acerca de {name}",
      houseRules: "Reglas de la sala",
      guidelines: "Normas de la comunidad",
      getHelp: "Obtener ayuda",
      findPeopleTitle: "Encuentra a tu gente",
      findPeopleBody:
        "Mira quién pasa tiempo en {name} y de qué están hablando.",
      meetMembers: "Conoce a los miembros",
      goToFeed: "Ir al feed",
      anotherRoomTitle: "¿Buscas otra sala?",
      anotherRoomBody:
        "EPIC tiene unos pocos espacios, no cien foros vacíos. Explora el resto de la comunidad.",
      allSpaces: "Todos los espacios",
    },
    members: {
      title: "Miembros de {name}",
      body: "Las personas que llaman hogar a esta sala, además de las voces que mantienen viva la conversación.",
      joinedTitle: "Se unieron a este espacio",
      noJoined:
        "Nadie se ha unido aún. Sé la primera persona: usa el botón de unirse en la parte superior de este espacio.",
      contributorsTitle: "Principales colaboradores",
      noPosts:
        "Aún no hay publicaciones. La primera voz en esta sala podría ser la tuya.",
      you: "Tú",
      backToFeed: "Volver al feed de {name}",
    },
  },
  members: {
    title: "Miembros",
    subtitle:
      "Encuentra a tu gente. Todos los roles de los servicios funerarios son bienvenidos, desde la oficina hasta el crematorio y todo lo que hay entre medio.",
    searchLabel: "Buscar miembros",
    searchPlaceholder: "Buscar por nombre o usuario",
    search: "Buscar",
    emptyTitle: "No se encontraron miembros",
    emptyBody:
      "Prueba con otro nombre o invita a un colega a unirse a EPIC.",
    pagesLabel: "Páginas de miembros",
    previous: "Anteriores",
    more: "Más miembros",
  },
  gatherings: {
    title: "Encuentros",
    subtitle:
      "Reúnanse, en línea o en persona. Programa un próximo evento y aparecerá en la página de inicio.",
    formTitle: "Programar un encuentro",
    titleLabel: "Título del evento",
    titlePlaceholder: "Café virtual, encuentro de alegría del viernes…",
    whenLabel: "Fecha y hora",
    locationLabel: "Ubicación o enlace",
    locationPlaceholder: "En línea, o una ciudad y lugar",
    detailsLabel: "Detalles",
    detailsPlaceholder: "¿Qué deben saber los miembros antes de unirse?",
    optional: "(opcional)",
    submit: "Programar encuentro",
    submitting: "Programando…",
    upcomingTitle: "Próximos encuentros",
    pastTitle: "Encuentros pasados",
    emptyTitle: "No hay próximos eventos",
    emptyBody:
      "Programa el primer encuentro para que la comunidad sepa qué viene.",
    paused: "La programación está en pausa mientras se revisa tu membresía.",
    host: "Organizado por {name}",
    deleteConfirm: "¿Eliminar este encuentro? No se puede deshacer.",
    deleting: "Eliminando…",
    delete: "Eliminar",
    past: "Pasado",
  },
  memberProfile: {
    memberSince: "Miembro desde {time}",
    editProfile: "Editar perfil",
    recentPosts: "Publicaciones recientes",
    noPosts: "Aún no hay publicaciones. Saluda cuando quieras.",
  },
  notifications: {
    title: "Notificaciones",
    subtitle: "Respuestas, menciones y notas del equipo de moderación.",
    markAllRead: "Marcar todo como leído",
    emptyTitle: "Todo tranquilo por ahora",
    emptyBody: "Cuando alguien te responda, aparecerá aquí.",
    actorFallback: "Un moderador",
    nameFallback: "EPIC",
    reply: "respondió a tu publicación.",
    mention: "te mencionó.",
    moderation: "te envió una nota de moderación.",
    view: "Ver",
  },
  admin: {
    eyebrow: "Herramientas de moderación",
    title: "Salud de la comunidad",
    subtitle:
      "Revisa reportes con contexto, registra un motivo por cada acción y protege una comunidad acogedora.",
    metrics: {
      activeMembers: "Miembros activos",
      postsThisWeek: "Publicaciones esta semana",
      replies: "Respuestas",
      openReports: "Reportes abiertos",
    },
    queueTitle: "Cola de reportes",
    waiting: "{count} en espera",
    queueEmpty:
      "Nada en la cola. Gracias por cuidar la sala.",
    reportedBy: "Reportado por {name}",
    memberFallback: "un miembro",
    openPost: "Abrir publicación",
    openDiscussion: "Abrir conversación",
    statusLabel: "estado: {status}",
    unavailable: "El contenido ya no está disponible.",
    reasonPlaceholder:
      "Motivo de la acción (se registra en el registro de auditoría)",
    remove: "Eliminar contenido",
    restore: "Restaurar",
    restrict: "Restringir miembro",
    reinstate: "Reincorporar",
    warn: "Enviar advertencia",
    resolved: "Marcar como resuelto",
    dismiss: "Descartar",
    newestMembers: "Miembros más recientes",
    statuses: {
      pending: "pendiente",
      active: "activo",
      restricted: "restringido",
      deactivated: "desactivado",
    },
    roles: {
      member: "miembro",
      moderator: "moderador",
      admin: "administrador",
    },
    types: {
      post: "publicación",
      comment: "comentario",
      member: "miembro",
    },
    reportStatuses: {
      open: "abierto",
      reviewing: "en revisión",
      resolved: "resuelto",
      dismissed: "descartado",
    },
  },
  help: {
    metaTitle: "Ayuda",
    eyebrow: "Soporte",
    title: "Ayuda y contacto",
    subtitle:
      "Personas reales dirigen EPIC. Si algo se siente mal, inseguro o confuso, dínoslo.",
    faq: [
      {
        question: "¿EPIC es de verdad gratis?",
        answer:
          "Sí. La participación habitual es gratuita y no hay muro de pago. EPIC no tiene publicidad de proveedores, contenido patrocinado en el feed ni venta de información de miembros.",
      },
      {
        question: "¿Quién puede unirse?",
        answer:
          "Trabajadores actuales y jubilados de servicios funerarios y estudiantes de la profesión. Todos los roles son bienvenidos: directores funerarios, embalsamadores, organizadores de servicios, personal de traslados y cremación, equipos administrativos, propietarios, proveedores que sirven a la profesión y educadores. Los detalles finales de elegibilidad y verificación se confirman antes de la incorporación.",
      },
      {
        question: "¿Por qué necesito verificar mi correo?",
        answer:
          "La verificación por correo mantiene real a la comunidad y reduce el spam. Debes verificar tu correo antes de publicar. Si tu enlace de confirmación caducó, inicia sesión y solicita uno nuevo.",
      },
      {
        question: "¿Cómo reporto algo?",
        answer:
          "Usa el control Reportar en una publicación, respuesta o perfil de miembro. Elige un motivo y añade contexto si puedes. Los reportes van a la cola de moderación y se revisan teniendo en cuenta la conversación alrededor.",
      },
      {
        question: "¿Cómo bloqueo a alguien?",
        answer:
          "Usa Bloquear en una publicación, respuesta o perfil de miembro, o gestiona tu lista en Configuración. Bloquear oculta sus publicaciones y respuestas para ti y no se les notifica.",
      },
      {
        question: "¿Puedo eliminar mi cuenta o descargar mis datos?",
        answer:
          "Sí. Puedes eliminar tu cuenta desde Configuración. Para exportar tus datos o solicitar la desactivación, contacta al equipo a través de la dirección de abajo. Guardamos la menor cantidad posible de información personal sensible.",
      },
      {
        question: "¿Qué queda fuera por ahora?",
        answer:
          "Las aplicaciones móviles nativas, la mensajería directa, los eventos, las ofertas de empleo, los catálogos de proveedores y las respuestas automáticas de la comunidad se planifican solo si los miembros demuestran una necesidad real. La primera tarea es una comunidad segura y activa.",
      },
    ],
    contactTitle: "Contacta al equipo",
    contactBody:
      "Para inquietudes urgentes de seguridad, amenazas, acoso, doxxing o privacidad, envía un correo al equipo de moderación. Incluye un enlace al contenido y todo el contexto que puedas compartir con seguridad.",
    contactNote:
      "Reemplaza esta dirección con el contacto oficial de EPIC antes del lanzamiento público.",
    readBefore: "Lee las ",
    guidelines: "normas de la comunidad",
    readMiddle: " o vuelve ",
    home: "al inicio",
    readAfter: ".",
  },
  guidelines: {
    metaTitle: "Normas de la comunidad",
    eyebrow: "Acerca de EPIC",
    title: "Normas de la comunidad",
    intro:
      "EPIC es una casa club para quienes trabajan en servicios funerarios. Es gratuita, independiente, no comercial y apartidista. Estas normas protegen la confianza que hace que valga la pena estar aquí.",
    people: {
      title: "Primero las personas y las relaciones",
      items: [
        "Trata a cada miembro con respeto, sin importar su título o rol.",
        "Sin discursos de ventas, publicidad de proveedores, solicitudes ni visibilidad pagada.",
        "Sin campañas políticas, debates partidistas ni cabildeo. EPIC no es el lugar para eso.",
        "Discute con las ideas, no con las personas. El acoso, las amenazas y los ataques personales no son bienvenidos.",
      ],
    },
    families: {
      title: "Protege a las familias y la información confidencial",
      items: [
        "No compartas nombres, fotos, detalles de casos ni historias identificables sobre personas fallecidas o familias sin la autoridad y el consentimiento adecuados.",
        "No publiques información comercial confidencial ni nada que pueda identificar a una familia a la que sirves.",
        "Pregúntate: ¿la familia se reconocería aquí? Si es así, no lo publiques. Comparte la lección, no el caso.",
      ],
    },
    conversations: {
      title: "Conversaciones útiles",
      items: [
        "Haz preguntas reales. Comparte lo que de verdad ayudó.",
        "Sin spam, afirmaciones engañosas ni consejos peligrosos presentados como orientación profesional, legal, clínica o regulatoria.",
        "Si una conversación se vuelve urgente o insegura, repórtala. Los moderadores pueden actuar rápido.",
      ],
    },
    privacy: {
      title: "Privacidad y seguridad",
      items: [
        "El contenido de los miembros es privado para los miembros con sesión iniciada y no lo indexan los motores de búsqueda públicos.",
        "Tú eliges qué campos del perfil pueden ver los demás miembros. Los campos ocultos nunca se exponen.",
        "Reporta una publicación, respuesta o miembro usando el control Reportar. Bloquea a cualquiera con quien no quieras interactuar.",
      ],
      helpBefore:
        "Para amenazas, acoso, doxxing o inquietudes urgentes de privacidad, usa la ruta de contacto en la ",
      helpLink: "página de Ayuda",
      helpAfter: ".",
    },
    moderation: {
      title: "Cómo funciona la moderación",
      paragraphs: [
        "Los reportes van a una cola de moderación. Un moderador revisa el contenido en contexto y puede ocultarlo o eliminarlo, advertir o restringir una cuenta, o no tomar medidas. Las acciones se registran con un motivo. La moderación existe para proteger una comunidad acogedora y confidencial, no para vigilar la personalidad.",
        "Los niveles de acceso se aplican en el servidor: invitado, miembro pendiente, miembro activo, moderador y administrador. Nunca se trata a un miembro como menos importante por su puesto de trabajo.",
      ],
    },
    shortTitle: "La versión corta",
    shortBody:
      "Sé amable. Protege a las familias. Comparte lo que ayuda. Sin ventas, sin política, sin groserías. Todos pertenecen.",
    join: "Únete a EPIC",
    getHelp: "Obtener ayuda",
  },
  notFound: {
    eyebrow: "404",
    title: "Esta silla está vacía",
    body: "La página que buscabas puede haberse movido, eliminado o nunca haber existido. El porche sigue abierto.",
    goHome: "Ir al inicio",
    browseSpaces: "Explorar espacios",
  },
  actions: {
    signInRequired: "Inicia sesión para continuar.",
    profileNotReady: "Tu perfil de miembro aún no está listo.",
    membershipInactive:
      "Tu membresía no está activa. Contacta a un moderador.",
    genericError: "Algo salió mal. Inténtalo de nuevo.",
    chooseSpace: "Elige un espacio para tu publicación.",
    postTooShort: "Comparte un poco más antes de publicar.",
    postTooLong: "Las publicaciones están limitadas a 5,000 caracteres.",
    titleTooLong: "Los títulos están limitados a 120 caracteres.",
    postSaveFailed:
      "No pudimos guardar esa publicación. Inténtalo de nuevo.",
    postNotFound: "No se pudo encontrar esa publicación.",
    postDeleteFailed:
      "No pudimos eliminar esa publicación. Inténtalo de nuevo.",
    discussionNotFound: "No se pudo encontrar esa conversación.",
    replyEmpty: "Escribe una respuesta primero.",
    replyTooLong: "Las respuestas están limitadas a 2,000 caracteres.",
    replySaveFailed:
      "No pudimos guardar esa respuesta. Inténtalo de nuevo.",
    replyPosted: "Respuesta publicada.",
    reportTypeUnsupported: "Ese tipo de reporte no es compatible.",
    reportReasonRequired: "Elige un motivo para el reporte.",
    reportDetailsTooLong: "Mantén los detalles por debajo de 1,000 caracteres.",
    reportFailed: "No pudimos registrar ese reporte. Inténtalo de nuevo.",
    reportSuccess:
      "Gracias. Un moderador lo revisará. Para inquietudes urgentes de seguridad, usa la ruta de contacto en Ayuda.",
    displayNameRequired:
      "Añade el nombre que quieres que vean los miembros.",
    displayNameTooLong:
      "Mantén tu nombre visible por debajo de 60 caracteres.",
    bioTooLong: "Las biografías están limitadas a 500 caracteres.",
    profileSaveFailed:
      "No pudimos guardar tu perfil. Inténtalo de nuevo.",
    profileUpdated: "Perfil actualizado.",
    accountDeleteFailed:
      "No pudimos eliminar tu cuenta. Inténtalo de nuevo.",
    gatheringTitleRequired: "Agrega un título para el encuentro.",
    gatheringTitleTooLong:
      "Los títulos de encuentros tienen un máximo de 120 caracteres.",
    gatheringDateRequired: "Elige una fecha y hora para el encuentro.",
    gatheringDatePast: "Elige una fecha y hora futura.",
    gatheringDetailsTooLong:
      "Los detalles tienen un máximo de 2.000 caracteres.",
    gatheringLocationTooLong:
      "Las ubicaciones tienen un máximo de 120 caracteres.",
    gatheringNotFound: "No se encontró ese encuentro.",
    gatheringSaveFailed:
      "No pudimos programar ese encuentro. Inténtalo de nuevo.",
    gatheringDeleteFailed:
      "No pudimos eliminar ese encuentro. Inténtalo de nuevo.",
  },
  authErrors: {
    accountExists:
      "Ese correo ya tiene una cuenta de EPIC. Intenta iniciar sesión.",
    rateLimit:
      "Se enviaron demasiados correos recientemente. Espera un poco e inténtalo de nuevo.",
    unauthorizedAddress:
      "Esta dirección aún no puede recibir correos de EPIC. Si administras este sitio, añade la dirección a tu organización de Supabase o configura un SMTP personalizado.",
    signupDisabled: "Los nuevos registros están en pausa por ahora.",
  },
  time: {
    justNow: "ahora mismo",
    minutes: "hace {count} min",
    hours: "hace {count} h",
    days: "hace {count} d",
  },
};

export default es;
