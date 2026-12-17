import type { Dictionary } from "./en";

const ptBR: Dictionary = {
  meta: {
    title: "EPIC — A comunidade funerária onde todos têm seu lugar",
    description:
      "Uma comunidade online gratuita, acolhedora e independente para quem trabalha com serviços funerários. Sem cargos exigidos. Venha sentar com a gente.",
  },
  language: {
    label: "Alterar idioma",
    menuLabel: "Escolha um idioma",
  },
  images: {
    add: "Adicionar fotos",
    hint: "Até 4 fotos, 5 MB cada",
    remove: "Remover foto {index}",
    attachedAlt: "Foto anexada {index}",
    errors: {
      tooMany: "Você pode anexar até 4 fotos.",
      tooLarge: "Cada foto deve ter no máximo 5 MB.",
      type: "Escolha imagens JPG, PNG, WebP ou GIF.",
      uploadFailed: "Não conseguimos enviar essa foto. Tente novamente.",
    },
  },
  common: {
    posts: { one: "publicação", other: "publicações" },
    members: { one: "membro", other: "membros" },
    page: "Página {page}",
    newer: "Mais novas",
    older: "Mais antigas",
    signOut: "Sair",
  },
  roles: {
    "Funeral director": "Agente funerário",
    Embalmer: "Embalmador",
    Arranger: "Planejador funerário",
    "Funeral home staff": "Equipe da funerária",
    "Owner / manager": "Proprietário / gerente",
    "Cremation professional": "Profissional de cremação",
    "Pet aftercare": "Assistência funerária pet",
    "Student / apprentice": "Estudante / aprendiz",
    Educator: "Educador",
    "Vendor / partner": "Fornecedor / parceiro",
    Retired: "Aposentado",
    Other: "Outro",
  },
  header: {
    mainNav: "Navegação principal",
    nav: {
      community: "Comunidade",
      stories: "Histórias",
      gatherings: "Encontros",
      about: "Sobre o EPIC",
    },
    explore: "Explorar",
    signIn: "Entrar",
    comeSitWithUs: "Venha sentar com a gente",
  },
  nav: {
    mainLabel: "Comunidade",
    home: "Início",
    spaces: "Espaços",
    members: "Membros",
    gatherings: "Encontros",
    notifications: "Notificações",
    alerts: "Avisos",
    settings: "Configurações",
    me: "Meu perfil",
    moderation: "Moderação",
  },
  appShell: {
    youBelong: "Você pertence a este lugar.",
  },
  landing: {
    pill: "Gratuito. Independente. Para todos os profissionais funerários.",
    title: "Bem-vindo ao EPIC",
    subtitle: "A comunidade funerária onde todos têm seu lugar",
    body: "Sem mensalidades. Sem vendas. Sem cargos exigidos. Só pessoas que entendem o trabalho, a vida e umas às outras.",
    openCommunity: "Abrir a comunidade",
    comeSit: "Venha sentar com a gente",
    browseSpaces: "Explorar espaços",
    seeWhatsHappening: "Ver o que está acontecendo",
    badges: {
      private: "Privado para membros",
      roles: "Todas as funções são bem-vindas",
      noAds: "Sem anúncios, nunca",
    },
    community: {
      title: "Entre e fique à vontade",
      subtitle: "Algumas salas esperando por você lá dentro.",
      browseAll: "Ver todos os espaços",
      visit: "Visitar {name}",
      reactions: {
        hearts: "Corações",
        replies: "Respostas",
        claps: "Aplausos",
      },
      spaces: {
        "front-porch": {
          name: "A Varanda",
          description:
            "Apresente-se, compartilhe uma foto ou conte como está sendo sua semana.",
          excerpt:
            "Novo aqui! Feliz em encontrar um lugar onde as pessoas simplesmente entendem.",
        },
        "ive-been-there": {
          name: "Já passei por isso",
          description:
            "Peça conselhos a alguém que realmente entende do assunto.",
          excerpt:
            "Como estabelecer limites sem culpa? Está difícil dizer não ultimamente.",
        },
        "break-room": {
          name: "A Sala de Descanso",
          description:
            "Pets, playlists, hobbies, humor e a vida fora do serviço funerário.",
          excerpt:
            "Vinil de domingo + café = recomeço. O que está na sua playlist hoje?",
        },
      },
    },
    stories: {
      title: "Pessoas reais. Histórias reais. Apoio real.",
      body: "O EPIC foi criado para toda a profissão — agentes funerários, embalmadores, planejadores, equipes de remoção e cremação, estudantes e quem trabalha nos bastidores. Seu cargo não faz você mais importante aqui. Você pertence a este lugar.",
      join: "Participar da comunidade",
    },
    gatherings: {
      title: "Próximos eventos",
      empty: "Nenhum próximo evento",
      viewAll: "Ver todos os encontros",
      coffeeTitle: "Café virtual — quarta-feira, 19h",
      coffeeBody: "Pegue sua caneca e entre na conversa.",
      joyTitle: "Check-in de alegria de sexta-feira",
      joyBody:
        "Compartilhe uma conquista, um sorriso ou algo bom da sua semana.",
      guidelines: "Ler as diretrizes",
    },
    footer: {
      tagline:
        "A comunidade funerária onde todos têm seu lugar. Gratuita, independente e feita com cuidado para quem trabalha nessa área.",
      guidelines: "Diretrizes",
      help: "Ajuda",
      community: "Comunidade",
      signIn: "Entrar",
    },
  },
  auth: {
    login: {
      metaTitle: "Entrar",
      title: "Que bom ter você de volta",
      subtitle: "A luz da varanda está acesa. Entre.",
      linkError: "Não conseguimos concluir esse link de acesso. Tente novamente.",
      email: "E-mail",
      password: "Senha",
      forgot: "Esqueceu a senha?",
      submitting: "Entrando…",
      submit: "Entrar",
      newTo: "Novo no EPIC?",
      comeSit: "Venha sentar com a gente",
      errors: {
        notConfirmed:
          "Seu e-mail ainda não foi confirmado. Verifique o link na sua caixa de entrada ou envie um novo abaixo.",
        invalid: "O e-mail e a senha não coincidem. Tente novamente.",
        tooMany: "Muitas tentativas. Aguarde um pouco e tente de novo.",
        sendFailed:
          "Não conseguimos enviar o e-mail. Verifique sua conexão e tente novamente.",
        resendSent:
          "Link de confirmação enviado. Confira sua caixa de entrada e o lixo eletrônico.",
      },
      resend: {
        sending: "Enviando…",
        cooldown: "Reenviar em {seconds}s",
        label: "Reenviar e-mail de confirmação",
      },
    },
    join: {
      metaTitle: "Participe do EPIC",
      title: "Puxe uma cadeira.",
      body: "O EPIC é uma comunidade gratuita para todos que trabalham na área funerária e em torno dela. Nenhum cargo, empregador ou situação de carreira torna alguém mais importante que outra pessoa.",
      benefits: [
        "Participação gratuita, sem paywall para o uso normal.",
        "Sem anúncios de fornecedores, abordagens comerciais ou posts patrocinados.",
        "Não partidário, sem lobby e sério em relação à privacidade dos membros.",
      ],
      alreadyMember: "Já é membro?",
      signIn: "Entrar",
      form: {
        displayName: "Nome pelo qual você quer ser chamado",
        handle: "Nome de usuário",
        handleTitle: "3–30 letras, números ou sublinhados",
        role: "O que você faz?",
        optional: "(opcional)",
        preferNot: "Prefiro não dizer",
        region: "Região",
        regionPlaceholder: "Ohio, ou apenas “Meio-Oeste”",
        email: "E-mail",
        emailPlaceholder: "you@example.com",
        password: "Senha",
        passwordPlaceholder: "Pelo menos 8 caracteres",
        agreeBefore: "Concordo com as ",
        guidelines: "diretrizes da comunidade",
        agreeAfter:
          " e com a abordagem de privacidade. Entendo que o EPIC é gratuito, não comercial e não político.",
        submitting: "Abrindo a porta…",
        submit: "Participar do EPIC",
        errors: {
          displayName: "Conte o nome pelo qual gostaria de ser chamado.",
          handle:
            "Seu nome de usuário precisa ter pelo menos 3 letras ou números.",
          password: "Escolha uma senha com pelo menos 8 caracteres.",
          existing:
            "Esse e-mail já tem uma conta no EPIC. Tente entrar ou redefina sua senha se não lembrar dela.",
          network:
            "Não conseguimos acessar o serviço de cadastro. Verifique sua conexão e tente novamente.",
          resendFailed:
            "Não conseguimos enviar o e-mail. Verifique sua conexão e tente novamente.",
          resendSent:
            "Link de confirmação enviado novamente. Confira sua caixa de entrada e o lixo eletrônico.",
        },
        sent: {
          title: "Verifique seu e-mail",
          body: "Enviamos um link de confirmação para {email}. Abra-o para concluir sua entrada no EPIC e depois poderá se apresentar na Varanda.",
          hint: "Não encontrou? Verifique o lixo eletrônico ou aguarde um pouco e reenvie.",
          sending: "Enviando…",
          cooldown: "Reenviar em {seconds}s",
          resend: "Reenviar e-mail de confirmação",
          back: "Voltar para o acesso",
        },
      },
    },
    forgot: {
      metaTitle: "Redefinir senha",
      title: "Esqueceu sua senha?",
      subtitle:
        "Enviaremos um link seguro para você escolher uma nova senha.",
      email: "E-mail",
      sending: "Enviando…",
      submit: "Enviar link de redefinição",
      sentTitle: "Verifique seu e-mail",
      sentBody:
        "Se existir uma conta para {email}, um link de redefinição está a caminho.",
      againCooldown: "Enviar novamente em {seconds}s",
      again: "Enviar novamente",
      sendFailed:
        "Não conseguimos enviar o e-mail. Verifique sua conexão e tente novamente.",
    },
    reset: {
      metaTitle: "Escolha uma nova senha",
      title: "Escolha uma nova senha",
      subtitle: "Use algo que só você saiba.",
      newPassword: "Nova senha",
      confirm: "Confirmar senha",
      errors: {
        short: "Escolha uma senha com pelo menos 8 caracteres.",
        mismatch: "As senhas não coincidem.",
      },
      saving: "Salvando…",
      submit: "Salvar nova senha",
    },
  },
  welcome: {
    metaTitle: "Bem-vindo ao EPIC",
    notReadyTitle: "Seu perfil ainda está sendo preparado",
    notReadyBody:
      "Atualize a página em instantes. Se isso continuar, use o contato na página de Ajuda e um moderador resolverá.",
    step: "Etapa 1 de 1",
    title: "Bem-vindo, {name}",
    body: "Você está dentro. Conte um pouco sobre você para que as pessoas possam encontrá-lo e recebê-lo. Tudo aqui é opcional e você decide o que os outros membros veem.",
  },
  profile: {
    handle: "Nome de usuário",
    handleNote:
      "Os nomes de usuário são permanentes por enquanto. Contate um moderador se precisar alterá-lo.",
    displayName: "Nome pelo qual você quer ser chamado",
    role: "O que você faz?",
    preferNot: "Prefiro não dizer",
    region: "Região",
    regionPlaceholder: "Ohio, ou apenas “Meio-Oeste”",
    bio: "Um pouco sobre você",
    bioPlaceholder:
      "Há quantos anos trabalha na área, o que você valoriza ou o que gostaria de aprender.",
    showOnProfile: "Mostrar no meu perfil",
    showRole: "Minha função",
    showRegion: "Minha região",
    showBio: "Minha biografia",
    visibilityNote:
      "Seu nome e nome de usuário são sempre visíveis para membros conectados. Campos ocultos nunca são enviados a outros membros.",
    saving: "Salvando…",
    save: "Salvar perfil",
    onboardingAgreeBefore: "Ao entrar, você concorda com as ",
    onboardingAgreeLink: "diretrizes da comunidade",
    onboardingAgreeAfter:
      ". Seja gentil, proteja a confidencialidade e mantenha o EPIC livre de vendas e política.",
    onboardingSubmitting: "Abrindo a porta…",
    onboardingSubmit: "Entrar no EPIC",
  },
  settings: {
    title: "Configurações",
    subtitle:
      "Você controla o que os outros membros veem. Campos ocultos nunca são expostos a eles.",
    blockedTitle: "Membros bloqueados",
    blockedBody:
      "Bloquear oculta as publicações e respostas da pessoa para você. Ela não é notificada.",
    noBlocked: "Você ainda não bloqueou ninguém.",
    unblock: "Desbloquear",
    accountTitle: "Conta",
    signedInAs: "Conectado como",
    thisAccount: "esta conta",
    dataNoteBefore:
      "Para baixar seus dados, use o contato na ",
    helpPage: "página de Ajuda",
    dataNoteAfter: ". Guardamos o mínimo de informações pessoais sensíveis.",
    deleteTitle: "Excluir conta",
    deleteDesc:
      "Remove permanentemente seu perfil, publicações, respostas, reações e notificações. Isso não pode ser desfeito.",
  },
  deleteAccount: {
    confirm:
      "Excluir {email}? Isso removerá permanentemente sua conta, perfil, publicações, respostas, reações e notificações. Não pode ser desfeito.",
    deleting: "Excluindo conta…",
    submit: "Excluir minha conta",
  },
  deletePost: {
    confirm: "Excluir esta publicação? Isso não pode ser desfeito.",
    deleting: "Excluindo…",
    submit: "Excluir",
  },
  home: {
    greeting: "Que bom ver você, {name}",
    subtitle:
      "A luz da varanda está acesa. Veja do que a comunidade está falando.",
    allSpaces: "Todos os espaços",
    membershipPaused:
      "Sua filiação ainda não está ativa, então as publicações estão pausadas. Você ainda pode ler a comunidade.",
    emptyTitle: "A primeira cadeira é sua",
    emptyBody:
      "Nada foi publicado ainda. Diga olá na Varanda.",
    feedPagesLabel: "Páginas do feed",
  },
  posts: {
    formerMember: "Ex-membro",
    memberFallback: "Membro do EPIC",
    backToHome: "Voltar ao início",
    block: "Bloquear",
    blockNamed: "Bloquear {name}",
    replies: {
      empty: "Nenhuma resposta ainda",
      one: "{count} resposta",
      other: "{count} respostas",
    },
    replyPaused:
      "As respostas estão pausadas enquanto sua situação de membro é analisada.",
    commentLabel: "Adicionar uma resposta",
    commentPlaceholder: "Seja acolhedor, útil e você mesmo.",
    commentNote: "Sem detalhes de casos ou informações que identifiquem alguém.",
    commentSubmit: "Responder",
    commentSending: "Enviando…",
  },
  composer: {
    title: "Título",
    optional: "(opcional)",
    titlePlaceholder: "Dê um título curto",
    prompt: "No que você está pensando em {space}?",
    bodyPlaceholder:
      "Compartilhe uma pergunta, uma história ou uma pequena conquista. Tem gente de verdade escutando.",
    note: "Não compartilhe nomes, fotos ou detalhes que identifiquem famílias ou as pessoas que você atende.",
    submit: "Compartilhar com o EPIC",
    posting: "Publicando…",
  },
  reactions: {
    heart: "Coração",
    torch: "Tocha",
    clap: "Aplausos",
  },
  report: {
    trigger: "Denunciar",
    whatsWrong: "O que está errado?",
    chooseReason: "Escolha um motivo",
    detailsPlaceholder: "Algo que um moderador precise saber (opcional)",
    submit: "Enviar denúncia",
    sending: "Enviando…",
    reasons: {
      "Harassment or personal attack": "Assédio ou ataque pessoal",
      "Identifies a family or deceased person": "Identifica uma família ou pessoa falecida",
      "Confidential business information": "Informação comercial confidencial",
      "Spam or solicitation": "Spam ou abordagem comercial",
      "Political or partisan content": "Conteúdo político ou partidário",
      "Misleading or unsafe advice": "Conselho enganoso ou inseguro",
      "Something else": "Outro motivo",
    },
  },
  spaces: {
    names: {
      "front-porch": "A Varanda",
      campfire: "A Fogueira",
      "break-room": "A Sala de Descanso",
      "ask-epic": "Pergunte ao EPIC",
      "ive-been-there": "Já passei por isso",
    },
    descriptions: {
      "front-porch":
        "Apresente-se, compartilhe uma foto ou conte como está sendo sua semana. Todo mundo começa aqui.",
      campfire:
        "Histórias, memórias e experiências profissionais compartilhadas com sensibilidade. O que te deixou orgulhoso, o que mudou você.",
      "break-room":
        "Conversa leve, humor, pets, playlists e incentivo do dia a dia. A vida fora do serviço funerário também cabe aqui.",
      "ask-epic":
        "Perguntas práticas e conselhos de colegas. Experiência real de quem entende o trabalho.",
      "ive-been-there":
        "Experiências de apoio e lições aprendidas em momentos profissionais difíceis. Peça ajuda a alguém que realmente entende.",
    },
    guides: {
      default: {
        tagline: "Uma sala para a conversa que combina com o momento.",
        about:
          "Vá com calma, leia o ambiente e acrescente algo que deixe o dia de outra pessoa um pouco mais leve.",
        rules: [
          "Comece pela gentileza. Presuma boa intenção.",
          "Proteja famílias e as pessoas que atendemos — sem nomes ou detalhes identificáveis.",
          "Sem vendas, recrutamento ou autopromoção.",
          "Mantenha política e debates partidários fora desta sala.",
        ],
      },
      "front-porch": {
        tagline: "Puxe uma cadeira e diga olá.",
        about:
          "É aqui que a comunidade começa. Apresente-se, conte como está sua semana ou publique uma pequena conquista. Todas as funções do serviço funerário são bem-vindas — recepção, sala de embalsamamento, crematório e tudo entre eles.",
        rules: [
          "Apresente-se e faça o próximo rosto novo se sentir em casa.",
          "Compartilhe o quanto se sentir confortável.",
          "Fotos são bem-vindas desde que não identifiquem uma família ou pessoa falecida.",
          "Sem vendas, recrutamento ou autopromoção.",
        ],
      },
      campfire: {
        tagline: "Histórias que vale a pena passar adiante.",
        about:
          "Alguns momentos desse trabalho ficam com a gente. Esta sala é para histórias, memórias e lições duramente conquistadas que moldaram sua forma de trabalhar — compartilhadas com cuidado pelas pessoas envolvidas.",
        rules: [
          "Conte a história sem detalhes que identifiquem famílias ou pessoas falecidas.",
          "Honre os mortos e os vivos na mesma medida.",
          "Peça permissão antes de compartilhar a história de outra pessoa.",
          "Conteúdo sensível deve vir com um aviso claro.",
        ],
      },
      "break-room": {
        tagline: "A vida fora do serviço também importa.",
        about:
          "Pets, playlists, hobbies, trocadilhos ruins e as pequenas coisas que ajudam a recarregar depois de um dia longo. Nem toda conversa precisa ser sobre o trabalho.",
        rules: [
          "Mantenha o tom leve e acolhedor.",
          "Sem política ou debates partidários.",
          "Memes e fotos são bem-vindos — com gentileza.",
          "Sem vendas ou recrutamento.",
        ],
      },
      "ask-epic": {
        tagline: "Experiência real de quem entende.",
        about:
          "Perguntas práticas, respostas honestas e conselhos de profissionais que já passaram por isso. Nenhuma pergunta é pequena demais, e ninguém espera que você saiba tudo no primeiro dia.",
        rules: [
          "Faça a pergunta que realmente está te incomodando.",
          "Compartilhe o que funcionou — e o que não funcionou.",
          "Não apresente conselhos médicos, jurídicos ou financeiros como fato.",
          "Respeite que cada empresa e região faz as coisas de um jeito.",
        ],
      },
      "ive-been-there": {
        tagline: "Você não precisa carregar isso sozinho.",
        about:
          "Dias difíceis, momentos pesados e as lições que vieram depois. Esta é uma sala de apoio para pedir ajuda a alguém que realmente entende — e para retribuir quando puder.",
        rules: [
          "Responda com empatia antes de dar conselhos.",
          "Proteja a confidencialidade — sem nomes ou detalhes identificáveis.",
          "Não julgue como alguém está lidando com a situação.",
          "Se alguém estiver em crise, incentive apoio profissional e indique a página de Ajuda.",
        ],
      },
    },
  },
  spacesList: {
    title: "Espaços",
    subtitle:
      "Algumas salas, não cem fóruns vazios. Escolha a que combina com o momento e puxe uma cadeira.",
    yourSpaces: "Seus espaços",
    allSpaces: "Todos os espaços",
    joined: "Participando",
    visit: "Visitar",
    last: "última atualização {time}",
  },
  space: {
    allSpacesBack: "Todos os espaços",
    readFeed: "Ler o feed",
    join: "Participar do espaço",
    joined: "Participando",
    joinTitle: "Participar deste espaço",
    leaveTitle: "Sair deste espaço",
    tabsLabel: "Seções do espaço",
    tabFeed: "Feed",
    tabAbout: "Sobre",
    tabMembers: "Membros",
    postingPaused:
      "As publicações estão pausadas enquanto sua situação de membro é analisada.",
    conversation: "Conversa",
    new: "Novos",
    top: "Em alta",
    emptyTitle: "Comece a conversa",
    emptyBody:
      "Esta sala está tranquila. Você pode ser o primeiro a dizer algo que reúna todo mundo.",
    feedPagesLabel: "Páginas do feed do espaço",
    topNote: "Publicações em alta pela atividade recente",
    about: {
      title: "Sobre {name}",
      houseRules: "Regras da sala",
      guidelines: "Diretrizes da comunidade",
      getHelp: "Obter ajuda",
      findPeopleTitle: "Encontre sua turma",
      findPeopleBody:
        "Veja quem está passando tempo em {name} e sobre o que estão falando.",
      meetMembers: "Conhecer os membros",
      goToFeed: "Ir para o feed",
      anotherRoomTitle: "Procurando outra sala?",
      anotherRoomBody:
        "O EPIC tem alguns espaços, não cem fóruns vazios. Explore o resto da comunidade.",
      allSpaces: "Todos os espaços",
    },
    members: {
      title: "Membros de {name}",
      body: "As pessoas que chamam esta sala de casa, além das vozes que mantêm a conversa acontecendo.",
      joinedTitle: "Entraram neste espaço",
      noJoined:
        "Ninguém entrou ainda. Seja o primeiro — use o botão de participar no topo deste espaço.",
      contributorsTitle: "Principais colaboradores",
      noPosts:
        "Nenhuma publicação ainda. A primeira voz desta sala pode ser a sua.",
      you: "Você",
      backToFeed: "Voltar ao feed de {name}",
    },
  },
  members: {
    title: "Membros",
    subtitle:
      "Encontre sua turma. Todas as funções do serviço funerário são bem-vindas aqui, da recepção ao crematório e tudo entre eles.",
    searchLabel: "Buscar membros",
    searchPlaceholder: "Buscar por nome ou nome de usuário",
    search: "Buscar",
    emptyTitle: "Nenhum membro encontrado",
    emptyBody:
      "Tente outro nome ou convide um colega para o EPIC.",
    pagesLabel: "Páginas de membros",
    previous: "Anterior",
    more: "Mais membros",
  },
  gatherings: {
    title: "Encontros",
    subtitle:
      "Reúna-se, on-line ou pessoalmente. Agende um próximo evento para compartilhá-lo com o público.",
    formTitle: "Agendar um encontro",
    titleLabel: "Título do evento",
    titlePlaceholder: "Café virtual, check-in de alegria de sexta-feira…",
    whenLabel: "Data e hora",
    locationLabel: "Local ou link",
    locationPlaceholder: "On-line, ou uma cidade e local",
    detailsLabel: "Detalhes",
    detailsPlaceholder: "O que os membros devem saber antes de participar?",
    optional: "(opcional)",
    submit: "Agendar encontro",
    submitting: "Agendando…",
    upcomingTitle: "Próximos encontros",
    pastTitle: "Encontros anteriores",
    emptyTitle: "Nenhum próximo evento",
    emptyBody:
      "Agende o primeiro encontro para a comunidade saber o que vem a seguir.",
    paused:
      "O agendamento está pausado enquanto sua associação é revisada.",
    host: "Organizado por {name}",
    deleteConfirm: "Excluir este encontro? Isso não pode ser desfeito.",
    deleting: "Excluindo…",
    delete: "Excluir",
    past: "Passado",
  },
  memberProfile: {
    memberSince: "Membro desde {time}",
    editProfile: "Editar perfil",
    recentPosts: "Publicações recentes",
    noPosts: "Nenhuma publicação ainda. Diga olá quando quiser.",
  },
  notifications: {
    title: "Notificações",
    subtitle: "Respostas, menções e recados da equipe de moderação.",
    markAllRead: "Marcar todas como lidas",
    emptyTitle: "Tudo tranquilo por enquanto",
    emptyBody: "Quando alguém responder a você, aparecerá aqui.",
    actorFallback: "Um moderador",
    nameFallback: "EPIC",
    reply: "respondeu à sua publicação.",
    mention: "mencionou você.",
    moderation: "enviou um recado de moderação.",
    view: "Ver",
  },
  admin: {
    eyebrow: "Ferramentas de moderação",
    title: "Saúde da comunidade",
    subtitle:
      "Revise denúncias com contexto, registre um motivo para cada ação e proteja uma comunidade acolhedora.",
    metrics: {
      activeMembers: "Membros ativos",
      postsThisWeek: "Publicações nesta semana",
      replies: "Respostas",
      openReports: "Denúncias abertas",
    },
    queueTitle: "Fila de denúncias",
    waiting: "{count} aguardando",
    queueEmpty:
      "Nada na fila. Obrigado por ficar de olho na sala.",
    reportedBy: "Denunciado por {name}",
    memberFallback: "um membro",
    openPost: "Abrir publicação",
    openDiscussion: "Abrir discussão",
    statusLabel: "status: {status}",
    unavailable: "O conteúdo não está mais disponível.",
    reasonPlaceholder:
      "Motivo da ação (registrado no log de auditoria)",
    remove: "Remover conteúdo",
    restore: "Restaurar",
    restrict: "Restringir membro",
    reinstate: "Reativar",
    warn: "Enviar advertência",
    resolved: "Marcar como resolvida",
    dismiss: "Descartar",
    newestMembers: "Membros mais recentes",
    statuses: {
      pending: "pendente",
      active: "ativo",
      restricted: "restringido",
      deactivated: "desativado",
    },
    roles: {
      member: "membro",
      moderator: "moderador",
      admin: "administrador",
    },
    types: {
      post: "publicação",
      comment: "comentário",
      member: "membro",
    },
    reportStatuses: {
      open: "aberta",
      reviewing: "em análise",
      resolved: "resolvida",
      dismissed: "descartada",
    },
  },
  help: {
    metaTitle: "Ajuda",
    eyebrow: "Suporte",
    title: "Ajuda e contato",
    subtitle:
      "Pessoas reais administram o EPIC. Se algo parecer errado, inseguro ou confuso, conte para a gente.",
    faq: [
      {
        question: "O EPIC é realmente gratuito?",
        answer:
          "Sim. A participação comum é gratuita e não há paywall. O EPIC não tem anúncios de fornecedores, publicações patrocinadas nem venda de informações de membros.",
      },
      {
        question: "Quem pode participar?",
        answer:
          "Profissionais da área funerária, ativos ou aposentados, e estudantes da profissão. Todas as funções são bem-vindas: agentes funerários, embalmadores, planejadores, equipes de remoção e cremação, administrativo, proprietários, fornecedores do setor e educadores. Os detalhes finais de elegibilidade e verificação são confirmados antes da entrada.",
      },
      {
        question: "Por que preciso verificar meu e-mail?",
        answer:
          "A verificação de e-mail mantém a comunidade real e reduz spam. Você precisa verificar seu e-mail antes de publicar. Se o link de confirmação expirar, entre e solicite um novo.",
      },
      {
        question: "Como denuncio algo?",
        answer:
          "Use o botão Denunciar em uma publicação, resposta ou perfil de membro. Escolha um motivo e acrescente contexto, se puder. As denúncias vão para a fila de moderação e são analisadas considerando a conversa ao redor.",
      },
      {
        question: "Como bloqueio alguém?",
        answer:
          "Use Bloquear em uma publicação, resposta ou perfil de membro, ou gerencie sua lista em Configurações. O bloqueio oculta as publicações e respostas dessa pessoa para você, e ela não é notificada.",
      },
      {
        question: "Posso excluir minha conta ou baixar meus dados?",
        answer:
          "Sim. Entre em contato com a equipe pelo endereço abaixo e ajudaremos com exportação de dados, desativação ou exclusão da conta. Guardamos o mínimo possível de informações pessoais sensíveis.",
      },
      {
        question: "O que está fora do escopo por enquanto?",
        answer:
          "Aplicativos nativos, mensagens diretas, eventos, vagas de emprego, catálogos de fornecedores e respostas automáticas da comunidade estão planejados apenas se os membros demonstrarem necessidade real. A primeira missão é uma comunidade segura e ativa.",
      },
    ],
    contactTitle: "Contate a equipe",
    contactBody:
      "Para preocupações urgentes de segurança, ameaças, assédio, exposição de dados pessoais ou questões de privacidade, envie um e-mail para a equipe de moderação. Inclua um link para o conteúdo e o máximo de contexto que puder compartilhar com segurança.",
    contactNote:
      "Substitua este endereço pelo contato oficial do EPIC antes do lançamento público.",
    readBefore: "Leia as ",
    guidelines: "diretrizes da comunidade",
    readMiddle: " ou volte para o ",
    home: "início",
    readAfter: ".",
  },
  guidelines: {
    metaTitle: "Diretrizes da comunidade",
    eyebrow: "Sobre o EPIC",
    title: "Diretrizes da comunidade",
    intro:
      "O EPIC é uma casa de clube para quem trabalha com serviços funerários. É gratuito, independente, não comercial e não político. Estas diretrizes protegem a confiança que faz valer a pena estar aqui.",
    people: {
      title: "Pessoas e relações em primeiro lugar",
      items: [
        "Trate todos os membros com respeito, independentemente de cargo ou função.",
        "Sem vendas, anúncios de fornecedores, abordagens comerciais ou visibilidade paga.",
        "Sem campanhas políticas, debates partidários ou lobby. O EPIC não é lugar para isso.",
        "Discorde de ideias, não de pessoas. Assédio, ameaças e ataques pessoais não são bem-vindos.",
      ],
    },
    families: {
      title: "Proteja famílias e informações confidenciais",
      items: [
        "Não compartilhe nomes, fotos, detalhes de casos ou histórias identificáveis sobre pessoas falecidas ou famílias sem autorização e consentimento adequados.",
        "Não publique informações comerciais confidenciais nem qualquer coisa que possa identificar uma família que você atende.",
        "Pergunte: a família se reconheceria aqui? Se sim, não publique. Compartilhe o aprendizado, não o caso.",
      ],
    },
    conversations: {
      title: "Conversas úteis",
      items: [
        "Faça perguntas reais. Compartilhe o que realmente ajudou.",
        "Sem spam, afirmações enganosas ou conselhos inseguros apresentados como orientação profissional, jurídica, clínica ou regulatória.",
        "Se uma conversa ficar urgente ou insegura, denuncie. Os moderadores podem agir rapidamente.",
      ],
    },
    privacy: {
      title: "Privacidade e segurança",
      items: [
        "O conteúdo dos membros é privado para membros conectados e não é indexado por mecanismos de busca públicos.",
        "Você escolhe quais campos do perfil outros membros podem ver. Campos ocultos nunca são expostos.",
        "Denuncie uma publicação, resposta ou membro usando o botão Denunciar. Bloqueie quem você não quiser.",
      ],
      helpBefore:
        "Para ameaças, assédio, exposição de dados pessoais ou preocupações urgentes de privacidade, use o contato na ",
      helpLink: "página de Ajuda",
      helpAfter: ".",
    },
    moderation: {
      title: "Como funciona a moderação",
      paragraphs: [
        "As denúncias vão para uma fila de moderação. Um moderador revisa o conteúdo em contexto e pode ocultá-lo ou removê-lo, advertir ou restringir uma conta, ou não tomar nenhuma ação. As ações são registradas com um motivo. A moderação existe para proteger uma comunidade acolhedora e sigilosa, não para policiar personalidade.",
        "Os níveis de acesso são aplicados no servidor: visitante, membro pendente, membro ativo, moderador e administrador. Um membro nunca é tratado como menos importante por causa de um cargo.",
      ],
    },
    shortTitle: "A versão curta",
    shortBody:
      "Seja gentil. Proteja as famílias. Compartilhe o que ajuda. Sem vendas, sem política, sem grosseria. Todos têm seu lugar.",
    join: "Participe do EPIC",
    getHelp: "Obter ajuda",
  },
  notFound: {
    eyebrow: "404",
    title: "Esta cadeira está vazia",
    body: "A página que você procurava pode ter mudado de lugar, sido removida ou nunca existido. A varanda continua aberta.",
    goHome: "Ir para o início",
    browseSpaces: "Explorar espaços",
  },
  actions: {
    signInRequired: "Faça login para continuar.",
    profileNotReady: "Seu perfil de membro ainda não está pronto.",
    membershipInactive:
      "Sua filiação não está ativa. Contate um moderador.",
    genericError: "Algo deu errado. Tente novamente.",
    chooseSpace: "Escolha um espaço para sua publicação.",
    postTooShort: "Compartilhe um pouco mais antes de publicar.",
    postTooLong: "As publicações têm limite de 5.000 caracteres.",
    titleTooLong: "Os títulos têm limite de 120 caracteres.",
    postSaveFailed:
      "Não conseguimos salvar essa publicação. Tente novamente.",
    postNotFound: "Não foi possível encontrar essa publicação.",
    postDeleteFailed:
      "Não conseguimos excluir essa publicação. Tente novamente.",
    discussionNotFound: "Não foi possível encontrar essa discussão.",
    replyEmpty: "Escreva uma resposta primeiro.",
    replyTooLong: "As respostas têm limite de 2.000 caracteres.",
    replySaveFailed:
      "Não conseguimos salvar essa resposta. Tente novamente.",
    replyPosted: "Resposta publicada.",
    reportTypeUnsupported: "Esse tipo de denúncia não é suportado.",
    reportReasonRequired: "Escolha um motivo para a denúncia.",
    reportDetailsTooLong: "Mantenha os detalhes abaixo de 1.000 caracteres.",
    reportFailed:
      "Não conseguimos registrar essa denúncia. Tente novamente.",
    reportSuccess:
      "Obrigado. Um moderador vai revisar. Para preocupações urgentes de segurança, use o contato na página de Ajuda.",
    displayNameRequired:
      "Adicione o nome que você quer que os membros vejam.",
    displayNameTooLong:
      "Mantenha seu nome de exibição com menos de 60 caracteres.",
    bioTooLong: "As biografias têm limite de 500 caracteres.",
    profileSaveFailed:
      "Não conseguimos salvar seu perfil. Tente novamente.",
    profileUpdated: "Perfil atualizado.",
    accountDeleteFailed:
      "Não conseguimos excluir sua conta. Tente novamente.",
    gatheringTitleRequired: "Adicione um título para o encontro.",
    gatheringTitleTooLong:
      "Os títulos dos encontros são limitados a 120 caracteres.",
    gatheringDateRequired: "Escolha uma data e hora para o encontro.",
    gatheringDatePast: "Escolha uma data e hora futuras.",
    gatheringDetailsTooLong: "Os detalhes são limitados a 2.000 caracteres.",
    gatheringLocationTooLong: "Os locais são limitados a 120 caracteres.",
    gatheringNotFound: "Esse encontro não foi encontrado.",
    gatheringSaveFailed:
      "Não conseguimos agendar esse encontro. Tente novamente.",
    gatheringDeleteFailed:
      "Não conseguimos excluir esse encontro. Tente novamente.",
  },
  authErrors: {
    accountExists:
      "Esse e-mail já tem uma conta no EPIC. Tente fazer login.",
    rateLimit:
      "Muitos e-mails enviados recentemente. Aguarde um pouco e tente novamente.",
    unauthorizedAddress:
      "Este endereço ainda não pode receber e-mails do EPIC. Se você administra este site, adicione o endereço à sua organização Supabase ou configure SMTP personalizado.",
    signupDisabled: "Os novos cadastros estão pausados no momento.",
  },
  time: {
    justNow: "agora mesmo",
    minutes: "há {count} min",
    hours: "há {count} h",
    days: "há {count} d",
  },
};

export default ptBR;
