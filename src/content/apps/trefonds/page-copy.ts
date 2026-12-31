import type { AppCopy, Lang } from '@/lib/types';

/**
 * Textes de la page `apps/trefonds.html`, page d'assistance des fiches store.
 *
 * Écrits le 31 décembre 2026, avant la sortie, d'après le code du jeu
 * (`~/StudioProjects/En_developpement/Trefonds`, Unity 6) : règles du Shikaku à
 * solution unique (`Core/Shikaku.cs`), 10 m par grille et un camp tous les
 * 40 m (`Core/Run.cs`), 24 trouvailles et leurs anecdotes (`ItemNames.All`,
 * `Facts`), 3 grands fossiles (`ItemNames.Giants`), 5 pioches
 * (`Core/Forge.cs`), 8 exploits (`Trips.Targets`), descente du jour ouverte à
 * 40 m de record (`Core/Daily.cs`), annonces (`Core/AdPolicy.cs`) : une vidéo
 * facultative pour réparer, un plein écran entre deux descentes au plus toutes
 * les 5 minutes et jamais avant la 3e descente finie. Aucun achat intégré,
 * aucun compte. Le jeu est en français seulement : la page le dit dans chaque
 * langue.
 */
const fr: AppCopy = {
  tagline: 'Un puzzle Shikaku à creuser',
  headline: { lead: 'Résolvez la grille, cassez la roche.', highlight: 'Jusqu’où descendrez-vous ?' },
  intro:
    'Dans Tréfonds, chaque couche de roche est une grille de Shikaku. Découpez-la en rectangles, brisez les dalles et descendez d’un étage. La pioche s’use, le sac se remplit de minéraux et de fossiles, et à chaque camp vous choisissez : remonter avec vos trouvailles, ou creuser encore.',
  stats: [
    { value: '24', label: 'trouvailles à rapporter' },
    { value: '3', label: 'grands fossiles à dégager' },
    { value: '5', label: 'pioches, du fer au diamant' },
    { value: '8', label: 'exploits pour décorer le camp' },
  ],
  sections: [
    {
      id: 'how-it-plays', kicker: 'Le principe', title: 'Un nombre, un rectangle',
      items: [
        { title: 'Tracez', body: 'Chaque nombre dit combien de cases compte sa dalle. Glissez le doigt pour tracer un rectangle qui contient ce seul nombre : il se brise sous la pioche.' },
        { title: 'Réfléchissez', body: 'Chaque grille a une solution unique, et la logique suffit à la trouver. En cas d’erreur, le jeu montre ce qui serait bloqué.' },
        { title: 'Ménagez la pioche', body: 'Une dalle l’use un peu, une erreur beaucoup plus. Si elle casse, vous perdez une partie du sac.' },
        { title: 'Choisissez', body: 'Un camp tous les 40 mètres : remontez avec vos trouvailles, ou repartez par une descente facile ou difficile.' },
      ],
    },
    { id: 'gallery-device', title: 'De la première dalle au grand fossile' },
    {
      id: 'features', kicker: 'Dans le jeu', title: 'Ce que cache la roche',
      items: [
        { title: 'Une collection', body: 'Quartz, ambre, ammonite, dent de mégalodon, météorite… Chacune des 24 trouvailles a sa fiche, avec une anecdote sur la nature ou l’histoire.' },
        { title: 'Trois grands fossiles', body: 'Un ichtyosaure, un plésiosaure et un ptérosaure dorment sous les grilles les plus difficiles.' },
        { title: 'La forge', body: 'Les minéraux rapportés servent à forger des pioches plus solides, pour descendre plus bas.' },
        { title: 'La descente du jour', body: 'Chaque jour, la même descente pour tout le monde : une trouvaille rare à rapporter, un seul essai. Elle s’ouvre à 40 mètres de profondeur.' },
        { title: 'Votre camp', body: 'Huit exploits, huit décors : le camp se remplit au fil des descentes.' },
        { title: 'Peint à la gouache', body: 'Des aplats de couleur, une musique douce et des vibrations, qui se coupent séparément.' },
      ],
    },
    {
      id: 'privacy', kicker: 'Assistance et vie privée', title: 'Une question ? Écrivez-nous',
      body: 'Un souci dans le jeu, une idée, une question : écrivez-nous à l’adresse ci-dessous, en précisant votre appareil. Tréfonds ne demande aucun compte et votre progression reste sur l’appareil. La connexion ne sert qu’aux publicités (Google AdMob).',
    },
    { id: 'faq', kicker: 'Questions fréquentes', title: 'Tréfonds, en pratique' },
  ],
  faq: [
    { question: 'Qu’est-ce que Tréfonds ?', answer: 'Tréfonds est un jeu de logique pour téléphone et tablette, édité par AppCraft31, studio indépendant de Toulouse. Il reprend la règle du Shikaku, un puzzle japonais : découper une grille en rectangles qui contiennent chacun un seul nombre, égal à leur nombre de cases. Chaque grille résolue est une couche de roche en moins. On y trouve des minéraux et des fossiles, avec une pioche qui s’use, et un choix à chaque camp : remonter ou continuer.' },
    { question: 'Tréfonds est-il gratuit ?', answer: 'Oui. Tréfonds est gratuit et sans achat intégré, financé par la publicité : une vidéo facultative pour réparer la pioche, et parfois une annonce entre deux descentes, jamais pendant.' },
    { question: 'Que se passe-t-il quand la pioche casse ?', answer: 'La descente s’arrête et vous perdez une partie du sac. Vous pouvez aussi réparer la pioche une fois par descente en regardant une vidéo. Votre collection et vos pioches forgées sont conservées.' },
    { question: 'Peut-on jouer à Tréfonds hors ligne ?', answer: 'Oui. Tréfonds se joue sans connexion, y compris la descente du jour. Seules les publicités ont besoin d’Internet.' },
    { question: 'Dans quelles langues Tréfonds est-il disponible ?', answer: 'Le jeu est en français pour l’instant.' },
    { question: 'Où changer mes choix de confidentialité ?', answer: 'Dans les réglages du jeu (la roue dentée), le lien « Choix des annonces » rouvre le formulaire de consentement, là où la loi le prévoit. Musique, sons et vibrations se règlent au même endroit.' },
  ],
  cta: { title: 'Le premier coup de pioche approche', body: 'Tréfonds est en préparation pour iPhone, iPad et Android.' },
  meta: { title: 'Tréfonds — puzzle Shikaku à creuser', description: 'Chaque grille de Shikaku résolue est une couche de roche en moins. Ménagez votre pioche, trouvez minéraux et fossiles, et choisissez : remonter ou creuser encore. Aide et contact.' },
  chips: [],
};

