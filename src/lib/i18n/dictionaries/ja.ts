import type { Dictionary } from "./en";

const ja: Dictionary = {
  meta: {
    title: "EPIC — 誰もが居場所を持てる葬送のコミュニティ",
    description:
      "葬送の仕事に携わる人のための、無料で温かく、独立したオンラインコミュニティです。肩書きは不要。ここに座ってください。",
  },
  language: {
    label: "言語を変更",
    menuLabel: "言語を選択",
  },
  images: {
    add: "写真を追加",
    hint: "最大4枚、各5 MBまで",
    remove: "写真{index}を削除",
    attachedAlt: "添付写真{index}",
    errors: {
      tooMany: "写真は最大4枚まで添付できます。",
      tooLarge: "各写真は5 MB以下にしてください。",
      type: "JPG、PNG、WebP、GIF画像を選んでください。",
      uploadFailed: "写真をアップロードできませんでした。もう一度お試しください。",
    },
  },
  common: {
    posts: { one: "件の投稿", other: "件の投稿" },
    members: { one: "人のメンバー", other: "人のメンバー" },
    page: "{page} ページ",
    newer: "新しい順",
    older: "古い順",
    signOut: "ログアウト",
  },
  roles: {
    "Funeral director": "葬祭ディレクター",
    Embalmer: "エンバーマー",
    Arranger: "葬儀プランナー",
    "Funeral home staff": "葬儀社スタッフ",
    "Owner / manager": "経営者・管理者",
    "Cremation professional": "火葬の専門職",
    "Pet aftercare": "ペットのアフターケア",
    "Student / apprentice": "学生・見習い",
    Educator: "教育者",
    "Vendor / partner": "取引先・パートナー",
    Retired: "退職者",
    Other: "その他",
  },
  header: {
    mainNav: "メインナビゲーション",
    nav: {
      community: "コミュニティ",
      stories: "ストーリー",
      gatherings: "集まり",
      about: "EPICについて",
    },
    explore: "探索する",
    signIn: "ログイン",
    comeSitWithUs: "ここに座る",
  },
  nav: {
    mainLabel: "コミュニティ",
    home: "ホーム",
    spaces: "スペース",
    members: "メンバー",
    gatherings: "集まり",
    notifications: "通知",
    alerts: "お知らせ",
    settings: "設定",
    me: "マイページ",
    moderation: "モデレーション",
  },
  appShell: {
    youBelong: "あなたの居場所はここにあります。",
  },
  landing: {
    pill: "無料。独立。葬送に携わるすべての人へ。",
    title: "EPICへようこそ",
    subtitle: "誰もが居場所を持てる葬送のコミュニティ",
    body: "会費なし。営業なし。肩書きも不要。仕事も人生も、互いのことも理解する人たちが集まっています。",
    openCommunity: "コミュニティを開く",
    comeSit: "ここに座る",
    browseSpaces: "スペースを見る",
    seeWhatsHappening: "いま何が起きているか見る",
    badges: {
      private: "メンバー限定",
      roles: "どの職種も歓迎",
      noAds: "広告は一切なし",
    },
    community: {
      title: "中へどうぞ",
      subtitle: "中であなたを待つ部屋のいくつか。",
      browseAll: "すべてのスペースを見る",
      visit: "{name}を訪れる",
      reactions: {
        hearts: "ハート",
        replies: "返信",
        claps: "拍手",
      },
      spaces: {
        "front-porch": {
          name: "フロントポーチ",
          description:
            "自己紹介をしたり、写真を共有したり、一週間の様子を聞かせてください。",
          excerpt:
            "初めまして！わかってくれる人がいる場所を見つけて嬉しいです。",
        },
        "ive-been-there": {
          name: "私も経験しました",
          description: "本当にわかってくれる人にアドバイスを求めましょう。",
          excerpt:
            "罪悪感なく境界線を引くにはどうしていますか？最近「ノー」と言うのが難しいです。",
        },
        "break-room": {
          name: "休憩室",
          description:
            "ペット、プレイリスト、趣味、ユーモア、葬送の仕事の外にある暮らし。",
          excerpt:
            "日曜のレコード＋コーヒー＝リセット。今日のプレイリストには何が入っていますか？",
        },
      },
    },
    stories: {
      title: "本物の人。本物の物語。本物の支え。",
      body: "EPICは葬祭ディレクター、エンバーマー、葬儀プランナー、火葬・搬送スタッフ、学生、そして裏方で働く人たちまで、職業全体のために作られています。肩書きであなたの価値が変わることはありません。あなたはここにいていいのです。",
      join: "コミュニティに参加する",
    },
    gatherings: {
      title: "今後のイベント",
      empty: "今後のイベントはありません",
      viewAll: "すべての集まりを見る",
      coffeeTitle: "バーチャルコーヒー — 水曜 19時",
      coffeeBody: "マグカップを持って会話に加わりましょう。",
      joyTitle: "金曜の喜びチェックイン",
      joyBody:
        "今週の成果や笑顔、よかったことを共有してください。",
      guidelines: "ガイドラインを読む",
    },
    footer: {
      tagline:
        "誰もが居場所を持てる葬送のコミュニティ。無料で独立し、この仕事をする人たちへの思いやりとともに作られています。",
      guidelines: "ガイドライン",
      help: "ヘルプ",
      community: "コミュニティ",
      signIn: "ログイン",
    },
  },
  auth: {
    login: {
      metaTitle: "ログイン",
      title: "おかえりなさい",
      subtitle: "ポーチの明かりはついています。中へどうぞ。",
      linkError:
        "このログインリンクを完了できませんでした。もう一度お試しください。",
      email: "メールアドレス",
      password: "パスワード",
      forgot: "お忘れですか？",
      submitting: "ログイン中…",
      submit: "ログイン",
      newTo: "EPICは初めてですか？",
      comeSit: "ここに座る",
      errors: {
        notConfirmed:
          "メールアドレスがまだ確認されていません。受信箱でリンクを確認するか、下から再送してください。",
        invalid:
          "メールアドレスとパスワードが一致しませんでした。もう一度お試しください。",
        tooMany:
          "試行回数が多すぎます。少し待ってからもう一度お試しください。",
        sendFailed:
          "メールを送信できませんでした。接続を確認してもう一度お試しください。",
        resendSent:
          "確認リンクを送信しました。受信箱と迷惑メールフォルダーを確認してください。",
      },
      resend: {
        sending: "送信中…",
        cooldown: "{seconds}秒後に再送",
        label: "確認メールを再送",
      },
    },
    join: {
      metaTitle: "EPICに参加",
      title: "椅子を引いてお座りください。",
      body: "EPICは、葬送の仕事に携わるすべての人のための無料コミュニティです。肩書きや勤務先、キャリアの状態で誰かが誰より大切になることはありません。",
      benefits: [
        "参加は無料。通常の利用にペイウォールはありません。",
        "取引先の広告、勧誘、フィード内のスポンサー枠はありません。",
        "政治的に中立でロビー活動もせず、メンバーのプライバシーを大切にします。",
      ],
      alreadyMember: "すでにメンバーですか？",
      signIn: "ログイン",
      form: {
        displayName: "呼んでほしい名前",
        handle: "ハンドル名",
        handleTitle: "3〜30文字の英字、数字、アンダースコア",
        role: "お仕事は何ですか？",
        optional: "（任意）",
        preferNot: "答えたくない",
        region: "地域",
        regionPlaceholder: "オハイオ州、または「中西部」など",
        email: "メールアドレス",
        emailPlaceholder: "you@example.com",
        password: "パスワード",
        passwordPlaceholder: "8文字以上",
        agreeBefore: "私は",
        guidelines: "コミュニティガイドライン",
        agreeAfter:
          "とプライバシーの方針に同意します。EPICが無料で非営利、政治的に中立であることを理解しています。",
        submitting: "ドアを開けています…",
        submit: "EPICに参加",
        errors: {
          displayName: "呼んでほしい名前を教えてください。",
          handle: "ハンドル名には3文字以上の英字または数字が必要です。",
          password: "8文字以上のパスワードを設定してください。",
          existing:
            "このメールアドレスのEPICアカウントはすでに存在します。ログインするか、パスワードをお忘れの場合は再設定してください。",
          network:
            "登録サービスに接続できませんでした。接続を確認してもう一度お試しください。",
          resendFailed:
            "メールを送信できませんでした。接続を確認してもう一度お試しください。",
          resendSent:
            "確認リンクを再送しました。受信箱と迷惑メールフォルダーを確認してください。",
        },
        sent: {
          title: "メールを確認してください",
          body: "{email} に確認リンクを送信しました。開いてEPICへの参加を完了すると、フロントポーチで自己紹介できるようになります。",
          hint: "見つかりませんか？迷惑メールフォルダーを確認するか、少し待ってから再送してください。",
          sending: "送信中…",
          cooldown: "{seconds}秒後に再送",
          resend: "確認メールを再送",
          back: "ログインに戻る",
        },
      },
    },
    forgot: {
      metaTitle: "パスワードを再設定",
      title: "パスワードをお忘れですか？",
      subtitle:
        "新しいパスワードを選ぶための安全なリンクをメールでお送りします。",
      email: "メールアドレス",
      sending: "送信中…",
      submit: "再設定リンクを送信",
      sentTitle: "メールを確認してください",
      sentBody:
        "{email} のアカウントが存在する場合、再設定リンクが送信されます。",
      againCooldown: "{seconds}秒後に再送",
      again: "再送する",
      sendFailed:
        "メールを送信できませんでした。接続を確認してもう一度お試しください。",
    },
    reset: {
      metaTitle: "新しいパスワードを設定",
      title: "新しいパスワードを設定",
      subtitle: "自分だけが知っているものにしましょう。",
      newPassword: "新しいパスワード",
      confirm: "パスワードの確認",
      errors: {
        short: "8文字以上のパスワードを設定してください。",
        mismatch: "パスワードが一致しません。",
      },
      saving: "保存中…",
      submit: "新しいパスワードを保存",
    },
  },
  welcome: {
    metaTitle: "EPICへようこそ",
    notReadyTitle: "プロフィールを準備中です",
    notReadyBody:
      "少ししてから更新してください。この状態が続く場合は、ヘルプページの連絡方法からご連絡ください。モデレーターが対応します。",
    step: "ステップ 1 / 1",
    title: "{name}さん、ようこそ",
    body: "参加が完了しました。ほかのメンバーが見つけて歓迎できるよう、少し自己紹介を追加しましょう。すべて任意で、ほかのメンバーに見せる内容はあなたが決められます。",
  },
  profile: {
    handle: "ハンドル名",
    handleNote:
      "ハンドル名は当面変更できません。変更が必要な場合はモデレーターにご連絡ください。",
    displayName: "呼んでほしい名前",
    role: "お仕事は何ですか？",
    preferNot: "答えたくない",
    region: "地域",
    regionPlaceholder: "オハイオ州、または「中西部」など",
    bio: "あなたについて少し",
    bioPlaceholder:
      "この仕事での年数、大切にしていること、学びたいことなど。",
    showOnProfile: "プロフィールに表示する",
    showRole: "職種",
    showRegion: "地域",
    showBio: "自己紹介",
    visibilityNote:
      "名前とハンドル名はログイン中のメンバーに常に表示されます。非表示にした項目がほかのメンバーに送られることはありません。",
    saving: "保存中…",
    save: "プロフィールを保存",
    onboardingAgreeBefore: "中に入ることで、",
    onboardingAgreeLink: "コミュニティガイドライン",
    onboardingAgreeAfter:
      "に同意したものとみなされます。親切にし、守秘義務を守り、EPICを営業や政治から遠ざけてください。",
    onboardingSubmitting: "ドアを開けています…",
    onboardingSubmit: "EPICに入る",
  },
  settings: {
    title: "設定",
    subtitle:
      "ほかのメンバーに見せる内容はあなたが管理します。非表示の項目が公開されることはありません。",
    blockedTitle: "ブロックしたメンバー",
    blockedBody:
      "ブロックすると、その人の投稿や返信があなたに表示されなくなります。相手には通知されません。",
    noBlocked: "ブロックしている人はいません。",
    unblock: "ブロックを解除",
    accountTitle: "アカウント",
    signedInAs: "ログイン中",
    thisAccount: "このアカウント",
    dataNoteBefore: "データをダウンロードするには、",
    helpPage: "ヘルプページ",
    dataNoteAfter:
      "の連絡方法をご利用ください。機密性の高い個人情報は最小限に留めています。",
    deleteTitle: "アカウントを削除",
    deleteDesc:
      "プロフィール、投稿、返信、リアクション、通知を完全に削除します。元に戻すことはできません。",
  },
  deleteAccount: {
    confirm:
      "{email} を削除しますか？アカウント、プロフィール、投稿、返信、リアクション、通知が完全に削除されます。元に戻すことはできません。",
    deleting: "アカウントを削除中…",
    submit: "アカウントを削除",
  },
  deletePost: {
    confirm: "この投稿を削除しますか？元に戻すことはできません。",
    deleting: "削除中…",
    submit: "削除",
  },
  home: {
    greeting: "{name}さん、会えてうれしいです",
    subtitle:
      "ポーチの明かりはついています。コミュニティで話されていることをご覧ください。",
    allSpaces: "すべてのスペース",
    membershipPaused:
      "メンバーシップがまだ有効でないため、投稿は一時停止中です。コミュニティを読むことはできます。",
    emptyTitle: "最初の椅子はあなたのものです",
    emptyBody:
      "まだ何も投稿されていません。フロントポーチで挨拶しましょう。",
    feedPagesLabel: "フィードのページ",
  },
  posts: {
    formerMember: "元メンバー",
    memberFallback: "EPICメンバー",
    backToHome: "ホームに戻る",
    block: "ブロック",
    blockNamed: "{name}をブロック",
    replies: {
      empty: "まだ返信はありません",
      one: "{count}件の返信",
      other: "{count}件の返信",
    },
    replyPaused:
      "メンバーシップの状態を確認中のため、返信は一時停止中です。",
    commentLabel: "返信を追加",
    commentPlaceholder: "温かく、役に立ち、あなたらしく。",
    commentNote: "症例の詳細や身元がわかる情報は書かないでください。",
    commentSubmit: "返信",
    commentSending: "送信中…",
  },
  composer: {
    title: "タイトル",
    optional: "（任意）",
    titlePlaceholder: "短い見出しを付ける",
    prompt: "{space}で今考えていることは？",
    bodyPlaceholder:
      "質問や物語、小さな成果を共有してください。本当に聞いてくれる人がいます。",
    note: "家族やお客様の名前、写真、身元がわかる詳細は共有しないでください。",
    submit: "EPICに共有",
    posting: "投稿中…",
  },
  reactions: {
    heart: "ハート",
    torch: "トーチ",
    clap: "拍手",
  },
  report: {
    trigger: "報告",
    whatsWrong: "何が問題ですか？",
    chooseReason: "理由を選択",
    detailsPlaceholder: "モデレーターに伝えておきたいこと（任意）",
    submit: "報告を送信",
    sending: "送信中…",
    reasons: {
      "Harassment or personal attack": "嫌がらせまたは個人攻撃",
      "Identifies a family or deceased person":
        "家族または故人を特定できる内容",
      "Confidential business information": "機密の業務情報",
      "Spam or solicitation": "スパムまたは勧誘",
      "Political or partisan content": "政治的または党派的な内容",
      "Misleading or unsafe advice": "誤解を招く、または危険な助言",
      "Something else": "その他",
    },
  },
  spaces: {
    names: {
      "front-porch": "フロントポーチ",
      campfire: "キャンプファイア",
      "break-room": "休憩室",
      "ask-epic": "EPICに聞く",
      "ive-been-there": "私も経験しました",
    },
    descriptions: {
      "front-porch":
        "自己紹介をしたり、写真を共有したり、一週間の様子を聞かせてください。みんなここから始まります。",
      campfire:
        "思い出や仕事の経験を、配慮をもって共有する場所。誇りに思ったこと、あなたを変えたこと。",
      "break-room":
        "軽い会話、ユーモア、ペット、プレイリスト、日々の励まし。葬送の仕事の外の暮らしもここにあります。",
      "ask-epic":
        "実践的な質問と仲間からのアドバイス。この仕事を理解する人たちのリアルな経験。",
      "ive-been-there":
        "つらい仕事の瞬間から学んだ経験と教訓。本当にわかってくれる人に助けを求めましょう。",
    },
    guides: {
      default: {
        tagline: "その瞬間に合った会話のための部屋。",
        about:
          "焦らず、場の空気を読んで、誰かの一日を少し軽くするものを添えてください。",
        rules: [
          "親切さから始める。善意を前提にする。",
          "家族とお客様を守る — 名前や身元がわかる詳細は書かない。",
          "営業、勧誘、自己宣伝は禁止。",
          "政治や党派的な議論はこの部屋に持ち込まない。",
        ],
      },
      "front-porch": {
        tagline: "椅子を引いて挨拶しましょう。",
        about:
          "コミュニティはここから始まります。自己紹介をしたり、一週間の様子を話したり、小さな成果を投稿したりしてください。葬送のあらゆる職種を歓迎します — 事務、エンバーミング室、火葬場、その間のすべて。",
        rules: [
          "自己紹介をし、次に来る新しい人を温かく迎える。",
          "話せる範囲で、好きなだけ共有する。",
          "家族や故人を特定できない写真は歓迎。",
          "営業、勧誘、自己宣伝は禁止。",
        ],
      },
      campfire: {
        tagline: "語り継ぐ価値のある物語。",
        about:
          "この仕事のなかには、心に残る瞬間があります。この部屋は、あなたの仕事のやり方を形作った物語や思い出、苦労して得た教訓を、関係する人々への配慮とともに共有する場所です。",
        rules: [
          "家族や故人を特定できる詳細なしで物語る。",
          "亡くなった人も生きている人も等しく敬意を払う。",
          "他人の物語を共有する前に許可を求める。",
          "デリケートな内容には明確な注意書きを付ける。",
        ],
      },
      "break-room": {
        tagline: "仕事の外の暮らしも大切です。",
        about:
          "ペット、プレイリスト、趣味、ダジャレ、長い一日の後に気持ちを切り替える小さなこと。すべての会話が仕事の話である必要はありません。",
        rules: [
          "軽やかで居心地のよい雰囲気を保つ。",
          "政治や党派的な議論は禁止。",
          "ミームや写真は歓迎 — やさしい内容で。",
          "営業や勧誘は禁止。",
        ],
      },
      "ask-epic": {
        tagline: "わかっている人たちのリアルな経験。",
        about:
          "実践的な質問、正直な答え、経験者によるアドバイス。小さすぎる質問はありませんし、初日からすべてを知っていることを誰も期待していません。",
        rules: [
          "本当に悩んでいる質問をする。",
          "うまくいったこと、いかなかったことを共有する。",
          "医療、法律、金融の助言を事実として述べない。",
          "会社や地域によってやり方が違うことを尊重する。",
        ],
      },
      "ive-been-there": {
        tagline: "ひとりで抱えなくていい。",
        about:
          "つらい日々、重い瞬間、その後に得た教訓。本当にわかってくれる人に助けを求め、余裕があるときにそれを返すための支え合いの部屋です。",
        rules: [
          "アドバイスより先に共感で応える。",
          "守秘義務を守る — 名前や身元がわかる詳細は書かない。",
          "向き合い方を責めない。",
          "誰かが危機にある場合は専門的な支援を勧め、ヘルプページを利用する。",
        ],
      },
    },
  },
  spacesList: {
    title: "スペース",
    subtitle:
      "空っぽのフォーラムが100個ではなく、いくつかの部屋だけ。その瞬間に合う部屋を選んで椅子を引きましょう。",
    yourSpaces: "参加中のスペース",
    allSpaces: "すべてのスペース",
    joined: "参加中",
    visit: "訪れる",
    last: "最後の更新 {time}",
  },
  space: {
    allSpacesBack: "すべてのスペース",
    readFeed: "フィードを読む",
    join: "スペースに参加",
    joined: "参加中",
    joinTitle: "このスペースに参加",
    leaveTitle: "このスペースを退出",
    tabsLabel: "スペースのセクション",
    tabFeed: "フィード",
    tabAbout: "概要",
    tabMembers: "メンバー",
    postingPaused:
      "メンバーシップの状態を確認中のため、投稿は一時停止中です。",
    conversation: "会話",
    new: "新着",
    top: "人気",
    emptyTitle: "会話を始めましょう",
    emptyBody:
      "この部屋は静かです。みんなが集まりたくなるような最初の一言をあなたが言ってみませんか。",
    feedPagesLabel: "スペースフィードのページ",
    topNote: "最近の活動による人気の投稿",
    about: {
      title: "{name}について",
      houseRules: "部屋のルール",
      guidelines: "コミュニティガイドライン",
      getHelp: "ヘルプを得る",
      findPeopleTitle: "仲間を見つける",
      findPeopleBody:
        "{name}でどんな人が過ごし、何について話しているか見てみましょう。",
      meetMembers: "メンバーに会う",
      goToFeed: "フィードへ移動",
      anotherRoomTitle: "別の部屋をお探しですか？",
      anotherRoomBody:
        "EPICには空っぽのフォーラムが100個あるわけではなく、いくつかのスペースがあります。ほかのコミュニティも見てみましょう。",
      allSpaces: "すべてのスペース",
    },
    members: {
      title: "{name}のメンバー",
      body: "この部屋をホームと呼ぶ人たちと、会話を活発に保つ声の持ち主たち。",
      joinedTitle: "このスペースに参加したメンバー",
      noJoined:
        "まだ誰も参加していません。最初の一人になりましょう — このスペース上部の参加ボタンを使ってください。",
      contributorsTitle: "主な投稿者",
      noPosts: "まだ投稿はありません。この部屋の最初の声はあなたかもしれません。",
      you: "あなた",
      backToFeed: "{name}のフィードに戻る",
    },
  },
  members: {
    title: "メンバー",
    subtitle:
      "仲間を見つけましょう。事務から火葬場、その間のすべてに至るまで、葬送のあらゆる職種を歓迎します。",
    searchLabel: "メンバーを検索",
    searchPlaceholder: "名前またはハンドル名で検索",
    search: "検索",
    emptyTitle: "メンバーが見つかりません",
    emptyBody:
      "別の名前で試すか、同僚をEPICに招待してください。",
    pagesLabel: "メンバーのページ",
    previous: "前へ",
    more: "もっと見る",
  },
  gatherings: {
    title: "集まり",
    subtitle:
      "オンラインでも対面でも集まりましょう。予定を登録するとランディングページに表示されます。",
    formTitle: "集まりを予定する",
    titleLabel: "イベント名",
    titlePlaceholder: "バーチャルコーヒー、金曜の喜びチェックイン…",
    whenLabel: "日時",
    locationLabel: "場所またはリンク",
    locationPlaceholder: "オンライン、または都市と会場",
    detailsLabel: "詳細",
    detailsPlaceholder: "参加前にメンバーに知っておいてほしいことは？",
    optional: "（任意）",
    submit: "集まりを予定する",
    submitting: "予定を登録中…",
    upcomingTitle: "今後の集まり",
    pastTitle: "過去の集まり",
    emptyTitle: "今後のイベントはありません",
    emptyBody:
      "最初の集まりを予定して、次に何があるかコミュニティに知らせましょう。",
    paused: "メンバーシップの確認中は予定の登録が一時停止されています。",
    host: "主催：{name}",
    deleteConfirm: "この集まりを削除しますか？元に戻せません。",
    deleting: "削除中…",
    delete: "削除",
    past: "終了",
  },
  memberProfile: {
    memberSince: "{time}からメンバー",
    editProfile: "プロフィールを編集",
    recentPosts: "最近の投稿",
    noPosts: "まだ投稿はありません。準備ができたら挨拶しましょう。",
  },
  notifications: {
    title: "通知",
    subtitle: "返信、メンション、モデレーションチームからのメッセージ。",
    markAllRead: "すべて既読にする",
    emptyTitle: "今は静かです",
    emptyBody: "誰かが返信すると、ここに表示されます。",
    actorFallback: "モデレーター",
    nameFallback: "EPIC",
    reply: "があなたの投稿に返信しました。",
    mention: "があなたをメンションしました。",
    moderation: "からモデレーションの連絡が届きました。",
    view: "表示",
  },
  admin: {
    eyebrow: "モデレーターツール",
    title: "コミュニティの健全性",
    subtitle:
      "状況を踏まえて報告を確認し、すべての対応に理由を記録し、温かいコミュニティを守りましょう。",
    metrics: {
      activeMembers: "アクティブメンバー",
      postsThisWeek: "今週の投稿",
      replies: "返信",
      openReports: "未対応の報告",
    },
    queueTitle: "報告キュー",
    waiting: "{count}件待機中",
    queueEmpty:
      "キューは空です。部屋を見守ってくれてありがとうございます。",
    reportedBy: "{name}による報告",
    memberFallback: "あるメンバー",
    openPost: "投稿を開く",
    openDiscussion: "会話を開く",
    statusLabel: "ステータス：{status}",
    unavailable: "コンテンツはもう利用できません。",
    reasonPlaceholder: "対応の理由（監査ログに記録されます）",
    remove: "コンテンツを削除",
    restore: "復元",
    restrict: "メンバーを制限",
    reinstate: "復帰させる",
    warn: "警告を送る",
    resolved: "解決済みにする",
    dismiss: "却下",
    newestMembers: "新着メンバー",
    statuses: {
      pending: "保留中",
      active: "アクティブ",
      restricted: "制限中",
      deactivated: "無効化済み",
    },
    roles: {
      member: "メンバー",
      moderator: "モデレーター",
      admin: "管理者",
    },
    types: {
      post: "投稿",
      comment: "コメント",
      member: "メンバー",
    },
    reportStatuses: {
      open: "未対応",
      reviewing: "確認中",
      resolved: "解決済み",
      dismissed: "却下",
    },
  },
  help: {
    metaTitle: "ヘルプ",
    eyebrow: "サポート",
    title: "ヘルプとお問い合わせ",
    subtitle:
      "EPICは本物の人たちが運営しています。何かおかしい、危険だと感じる、または分かりにくいことがあれば教えてください。",
    faq: [
      {
        question: "EPICは本当に無料ですか？",
        answer:
          "はい。通常の参加は無料で、ペイウォールはありません。EPICには取引先の広告、フィード内のスポンサー枠、メンバー情報の販売もありません。",
      },
      {
        question: "誰が参加できますか？",
        answer:
          "葬送業界で働く現役・退職者と、この職業を学ぶ学生。葬祭ディレクター、エンバーマー、葬儀プランナー、搬送・火葬スタッフ、管理部門、経営者、業界にサービスを提供する取引先、教育者など、あらゆる職種を歓迎します。最終的な参加資格と本人確認の詳細はオンボーディング前に確認されます。",
      },
      {
        question: "なぜメールアドレスの確認が必要ですか？",
        answer:
          "メール確認はコミュニティの信頼性を保ち、スパムを減らします。投稿する前にメールアドレスを確認する必要があります。確認リンクの有効期限が切れた場合は、ログインして新しいリンクを請求してください。",
      },
      {
        question: "どうやって何かを報告しますか？",
        answer:
          "投稿、返信、メンバープロフィールの「報告」ボタンを使ってください。理由を選び、可能であれば状況を添えてください。報告はモデレーションキューに送られ、周囲の会話を踏まえて確認されます。",
      },
      {
        question: "どうやって誰かをブロックしますか？",
        answer:
          "投稿、返信、メンバープロフィールの「ブロック」を使うか、設定でリストを管理してください。ブロックすると、その人の投稿や返信があなたに表示されなくなり、相手には通知されません。",
      },
      {
        question: "アカウントを削除したり、データをダウンロードできますか？",
        answer:
          "はい。設定からアカウントを削除できます。データのエクスポートや無効化の申請は、下記の連絡先からチームにご連絡ください。機密性の高い個人情報は最小限に留めています。",
      },
      {
        question: "今のところ対象外のことは？",
        answer:
          "ネイティブアプリ、ダイレクトメッセージ、イベント、求人、取引先カタログ、自動コミュニティ応答は、メンバーから実際のニーズが示された場合にのみ計画されます。最初の使命は、安全で活発なコミュニティです。",
      },
    ],
    contactTitle: "チームに連絡",
    contactBody:
      "緊急の安全上の懸念、脅迫、嫌がらせ、個人情報の晒し、プライバシーの問題については、モデレーションチームにメールしてください。コンテンツへのリンクと、安全に共有できる範囲の状況を含めてください。",
    contactNote:
      "公開前に、このアドレスを公式のEPIC連絡先に置き換えてください。",
    readBefore: "",
    guidelines: "コミュニティガイドライン",
    readMiddle: "を読むか、",
    home: "ホーム",
    readAfter: "に戻ってください。",
  },
  guidelines: {
    metaTitle: "コミュニティガイドライン",
    eyebrow: "EPICについて",
    title: "コミュニティガイドライン",
    intro:
      "EPICは葬送の仕事に携わる人たちのクラブハウスです。無料で独立し、非営利・非政治です。これらのガイドラインは、ここに来る価値をつくる信頼を守るためのものです。",
    people: {
      title: "人と関係を第一に",
      items: [
        "肩書きや役割に関係なく、すべてのメンバーを尊重する。",
        "営業、取引先の広告、勧誘、有料の露出は禁止。",
        "選挙活動、党派的な議論、ロビー活動は禁止。EPICはそのための場所ではありません。",
        "人ではなく意見に反対する。嫌がらせ、脅迫、個人攻撃は歓迎されません。",
      ],
    },
    families: {
      title: "家族と機密情報を守る",
      items: [
        "適切な権限と同意なしに、故人や家族の名前、写真、症例の詳細、身元がわかる話を共有しない。",
        "機密の業務情報や、お客様の家族を特定できる可能性のある内容を投稿しない。",
        "自問してください：その家族はここを見て自分たちだと気づくでしょうか？もしそうなら投稿しないでください。症例ではなく教訓を共有しましょう。",
      ],
    },
    conversations: {
      title: "役に立つ会話",
      items: [
        "本当の質問をする。実際に役立ったことを共有する。",
        "スパム、誤解を招く主張、専門的・法的・臨床的・規制上の助言として提示された危険なアドバイスは禁止。",
        "会話が緊急または危険になったら報告してください。モデレーターが迅速に対応できます。",
      ],
    },
    privacy: {
      title: "プライバシーと安全",
      items: [
        "メンバーのコンテンツはログイン中のメンバーに限定され、公開検索エンジンには登録されません。",
        "ほかのメンバーが見られるプロフィール項目はあなたが選べます。非表示の項目は決して公開されません。",
        "「報告」ボタンを使って投稿、返信、メンバーを報告してください。交流したくない人は誰でもブロックできます。",
      ],
      helpBefore:
        "脅迫、嫌がらせ、個人情報の晒し、緊急のプライバシー問題については、",
      helpLink: "ヘルプページ",
      helpAfter: "の連絡方法をご利用ください。",
    },
    moderation: {
      title: "モデレーションの仕組み",
      paragraphs: [
        "報告はモデレーションキューに送られます。モデレーターは状況を踏まえてコンテンツを確認し、非表示や削除、アカウントへの警告や制限、何もしないといった対応を取ることがあります。対応は理由とともに記録されます。モデレーションは、温かく機密性の高いコミュニティを守るためのものであり、性格を管理するためのものではありません。",
        "アクセスレベルはサーバー側で適用されます：ゲスト、保留中のメンバー、アクティブメンバー、モデレーター、管理者。職名によってメンバーが軽く扱われることはありません。",
      ],
    },
    shortTitle: "要点",
    shortBody:
      "親切に。家族を守る。役立つことを共有する。営業も政治も失礼な人もなし。誰もがここにいていい。",
    join: "EPICに参加",
    getHelp: "ヘルプを得る",
  },
  notFound: {
    eyebrow: "404",
    title: "この椅子は空いています",
    body: "お探しのページは移動したか、削除されたか、存在しなかった可能性があります。ポーチはまだ開いています。",
    goHome: "ホームへ",
    browseSpaces: "スペースを見る",
  },
  actions: {
    signInRequired: "続けるにはログインしてください。",
    profileNotReady: "メンバープロフィールの準備がまだできていません。",
    membershipInactive:
      "メンバーシップが有効ではありません。モデレーターにご連絡ください。",
    genericError: "問題が発生しました。もう一度お試しください。",
    chooseSpace: "投稿するスペースを選んでください。",
    postTooShort: "投稿する前にもう少し書いてください。",
    postTooLong: "投稿は5,000文字までです。",
    titleTooLong: "タイトルは120文字までです。",
    postSaveFailed:
      "投稿を保存できませんでした。もう一度お試しください。",
    postNotFound: "その投稿は見つかりませんでした。",
    postDeleteFailed:
      "投稿を削除できませんでした。もう一度お試しください。",
    discussionNotFound: "その会話は見つかりませんでした。",
    replyEmpty: "まず返信を書いてください。",
    replyTooLong: "返信は2,000文字までです。",
    replySaveFailed:
      "返信を保存できませんでした。もう一度お試しください。",
    replyPosted: "返信を投稿しました。",
    reportTypeUnsupported: "その報告の種類には対応していません。",
    reportReasonRequired: "報告の理由を選んでください。",
    reportDetailsTooLong: "詳細は1,000文字以内にしてください。",
    reportFailed:
      "報告を送信できませんでした。もう一度お試しください。",
    reportSuccess:
      "ありがとうございます。モデレーターが確認します。緊急の安全上の懸念がある場合は、ヘルプの連絡方法をご利用ください。",
    displayNameRequired:
      "メンバーに表示する名前を入力してください。",
    displayNameTooLong:
      "表示名は60文字以内にしてください。",
    bioTooLong: "自己紹介は500文字までです。",
    profileSaveFailed:
      "プロフィールを保存できませんでした。もう一度お試しください。",
    profileUpdated: "プロフィールを更新しました。",
    accountDeleteFailed:
      "アカウントを削除できませんでした。もう一度お試しください。",
    gatheringTitleRequired: "集まりのタイトルを入力してください。",
    gatheringTitleTooLong: "集まりのタイトルは120文字以内にしてください。",
    gatheringDateRequired: "集まりの日時を選んでください。",
    gatheringDatePast: "未来の日時を選んでください。",
    gatheringDetailsTooLong: "詳細は2,000文字以内にしてください。",
    gatheringLocationTooLong: "場所は120文字以内にしてください。",
    gatheringNotFound: "その集まりは見つかりませんでした。",
    gatheringSaveFailed:
      "集まりを予定できませんでした。もう一度お試しください。",
    gatheringDeleteFailed:
      "集まりを削除できませんでした。もう一度お試しください。",
  },
  authErrors: {
    accountExists:
      "このメールアドレスのEPICアカウントはすでに存在します。ログインをお試しください。",
    rateLimit:
      "最近メールが多く送信されました。少し待ってからもう一度お試しください。",
    unauthorizedAddress:
      "このアドレスはまだEPICのメールを受信できません。このサイトを運営している場合は、Supabaseの組織にアドレスを追加するか、カスタムSMTPを設定してください。",
    signupDisabled: "現在、新規登録は一時停止中です。",
  },
  time: {
    justNow: "たった今",
    minutes: "{count}分前",
    hours: "{count}時間前",
    days: "{count}日前",
  },
};

export default ja;