const en: AppCopy = {
  tagline: 'A Shikaku puzzle you dig through',
  headline: { lead: 'Solve the grid, break the rock.', highlight: 'How deep will you go?' },
  intro:
    'In Tréfonds, each layer of rock is a Shikaku grid. Split it into rectangles, smash the slabs and drop down a level. Your pickaxe wears out, your bag fills with minerals and fossils, and at each camp you choose: climb back up with your finds, or keep digging.',
  stats: [
    { value: '24', label: 'finds to bring back' },
    { value: '3', label: 'giant fossils to uncover' },
    { value: '5', label: 'pickaxes, from iron to diamond' },
    { value: '8', label: 'feats that decorate your camp' },
  ],
  sections: [
    {
      id: 'how-it-plays', kicker: 'How it plays', title: 'One number, one rectangle',
      items: [
        { title: 'Draw', body: 'Each number tells you how many squares its slab covers. Drag to draw a rectangle holding that number alone, and it shatters under the pickaxe.' },
        { title: 'Think', body: 'Every grid has a single solution, and logic is enough to find it. When you slip, the game shows what your move would have blocked.' },
        { title: 'Spare the pickaxe', body: 'A slab wears it a little, a mistake much more. If it breaks, you lose part of your bag.' },
        { title: 'Choose', body: 'There is a camp every 40 meters: climb back up with your finds, or set off again on an easy or a hard descent.' },
      ],
    },
    { id: 'gallery-device', title: 'From the first slab to the giant fossil' },
    {
      id: 'features', kicker: 'In the game', title: 'What the rock is hiding',
      items: [
        { title: 'A collection', body: 'Quartz, amber, ammonite, megalodon tooth, meteorite… Each of the 24 finds has its own card, with a fact about nature or history.' },
        { title: 'Three giant fossils', body: 'An ichthyosaur, a plesiosaur and a pterosaur lie beneath the hardest grids.' },
        { title: 'The forge', body: 'Use the minerals you bring back to forge tougher pickaxes and reach greater depths.' },
        { title: 'The daily descent', body: 'Everyone gets the same descent each day: one rare find to bring back, one attempt. It opens once you have reached 40 meters.' },
        { title: 'Your camp', body: 'Eight feats, eight decorations: the camp fills up as you play.' },
        { title: 'Painted in gouache', body: 'Flat color, gentle music and vibrations, each with its own switch.' },
      ],
    },
    {
      id: 'privacy', kicker: 'Support and privacy', title: 'Any questions? Write to us',
      body: 'For a problem, an idea or a question, write to the address below and tell us which device you use. Tréfonds needs no account and your progress stays on your device. The connection is only used for ads (Google AdMob).',
    },
    { id: 'faq', kicker: 'FAQ', title: 'Tréfonds, in practice' },
  ],
  faq: [
    { question: 'What is Tréfonds?', answer: 'Tréfonds is a logic game for phones and tablets, published by AppCraft31, an independent studio based in Toulouse, France. It uses the rules of Shikaku, a Japanese puzzle: split a grid into rectangles that each hold a single number, equal to the squares they cover. Each solved grid removes a layer of rock. You find minerals and fossils along the way, with a pickaxe that wears out and a choice at every camp: climb back up or carry on.' },
    { question: 'Is Tréfonds free?', answer: 'Yes. Tréfonds is free with no in-app purchases, funded by advertising: an optional video to repair the pickaxe, and sometimes an ad between two descents, never during one.' },
    { question: 'What happens when the pickaxe breaks?', answer: 'The descent ends and you lose part of your bag. You can also repair the pickaxe once per descent by watching a video. Your collection and forged pickaxes are kept.' },
    { question: 'Can you play Tréfonds offline?', answer: 'Yes. Tréfonds plays without a connection, including the daily descent. Only ads need the Internet.' },
    { question: 'Which languages is Tréfonds available in?', answer: 'The game is in French only for now.' },
    { question: 'Where can I change my privacy choices?', answer: 'In the game settings (the gear), the “Choix des annonces” (ad choices) link reopens the consent form where the law provides for one. Music, sounds and vibrations are set in the same place.' },
  ],
  cta: { title: 'The first swing is coming', body: 'Tréfonds is in the works for iPhone, iPad and Android, in French.' },
  meta: { title: 'Tréfonds — a Shikaku puzzle you dig through', description: 'Each Shikaku grid you solve removes a layer of rock. Spare your pickaxe, find minerals and fossils, and choose: climb back up or keep digging. Help and contact.' },
  chips: [],
};

const ja: AppCopy = {
  tagline: '掘り進む「四角に切れ」パズル',
  headline: { lead: '盤面を解いて、岩を砕こう。', highlight: 'どこまで深く潜れる？' },
  intro:
    'Tréfondsでは、岩の層ひとつひとつが「四角に切れ」の盤面です。長方形に区切って岩板を砕き、次の層へ降りていきます。つるはしはすり減り、袋は鉱物や化石でいっぱいに。キャンプに着くたびに、発見物を持って地上へ戻るか、さらに掘るかを選びます。',
  stats: [
    { value: '24', label: '持ち帰る発見物' },
    { value: '3', label: '掘り出す巨大化石' },
    { value: '5', label: '鉄からダイヤまでのつるはし' },
    { value: '8', label: 'キャンプを飾る偉業' },
  ],
  sections: [
    {
      id: 'how-it-plays', kicker: '遊び方', title: '数字ひとつに、長方形ひとつ',
      items: [
        { title: '囲む', body: '数字は岩板のマス数を表します。その数字だけを含む長方形を指でなぞると、つるはしが岩板を砕きます。' },
        { title: '考える', body: 'どの盤面も答えはひとつ。論理だけで解けます。間違えたときは、どこが行き詰まるのかを見せてくれます。' },
        { title: 'つるはしをいたわる', body: '岩板を砕くと少し、間違えると大きくすり減ります。折れると袋の中身の一部を失います。' },
        { title: '選ぶ', body: '40メートルごとにキャンプがあります。地上へ戻るか、やさしい道か難しい道でさらに潜るかを決めましょう。' },
      ],
    },
    { id: 'gallery-device', title: '最初の一枚から巨大化石まで' },
    {
      id: 'features', kicker: 'ゲームの内容', title: '岩に眠るもの',
      items: [
        { title: 'コレクション', body: '水晶、琥珀、アンモナイト、メガロドンの歯、隕石など。24種類の発見物それぞれに、自然や歴史の豆知識が付いています。' },
        { title: '3体の巨大化石', body: '魚竜、首長竜、翼竜が、とくに難しい盤面の下に眠っています。' },
        { title: '鍛冶場', body: '持ち帰った鉱物で丈夫なつるはしを作り、さらに深くへ。' },
        { title: '今日の探掘', body: '毎日、全員が同じ盤面に挑みます。珍しい発見物をひとつ持ち帰るのが目標で、挑戦は一度きり。深さ40メートルに達すると遊べます。' },
        { title: '自分のキャンプ', body: '8つの偉業に8つの飾り。遊ぶほどキャンプがにぎやかになります。' },
        { title: 'ガッシュ画のような絵', body: '落ち着いた色面と穏やかな音楽、振動。それぞれ個別に切れます。' },
      ],
    },
    {
      id: 'privacy', kicker: 'サポートとプライバシー', title: 'ご質問はお気軽に',
      body: '不具合やご意見、ご質問は、お使いの機種を添えて下記のアドレスまでお送りください。アカウントは不要で、進行状況は端末に保存されます。通信は広告（Google AdMob）にのみ使われます。',
    },
    { id: 'faq', kicker: 'よくある質問', title: 'Tréfondsについて' },
  ],
  faq: [
    { question: 'Tréfondsとはどんなゲームですか？', answer: 'Tréfondsは、フランス・トゥールーズの独立系スタジオAppCraft31によるスマートフォンとタブレット向けの論理パズルです。日本生まれのパズル「四角に切れ」のルールで、盤面を長方形に区切ります。それぞれの長方形には数字がひとつだけ入り、その数はマス数と同じです。盤面を解くたびに岩の層がひとつ減り、鉱物や化石が見つかります。つるはしはすり減っていくので、キャンプごとに戻るか進むかを選びます。' },
    { question: 'Tréfondsは無料ですか？', answer: 'はい。無料で、アプリ内課金もありません。広告で運営しており、つるはしを直すための任意の動画と、探掘と探掘の合間に時々表示される広告があります。探掘中には表示されません。' },
    { question: 'つるはしが折れるとどうなりますか？', answer: '探掘が終わり、袋の中身の一部を失います。動画を見ると、1回の探掘につき一度だけ直せます。コレクションと作ったつるはしはなくなりません。' },
    { question: 'オフラインで遊べますか？', answer: 'はい。今日の探掘も含めて、通信なしで遊べます。インターネットが必要なのは広告だけです。' },
    { question: '対応言語は？', answer: '現在はフランス語のみです。' },
    { question: 'プライバシーの設定はどこで変えられますか？', answer: 'ゲームの設定（歯車）にある「Choix des annonces」（広告の選択）のリンクから、法律で定められた地域では同意画面を開き直せます。音楽、効果音、振動も同じ場所で設定できます。' },
  ],
  cta: { title: '最初のひと振りまで、もう少し', body: 'TréfondsはiPhone、iPad、Android向けに準備中です。ゲームはフランス語です。' },
  meta: { title: 'Tréfonds — 掘り進む「四角に切れ」パズル', description: '「四角に切れ」の盤面を解くたびに、岩の層がひとつ減ります。つるはしをいたわりながら鉱物や化石を見つけ、戻るか掘り続けるかを選びましょう。ヘルプとお問い合わせ。' },
  chips: [],
};

const ko: AppCopy = {
  tagline: '파 내려가는 시카쿠 퍼즐',
  headline: { lead: '퍼즐을 풀고 바위를 깨세요.', highlight: '얼마나 깊이 내려갈 수 있을까요?' },
  intro:
    'Tréfonds에서는 바위층 하나하나가 시카쿠 퍼즐입니다. 직사각형으로 나누어 석판을 깨고 한 층 아래로 내려가세요. 곡괭이는 닳고 가방은 광물과 화석으로 채워집니다. 캠프에 닿을 때마다 발견물을 들고 올라갈지, 더 파고들지 선택합니다.',
  stats: [
    { value: '24', label: '가져올 발견물' },
    { value: '3', label: '발굴할 거대 화석' },
    { value: '5', label: '철부터 다이아몬드까지의 곡괭이' },
    { value: '8', label: '캠프를 꾸미는 업적' },
  ],
  sections: [
    {
      id: 'how-it-plays', kicker: '게임 방법', title: '숫자 하나에 직사각형 하나',
      items: [
        { title: '그리기', body: '숫자는 석판이 차지하는 칸 수입니다. 그 숫자 하나만 들어가는 직사각형을 손가락으로 그리면 곡괭이가 석판을 깨뜨립니다.' },
        { title: '생각하기', body: '모든 퍼즐의 답은 하나이며 논리만으로 풀 수 있습니다. 틀리면 어디가 막히는지 보여 줍니다.' },
        { title: '곡괭이 아끼기', body: '석판을 깨면 조금, 실수하면 훨씬 많이 닳습니다. 부러지면 가방 속 발견물 일부를 잃습니다.' },
        { title: '선택하기', body: '40미터마다 캠프가 있습니다. 발견물을 들고 올라가거나, 쉬운 길이나 어려운 길로 다시 내려가세요.' },
      ],
    },
    { id: 'gallery-device', title: '첫 석판부터 거대 화석까지' },
    {
      id: 'features', kicker: '게임 속 내용', title: '바위 속에 숨은 것들',
      items: [
        { title: '수집품', body: '수정, 호박, 암모나이트, 메갈로돈 이빨, 운석 등 24가지 발견물마다 자연이나 역사에 관한 이야기가 담긴 카드가 있습니다.' },
        { title: '거대 화석 세 점', body: '어룡, 수장룡, 익룡이 가장 어려운 퍼즐 아래 잠들어 있습니다.' },
        { title: '대장간', body: '가져온 광물로 더 튼튼한 곡괭이를 만들어 더 깊이 내려가세요.' },
        { title: '오늘의 하강', body: '매일 모두에게 같은 하강이 주어집니다. 희귀한 발견물 하나를 가져오는 것이 목표이고 기회는 한 번입니다. 깊이 40미터에 도달하면 열립니다.' },
        { title: '나만의 캠프', body: '업적 여덟 개에 장식 여덟 개. 플레이할수록 캠프가 채워집니다.' },
        { title: '과슈로 그린 그림', body: '차분한 색면, 잔잔한 음악과 진동. 각각 따로 끌 수 있습니다.' },
      ],
    },
    {
      id: 'privacy', kicker: '지원 및 개인정보', title: '궁금한 점이 있으면 연락하세요',
      body: '문제나 의견, 질문이 있으면 사용 중인 기기를 적어 아래 주소로 보내 주세요. 계정이 필요 없으며 진행 상황은 기기에 저장됩니다. 인터넷 연결은 광고(Google AdMob)에만 사용됩니다.',
    },
    { id: 'faq', kicker: '자주 묻는 질문', title: 'Tréfonds 안내' },
  ],
  faq: [
    { question: 'Tréfonds는 어떤 게임인가요?', answer: 'Tréfonds는 프랑스 툴루즈의 독립 스튜디오 AppCraft31이 만든 휴대전화 및 태블릿용 논리 게임입니다. 일본 퍼즐 시카쿠의 규칙을 따릅니다. 판을 직사각형으로 나누되, 각 직사각형에는 칸 수와 같은 숫자가 하나만 들어가야 합니다. 퍼즐을 풀 때마다 바위층이 하나씩 사라지고 광물과 화석이 나옵니다. 곡괭이는 점점 닳기 때문에 캠프마다 올라갈지 계속 내려갈지 정해야 합니다.' },
    { question: 'Tréfonds는 무료인가요?', answer: '네. 무료이며 인앱 구매가 없습니다. 광고로 운영되며, 곡괭이를 수리하기 위해 선택해서 보는 동영상과 하강 사이에 가끔 나오는 광고가 있습니다. 하강 중에는 나오지 않습니다.' },
    { question: '곡괭이가 부러지면 어떻게 되나요?', answer: '하강이 끝나고 가방 속 발견물 일부를 잃습니다. 동영상을 보면 하강마다 한 번 수리할 수 있습니다. 수집품과 만든 곡괭이는 그대로 남습니다.' },
    { question: '오프라인으로 할 수 있나요?', answer: '네. 오늘의 하강을 포함해 연결 없이 플레이할 수 있습니다. 인터넷은 광고에만 필요합니다.' },
    { question: '어떤 언어를 지원하나요?', answer: '현재는 프랑스어만 지원합니다.' },
    { question: '개인정보 선택은 어디에서 바꾸나요?', answer: '게임 설정(톱니바퀴)의 “Choix des annonces”(광고 선택) 링크를 누르면 법으로 정해진 지역에서 동의 화면을 다시 열 수 있습니다. 음악, 효과음, 진동도 같은 곳에서 설정합니다.' },
  ],
  cta: { title: '첫 곡괭이질이 다가옵니다', body: 'Tréfonds는 iPhone, iPad, Android용으로 준비 중이며 게임은 프랑스어입니다.' },
  meta: { title: 'Tréfonds — 파 내려가는 시카쿠 퍼즐', description: '시카쿠 퍼즐을 풀 때마다 바위층이 하나씩 사라집니다. 곡괭이를 아끼며 광물과 화석을 찾고, 올라갈지 더 팔지 선택하세요. 도움말과 문의.' },
  chips: [],
};

const es: AppCopy = {
  tagline: 'Un puzle Shikaku para excavar',
  headline: { lead: 'Resuelve la cuadrícula y rompe la roca.', highlight: '¿Hasta dónde bajarás?' },
  intro:
    'En Tréfonds, cada capa de roca es una cuadrícula de Shikaku. Divídela en rectángulos, rompe las losas y baja un nivel. El pico se desgasta, la bolsa se llena de minerales y fósiles, y en cada campamento eliges: subir con tus hallazgos o seguir excavando.',
  stats: [
    { value: '24', label: 'hallazgos por recuperar' },
    { value: '3', label: 'grandes fósiles por desenterrar' },
    { value: '5', label: 'picos, del hierro al diamante' },
    { value: '8', label: 'hazañas para decorar el campamento' },
  ],
  sections: [
    {
      id: 'how-it-plays', kicker: 'Cómo se juega', title: 'Un número, un rectángulo',
      items: [
        { title: 'Traza', body: 'Cada número indica cuántas casillas ocupa su losa. Desliza el dedo para trazar un rectángulo que contenga solo ese número y se romperá bajo el pico.' },
        { title: 'Piensa', body: 'Cada cuadrícula tiene una única solución y basta la lógica para encontrarla. Si te equivocas, el juego te muestra qué habría quedado bloqueado.' },
        { title: 'Cuida el pico', body: 'Una losa lo desgasta un poco; un error, mucho más. Si se rompe, pierdes una parte de la bolsa.' },
        { title: 'Elige', body: 'Hay un campamento cada 40 metros: sube con tus hallazgos o continúa por un descenso fácil o difícil.' },
      ],
    },
    { id: 'gallery-device', title: 'De la primera losa al gran fósil' },
    {
      id: 'features', kicker: 'En el juego', title: 'Lo que esconde la roca',
      items: [
        { title: 'Una colección', body: 'Cuarzo, ámbar, amonites, diente de megalodón, meteorito… Cada uno de los 24 hallazgos tiene su ficha, con una curiosidad sobre la naturaleza o la historia.' },
        { title: 'Tres grandes fósiles', body: 'Un ictiosaurio, un plesiosaurio y un pterosaurio duermen bajo las cuadrículas más difíciles.' },
        { title: 'La forja', body: 'Con los minerales que recuperas forjas picos más resistentes para bajar más.' },
        { title: 'El descenso del día', body: 'Cada día, el mismo descenso para todo el mundo: un hallazgo raro por recuperar y un solo intento. Se abre al alcanzar los 40 metros.' },
        { title: 'Tu campamento', body: 'Ocho hazañas, ocho adornos: el campamento se llena con cada descenso.' },
        { title: 'Pintado con gouache', body: 'Colores planos, una música suave y vibraciones, que se desactivan por separado.' },
      ],
    },
    {
      id: 'privacy', kicker: 'Ayuda y privacidad', title: '¿Alguna pregunta? Escríbenos',
      body: 'Para un problema, una idea o una duda, escríbenos a la dirección de abajo e indica tu dispositivo. Tréfonds no pide cuenta y tu progreso se queda en el dispositivo. La conexión solo se usa para los anuncios (Google AdMob).',
    },
    { id: 'faq', kicker: 'Preguntas frecuentes', title: 'Tréfonds, en la práctica' },
  ],
  faq: [
    { question: '¿Qué es Tréfonds?', answer: 'Tréfonds es un juego de lógica para teléfono y tableta, publicado por AppCraft31, un estudio independiente de Toulouse (Francia). Sigue la regla del Shikaku, un puzle japonés: dividir una cuadrícula en rectángulos que contienen un solo número, igual a sus casillas. Cada cuadrícula resuelta es una capa de roca menos. Aparecen minerales y fósiles, el pico se desgasta y en cada campamento eliges entre subir o seguir.' },
    { question: '¿Tréfonds es gratis?', answer: 'Sí. Tréfonds es gratis y no tiene compras integradas. Se financia con publicidad: un vídeo opcional para reparar el pico y, a veces, un anuncio entre dos descensos, nunca durante uno.' },
    { question: '¿Qué pasa cuando se rompe el pico?', answer: 'El descenso termina y pierdes una parte de la bolsa. También puedes reparar el pico una vez por descenso viendo un vídeo. La colección y los picos forjados se conservan.' },
    { question: '¿Se puede jugar a Tréfonds sin conexión?', answer: 'Sí. Se juega sin conexión, también el descenso del día. Solo los anuncios necesitan Internet.' },
    { question: '¿En qué idiomas está disponible Tréfonds?', answer: 'Por ahora, el juego está solo en francés.' },
    { question: '¿Dónde cambio mis opciones de privacidad?', answer: 'En los ajustes del juego (la rueda dentada), el enlace «Choix des annonces» (opciones de anuncios) vuelve a abrir el formulario de consentimiento donde la ley lo prevé. La música, los sonidos y las vibraciones se ajustan en el mismo lugar.' },
  ],
  cta: { title: 'Se acerca el primer golpe de pico', body: 'Tréfonds está en preparación para iPhone, iPad y Android, en francés.' },
  meta: { title: 'Tréfonds — un puzle Shikaku para excavar', description: 'Cada cuadrícula de Shikaku resuelta es una capa de roca menos. Cuida tu pico, encuentra minerales y fósiles, y elige: subir o seguir excavando. Ayuda y contacto.' },
  chips: [],
};

const de: AppCopy = {
  tagline: 'Ein Shikaku-Rätsel zum Graben',
  headline: { lead: 'Löse das Rätsel, brich den Fels.', highlight: 'Wie tief kommst du?' },
  intro:
    'In Tréfonds ist jede Gesteinsschicht ein Shikaku-Rätsel. Teile sie in Rechtecke, zerschlage die Platten und steige eine Ebene tiefer. Die Spitzhacke nutzt sich ab, der Beutel füllt sich mit Mineralien und Fossilien, und in jedem Lager entscheidest du: mit den Funden aufsteigen oder weitergraben.',
  stats: [
    { value: '24', label: 'Funde zum Heraufholen' },
    { value: '3', label: 'große Fossilien zum Freilegen' },
    { value: '5', label: 'Spitzhacken, von Eisen bis Diamant' },
    { value: '8', label: 'Leistungen, die das Lager schmücken' },
  ],
  sections: [
    {
      id: 'how-it-plays', kicker: 'So wird gespielt', title: 'Eine Zahl, ein Rechteck',
      items: [
        { title: 'Zeichnen', body: 'Jede Zahl sagt, wie viele Felder ihre Platte hat. Ziehe mit dem Finger ein Rechteck, das nur diese eine Zahl enthält, und es zerbricht unter der Spitzhacke.' },
        { title: 'Nachdenken', body: 'Jedes Rätsel hat genau eine Lösung, und Logik genügt, um sie zu finden. Bei einem Fehler zeigt dir das Spiel, was blockiert wäre.' },
        { title: 'Spitzhacke schonen', body: 'Eine Platte nutzt sie ein wenig ab, ein Fehler deutlich mehr. Bricht sie, verlierst du einen Teil des Beutels.' },
        { title: 'Entscheiden', body: 'Alle 40 Meter gibt es ein Lager: Steige mit deinen Funden auf oder nimm einen leichten oder schweren Abstieg.' },
      ],
    },
    { id: 'gallery-device', title: 'Von der ersten Platte bis zum großen Fossil' },
    {
      id: 'features', kicker: 'Im Spiel', title: 'Was der Fels verbirgt',
      items: [
        { title: 'Eine Sammlung', body: 'Quarz, Bernstein, Ammonit, Megalodon-Zahn, Meteorit … Jeder der 24 Funde hat eine eigene Karte mit einer Anekdote aus Natur oder Geschichte.' },
        { title: 'Drei große Fossilien', body: 'Ein Ichthyosaurier, ein Plesiosaurier und ein Flugsaurier ruhen unter den schwersten Rätseln.' },
        { title: 'Die Schmiede', body: 'Aus den Mineralien, die du mitbringst, schmiedest du stabilere Spitzhacken und kommst tiefer hinab.' },
        { title: 'Der Abstieg des Tages', body: 'Jeden Tag derselbe Abstieg für alle: ein seltener Fund, den du heraufholen musst, und nur ein Versuch. Er öffnet sich ab 40 Metern Tiefe.' },
        { title: 'Dein Lager', body: 'Acht Leistungen, acht Dekorationen: Mit jedem Abstieg füllt sich das Lager.' },
        { title: 'Mit Gouache gemalt', body: 'Ruhige Farbflächen, sanfte Musik und Vibrationen, die sich einzeln ausschalten lassen.' },
      ],
    },
    {
      id: 'privacy', kicker: 'Hilfe und Datenschutz', title: 'Fragen? Schreib uns',
      body: 'Bei einem Problem, einer Idee oder einer Frage schreib uns an die Adresse unten und nenne dein Gerät. Tréfonds braucht kein Konto, und dein Fortschritt bleibt auf dem Gerät. Die Verbindung dient nur der Werbung (Google AdMob).',
    },
    { id: 'faq', kicker: 'Häufige Fragen', title: 'Tréfonds in der Praxis' },
  ],
  faq: [
    { question: 'Was ist Tréfonds?', answer: 'Tréfonds ist ein Logikspiel für Smartphone und Tablet von AppCraft31, einem unabhängigen Studio aus Toulouse in Frankreich. Es folgt der Regel des japanischen Rätsels Shikaku: Ein Gitter wird in Rechtecke geteilt, die jeweils nur eine Zahl enthalten, und diese entspricht der Anzahl ihrer Felder. Jedes gelöste Rätsel ist eine Gesteinsschicht weniger. Du findest Mineralien und Fossilien, die Spitzhacke nutzt sich ab, und in jedem Lager entscheidest du, ob du aufsteigst oder weitergehst.' },
    { question: 'Ist Tréfonds kostenlos?', answer: 'Ja. Tréfonds ist kostenlos und ohne In-App-Käufe. Es finanziert sich durch Werbung: ein freiwilliges Video, um die Spitzhacke zu reparieren, und manchmal eine Anzeige zwischen zwei Abstiegen, nie während eines Abstiegs.' },
    { question: 'Was passiert, wenn die Spitzhacke bricht?', answer: 'Der Abstieg endet, und du verlierst einen Teil des Beutels. Du kannst die Spitzhacke auch einmal pro Abstieg reparieren, indem du ein Video ansiehst. Deine Sammlung und die geschmiedeten Spitzhacken bleiben erhalten.' },
    { question: 'Kann man Tréfonds offline spielen?', answer: 'Ja. Tréfonds läuft ohne Verbindung, auch der Abstieg des Tages. Nur die Werbung braucht Internet.' },
    { question: 'In welchen Sprachen gibt es Tréfonds?', answer: 'Das Spiel gibt es vorerst nur auf Französisch.' },
    { question: 'Wo ändere ich meine Datenschutzauswahl?', answer: 'In den Einstellungen des Spiels (Zahnrad) öffnet der Link „Choix des annonces“ (Anzeigenauswahl) das Einwilligungsformular erneut, sofern das Gesetz es vorsieht. Musik, Töne und Vibrationen stellst du an derselben Stelle ein.' },
  ],
  cta: { title: 'Der erste Schlag rückt näher', body: 'Tréfonds ist für iPhone, iPad und Android in Vorbereitung, auf Französisch.' },
  meta: { title: 'Tréfonds — ein Shikaku-Rätsel zum Graben', description: 'Jedes gelöste Shikaku-Rätsel ist eine Gesteinsschicht weniger. Schone deine Spitzhacke, finde Mineralien und Fossilien und entscheide: aufsteigen oder weitergraben. Hilfe und Kontakt.' },
  chips: [],
};

export const pageCopy: Partial<Record<Lang, AppCopy>> = { fr, en, ja, ko, es, de };
