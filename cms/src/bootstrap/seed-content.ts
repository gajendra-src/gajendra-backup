// Demo seed content for Landmark Worldwide consolidation prototype.
// All copy is illustrative / NOI-authored for the demo, not Landmark-approved.

import type { UploadedMap } from './uploads';

type Locale = 'en' | 'en-GB' | 'de-DE' | 'pt-BR' | 'ja-JP';

export const SEED_LOCALES: Locale[] = ['en', 'en-GB', 'de-DE', 'pt-BR', 'ja-JP'];

// ---------------------------------------------------------------------------
// Global settings (single type, not localized)
// ---------------------------------------------------------------------------

export const globalSettings = (uploads: UploadedMap) => ({
  brand_statistic_main_figure: '94%',
  brand_statistic_main_description:
    'of Landmark Forum participants report a profound and lasting positive shift in their relationships, work, and view of life.',
  brand_statistic_secondary_figure: '3.5M+',
  brand_statistic_secondary_description:
    'graduates worldwide across 90+ countries since 1991.',
  brand_colours: [
    { name: 'primary', hex: '#1B3A6B', usage_note: 'Headlines, key surfaces' },
    { name: 'accent',  hex: '#C9A961', usage_note: 'CTAs, emphasis' },
    { name: 'surface', hex: '#F7F4EE', usage_note: 'Muted backgrounds' },
  ],
  default_og_image: uploads['og-default'],
  wistia_account_id: 'demo-wistia-account',
  ec_api_base_url: 'https://ec.landmark.local/api',
  ec_api_timeout_ms: 4000,
  search_provider: 'none' as const,
  growthbook_client_key: 'sdk-demo-key',
  vanto_group: {
    headline: 'Vanto Group named one of America\'s Best Management Consulting Firms by Forbes',
    body: 'Landmark\'s organizational consulting arm has been recognized by Forbes for the past 6 years running, working with leaders at Apple, Reebok, Polo Ralph Lauren, NASA, BHP Billiton and many more.',
  },
});

// ---------------------------------------------------------------------------
// Lead form configs (not localized)
// ---------------------------------------------------------------------------

export const leadFormConfigs = [
  {
    name: 'default',
    include_name: true,
    include_email: true,
    include_phone: true,
    include_country: false,
    include_timezone: false,
    include_interests: true,
    interest_options: [
      { value: 'research',  label_i18n_key: 'leadform.interest.research' },
      { value: 'brochure',  label_i18n_key: 'leadform.interest.brochure' },
      { value: 'syllabus',  label_i18n_key: 'leadform.interest.syllabus' },
    ],
    include_custom_message: false,
    require_phone: false,
    require_country: false,
  },
  {
    name: 'coaching',
    include_name: true,
    include_email: true,
    include_phone: true,
    include_country: true,
    include_timezone: true,
    include_interests: false,
    include_custom_message: true,
    require_phone: true,
    require_country: true,
  },
];

// ---------------------------------------------------------------------------
// Coaches (localized title/bio; name not localized)
// ---------------------------------------------------------------------------

type CoachI18n = Partial<Record<Locale, { title: string; bio: string }>>;

interface CoachSeed {
  name: string;
  slug: string;
  timezone: string;
  photoKey: string; // key in uploads map
  i18n: CoachI18n;
}

export const coaches: CoachSeed[] = [
  {
    name: 'Eleanor Park',
    slug: 'eleanor-park',
    timezone: 'America/Los_Angeles',
    photoKey: 'coach-1',
    i18n: {
      'en':    { title: 'Senior Coach',   bio: 'Eleanor has guided over 1,200 clients through transformational coaching engagements across executive, creative, and educational leadership contexts.' },
      'en-GB': { title: 'Senior Coach',   bio: 'Eleanor has guided over 1,200 clients through transformational coaching engagements across executive, creative, and educational leadership contexts.' },
      'de-DE': { title: 'Senior Coach',   bio: 'Eleanor hat über 1.200 Klienten durch transformative Coaching-Prozesse begleitet — im Führungs-, Kreativ- und Bildungskontext.' },
      'pt-BR': { title: 'Coach Sênior',   bio: 'Eleanor já guiou mais de 1.200 clientes em processos de coaching transformacional nas áreas executiva, criativa e educacional.' },
      'ja-JP': { title: 'シニアコーチ',     bio: 'エレノアは、エグゼクティブ、クリエイティブ、教育リーダーシップの分野で1,200名以上のクライアントを変革的なコーチングで導いてきました。' },
    },
  },
  {
    name: 'Rafael Moreno',
    slug: 'rafael-moreno',
    timezone: 'America/Sao_Paulo',
    photoKey: 'coach-2',
    i18n: {
      'en':    { title: 'Lead Coach', bio: 'Rafael specializes in working with founders and team leaders navigating high-growth transitions. Based in São Paulo, available globally.' },
      'en-GB': { title: 'Lead Coach', bio: 'Rafael specialises in working with founders and team leaders navigating high-growth transitions. Based in São Paulo, available globally.' },
      'de-DE': { title: 'Leitender Coach', bio: 'Rafael ist auf die Arbeit mit Gründern und Teamleitern in Wachstumsphasen spezialisiert. Mit Sitz in São Paulo, weltweit verfügbar.' },
      'pt-BR': { title: 'Coach Líder',     bio: 'Rafael é especializado em trabalhar com fundadores e líderes de equipe em transições de alto crescimento. Baseado em São Paulo, atende globalmente.' },
      'ja-JP': { title: 'リードコーチ',    bio: 'ラファエルは、急成長期にある創業者やチームリーダーとの協働を専門としています。サンパウロ拠点、グローバル対応。' },
    },
  },
  {
    name: 'Aiko Watanabe',
    slug: 'aiko-watanabe',
    timezone: 'Asia/Tokyo',
    photoKey: 'coach-3',
    i18n: {
      'en':    { title: 'Senior Coach', bio: 'Aiko brings two decades of experience coaching senior leaders in Japan and across Asia-Pacific, with a particular focus on cross-cultural leadership transitions.' },
      'en-GB': { title: 'Senior Coach', bio: 'Aiko brings two decades of experience coaching senior leaders in Japan and across Asia-Pacific, with a particular focus on cross-cultural leadership transitions.' },
      'de-DE': { title: 'Senior Coach', bio: 'Aiko verfügt über zwei Jahrzehnte Erfahrung im Coaching von Führungskräften in Japan und im Raum Asien-Pazifik, mit Schwerpunkt auf interkulturellen Führungsübergängen.' },
      'pt-BR': { title: 'Coach Sênior', bio: 'Aiko traz duas décadas de experiência em coaching de líderes seniores no Japão e na Ásia-Pacífico, com foco especial em transições de liderança interculturais.' },
      'ja-JP': { title: 'シニアコーチ',  bio: '愛子は、日本およびアジア太平洋地域の上級リーダー向けに20年にわたるコーチング経験を持ち、特に異文化リーダーシップ移行を専門としています。' },
    },
  },
];

// ---------------------------------------------------------------------------
// Programs (3, all localized)
// ---------------------------------------------------------------------------

type ProgramCategory = 'forum' | 'advanced' | 'coaching';

type ProgramI18n = Record<Locale, {
  title: string;
  slug: string;
  summary: string;
  description: string;
  duration_text: string;
  outcomes: string[];
}>;

interface ProgramSeed {
  category: ProgramCategory;
  ec_program_id: string;
  heroKey: string;
  hasCoaches: boolean;
  pricing?: { amount: number; currency: 'USD'; period: 'package'; package_session_count: number; fine_print: string };
  i18n: ProgramI18n;
}

export const programs: ProgramSeed[] = [
  {
    category: 'forum',
    ec_program_id: 'EC-FORUM-001',
    heroKey: 'program-forum',
    hasCoaches: false,
    i18n: {
      'en': {
        title: 'The Landmark Forum',
        slug: 'the-landmark-forum',
        summary: 'The transformational programme at the heart of Landmark\'s offering. Three days that change everything.',
        description: 'The Landmark Forum is the cornerstone of our programs — three intensive days that produce a profound transformation in the quality of your life. You leave with an immediate shift in how you experience yourself, your relationships, your work, and your future.',
        duration_text: '3 days plus one evening session — 9am to 10pm',
        outcomes: [
          'A new freedom in your relationships with family, friends, and colleagues',
          'A clear sense of what genuinely matters to you and the power to act on it',
          'The ability to be fully self-expressed in any conversation',
          'Confidence in dealing with the unknown and uncertain',
        ],
      },
      'en-GB': {
        title: 'The Landmark Forum',
        slug: 'the-landmark-forum',
        summary: 'The transformational programme at the heart of Landmark\'s offering. Three days that change everything.',
        description: 'The Landmark Forum is the cornerstone of our programmes — three intensive days that produce a profound transformation in the quality of your life. You leave with an immediate shift in how you experience yourself, your relationships, your work, and your future.',
        duration_text: '3 days plus one evening session — 9am to 10pm',
        outcomes: [
          'A new freedom in your relationships with family, friends, and colleagues',
          'A clear sense of what genuinely matters to you and the power to act on it',
          'The ability to be fully self-expressed in any conversation',
          'Confidence in dealing with the unknown and uncertain',
        ],
      },
      'de-DE': {
        title: 'Das Landmark Forum',
        slug: 'das-landmark-forum',
        summary: 'Das transformative Programm im Zentrum des Landmark-Angebots. Drei Tage, die alles verändern.',
        description: 'Das Landmark Forum ist der Eckpfeiler unserer Programme — drei intensive Tage, die eine tiefgreifende Veränderung der Qualität Ihres Lebens bewirken. Sie gehen mit einer sofortigen Verschiebung in der Art und Weise, wie Sie sich selbst, Ihre Beziehungen, Ihre Arbeit und Ihre Zukunft erleben.',
        duration_text: '3 Tage plus eine Abendsitzung — 9 bis 22 Uhr',
        outcomes: [
          'Eine neue Freiheit in Ihren Beziehungen zu Familie, Freunden und Kollegen',
          'Ein klares Gespür dafür, was Ihnen wirklich wichtig ist — und die Kraft, danach zu handeln',
          'Die Fähigkeit, sich in jedem Gespräch voll und ganz auszudrücken',
          'Zuversicht im Umgang mit dem Unbekannten und Ungewissen',
        ],
      },
      'pt-BR': {
        title: 'O Fórum Landmark',
        slug: 'o-forum-landmark',
        summary: 'O programa transformacional no coração da oferta da Landmark. Três dias que mudam tudo.',
        description: 'O Fórum Landmark é a base de nossos programas — três dias intensivos que produzem uma transformação profunda na qualidade da sua vida. Você sai com uma mudança imediata na forma como vivencia a si mesmo, seus relacionamentos, seu trabalho e seu futuro.',
        duration_text: '3 dias mais uma sessão noturna — 9h às 22h',
        outcomes: [
          'Uma nova liberdade em seus relacionamentos com família, amigos e colegas',
          'Uma noção clara do que realmente importa para você e o poder de agir sobre isso',
          'A capacidade de se expressar plenamente em qualquer conversa',
          'Confiança para lidar com o desconhecido e o incerto',
        ],
      },
      'ja-JP': {
        title: 'ランドマーク・フォーラム',
        slug: 'landmark-forum-ja',
        summary: 'ランドマークの中核となる変革プログラム。すべてを変える3日間。',
        description: 'ランドマーク・フォーラムは、私たちのプログラムの礎です。3日間の集中セッションが、あなたの人生の質に深い変容をもたらします。自分自身、人間関係、仕事、そして未来の感じ方が、その場で変わります。',
        duration_text: '3日間 + 1晩のセッション — 午前9時から午後10時',
        outcomes: [
          '家族、友人、同僚との関係における新しい自由',
          '本当に大切なことを明確に把握し、それに基づいて行動する力',
          'どんな会話でも自分自身を完全に表現する能力',
          '未知や不確実性に対する自信',
        ],
      },
    },
  },
  {
    category: 'advanced',
    ec_program_id: 'EC-ADV-002',
    heroKey: 'program-advanced',
    hasCoaches: false,
    i18n: {
      'en': {
        title: 'Advanced Course',
        slug: 'advanced-course',
        summary: 'A five-day intensive that builds on the Landmark Forum, opening new dimensions of self-expression and possibility.',
        description: 'Where the Landmark Forum introduces a new way of being, the Advanced Course extends it — five days of deep work that bring forth a way of living that\'s an extraordinary expression of who you are. Available to Landmark Forum graduates.',
        duration_text: '5 days — 9am to 10pm',
        outcomes: [
          'The freedom to invent who you are in any situation',
          'A leap in the ability to produce results that matter to you',
          'The capacity to bring out the best in others',
          'Direct access to what is most meaningful in your life',
        ],
      },
      'en-GB': {
        title: 'Advanced Course',
        slug: 'advanced-course',
        summary: 'A five-day intensive that builds on the Landmark Forum, opening new dimensions of self-expression and possibility.',
        description: 'Where the Landmark Forum introduces a new way of being, the Advanced Course extends it — five days of deep work that bring forth a way of living that\'s an extraordinary expression of who you are. Available to Landmark Forum graduates.',
        duration_text: '5 days — 9am to 10pm',
        outcomes: [
          'The freedom to invent who you are in any situation',
          'A leap in the ability to produce results that matter to you',
          'The capacity to bring out the best in others',
          'Direct access to what is most meaningful in your life',
        ],
      },
      'de-DE': {
        title: 'Fortgeschrittenenkurs',
        slug: 'fortgeschrittenenkurs',
        summary: 'Ein fünftägiger Intensivkurs, der auf dem Landmark Forum aufbaut und neue Dimensionen des Selbstausdrucks öffnet.',
        description: 'Während das Landmark Forum eine neue Art zu sein vermittelt, erweitert der Fortgeschrittenenkurs diese — fünf Tage tiefer Arbeit, die eine Lebensweise hervorbringen, die ein außergewöhnlicher Ausdruck dessen ist, wer Sie sind. Verfügbar für Landmark Forum-Absolventen.',
        duration_text: '5 Tage — 9 bis 22 Uhr',
        outcomes: [
          'Die Freiheit, in jeder Situation neu zu erfinden, wer Sie sind',
          'Ein Sprung in der Fähigkeit, Ergebnisse zu erzielen, die Ihnen wichtig sind',
          'Die Fähigkeit, das Beste in anderen hervorzubringen',
          'Direkter Zugang zu dem, was in Ihrem Leben am bedeutsamsten ist',
        ],
      },
      'pt-BR': {
        title: 'Curso Avançado',
        slug: 'curso-avancado',
        summary: 'Um intensivo de cinco dias que constrói sobre o Fórum Landmark, abrindo novas dimensões de auto-expressão e possibilidade.',
        description: 'Onde o Fórum Landmark introduz uma nova forma de ser, o Curso Avançado a estende — cinco dias de trabalho profundo que trazem à tona um modo de viver que é uma expressão extraordinária de quem você é. Disponível para graduados do Fórum Landmark.',
        duration_text: '5 dias — 9h às 22h',
        outcomes: [
          'A liberdade de inventar quem você é em qualquer situação',
          'Um salto na capacidade de produzir resultados que importam para você',
          'A capacidade de trazer à tona o melhor nos outros',
          'Acesso direto ao que é mais significativo em sua vida',
        ],
      },
      'ja-JP': {
        title: 'アドバンスト・コース',
        slug: 'advanced-course-ja',
        summary: 'ランドマーク・フォーラムを基盤とする5日間の集中講座。自己表現と可能性の新たな次元を開きます。',
        description: 'ランドマーク・フォーラムが新しい在り方を紹介するなら、アドバンスト・コースはそれを拡張します。5日間の深いワークによって、あなたが何者であるかの非凡な表現としての生き方が立ち上がります。ランドマーク・フォーラム修了者向け。',
        duration_text: '5日間 — 午前9時から午後10時',
        outcomes: [
          'どんな状況でも自分を新たに創造する自由',
          '大切な成果を生み出す能力の飛躍的向上',
          '他者の最良を引き出す力',
          '人生において最も意味のあるものへの直接的なアクセス',
        ],
      },
    },
  },
  {
    category: 'coaching',
    ec_program_id: 'EC-COACH-003',
    heroKey: 'program-coaching',
    hasCoaches: true,
    pricing: { amount: 3400, currency: 'USD', period: 'package', package_session_count: 10, fine_print: 'Includes 10 sessions over 4 months. Currency varies by region.' },
    i18n: {
      'en': {
        title: 'Personal Coaching',
        slug: 'personal-coaching',
        summary: 'One-on-one coaching with a certified Landmark coach, focused on the results you want to produce.',
        description: 'Personal Coaching is a sustained one-on-one engagement with a certified Landmark coach. Each program is shaped around what matters most to you — a transition, a specific project, a leadership challenge. Sessions are 60 minutes, weekly or fortnightly, delivered by phone or video.',
        duration_text: '10 sessions over 4 months — 60 minutes each',
        outcomes: [
          'Sustained progress on the goals that matter most to you',
          'Tools and frameworks you can apply for the rest of your life',
          'A confidential thinking partner for your most difficult decisions',
          'Measurable results in the areas you choose to work on',
        ],
      },
      'en-GB': {
        title: 'Personal Coaching',
        slug: 'personal-coaching',
        summary: 'One-to-one coaching with a certified Landmark coach, focused on the results you want to produce.',
        description: 'Personal Coaching is a sustained one-to-one engagement with a certified Landmark coach. Each programme is shaped around what matters most to you — a transition, a specific project, a leadership challenge. Sessions are 60 minutes, weekly or fortnightly, delivered by phone or video.',
        duration_text: '10 sessions over 4 months — 60 minutes each',
        outcomes: [
          'Sustained progress on the goals that matter most to you',
          'Tools and frameworks you can apply for the rest of your life',
          'A confidential thinking partner for your most difficult decisions',
          'Measurable results in the areas you choose to work on',
        ],
      },
      'de-DE': {
        title: 'Persönliches Coaching',
        slug: 'persoenliches-coaching',
        summary: 'Einzelcoaching mit einem zertifizierten Landmark-Coach, fokussiert auf die Ergebnisse, die Sie erzielen möchten.',
        description: 'Persönliches Coaching ist ein nachhaltiges Einzelengagement mit einem zertifizierten Landmark-Coach. Jedes Programm wird um das geformt, was Ihnen am wichtigsten ist — ein Übergang, ein bestimmtes Projekt, eine Führungsherausforderung. Die Sitzungen dauern 60 Minuten, wöchentlich oder vierzehntäglich, telefonisch oder per Video.',
        duration_text: '10 Sitzungen über 4 Monate — je 60 Minuten',
        outcomes: [
          'Nachhaltige Fortschritte bei den Zielen, die Ihnen am wichtigsten sind',
          'Werkzeuge und Rahmenkonzepte, die Sie ein Leben lang anwenden können',
          'Ein vertraulicher Denkpartner für Ihre schwierigsten Entscheidungen',
          'Messbare Ergebnisse in den von Ihnen gewählten Bereichen',
        ],
      },
      'pt-BR': {
        title: 'Coaching Pessoal',
        slug: 'coaching-pessoal',
        summary: 'Coaching individual com um coach certificado Landmark, focado nos resultados que você quer produzir.',
        description: 'O Coaching Pessoal é um engajamento individual sustentado com um coach certificado Landmark. Cada programa é moldado em torno do que mais importa para você — uma transição, um projeto específico, um desafio de liderança. As sessões duram 60 minutos, semanais ou quinzenais, por telefone ou vídeo.',
        duration_text: '10 sessões em 4 meses — 60 minutos cada',
        outcomes: [
          'Progresso sustentado nas metas que mais importam para você',
          'Ferramentas e estruturas que você pode aplicar pelo resto da vida',
          'Um parceiro de pensamento confidencial para suas decisões mais difíceis',
          'Resultados mensuráveis nas áreas que você escolher trabalhar',
        ],
      },
      'ja-JP': {
        title: 'パーソナル・コーチング',
        slug: 'personal-coaching-ja',
        summary: '認定ランドマーク・コーチによる1対1のコーチング。あなたが生み出したい成果に焦点を当てます。',
        description: 'パーソナル・コーチングは、認定ランドマーク・コーチとの持続的な1対1の関わりです。各プログラムは、あなたにとって最も重要なこと—移行期、特定のプロジェクト、リーダーシップの課題—を中心に形作られます。セッションは60分、週次または隔週で、電話またはビデオで実施されます。',
        duration_text: '4ヶ月で10セッション — 各60分',
        outcomes: [
          'あなたにとって最も重要な目標における持続的な進歩',
          '生涯にわたって応用できるツールとフレームワーク',
          '最も困難な決断のための機密性の高い思考パートナー',
          'あなたが選んだ領域での測定可能な成果',
        ],
      },
    },
  },
];

// ---------------------------------------------------------------------------
// Testimonials (4, localized)
// ---------------------------------------------------------------------------

interface TestimonialSeed {
  attribution_name: string;
  source_locale: Locale;
  featured: boolean;
  portraitKey: string;
  i18n: Record<Locale, { quote: string; attribution_title: string; attribution_location: string }>;
}

export const testimonials: TestimonialSeed[] = [
  {
    attribution_name: 'Sarah Chen',
    source_locale: 'en',
    featured: true,
    portraitKey: 'testimonial-1',
    i18n: {
      'en':    { quote: 'The Landmark Forum gave me a completely new relationship with my work and my family. The shifts are real and they last.',                                 attribution_title: 'Senior Product Manager', attribution_location: 'San Francisco, USA' },
      'en-GB': { quote: 'The Landmark Forum gave me a completely new relationship with my work and my family. The shifts are real and they last.',                                 attribution_title: 'Senior Product Manager', attribution_location: 'San Francisco, USA' },
      'de-DE': { quote: 'Das Landmark Forum hat mir eine völlig neue Beziehung zu meiner Arbeit und meiner Familie gegeben. Die Veränderungen sind real und sie halten an.',     attribution_title: 'Senior Produktmanagerin', attribution_location: 'San Francisco, USA' },
      'pt-BR': { quote: 'O Fórum Landmark me deu uma relação completamente nova com meu trabalho e minha família. As mudanças são reais e elas duram.',                          attribution_title: 'Gerente de Produto Sênior', attribution_location: 'São Francisco, EUA' },
      'ja-JP': { quote: 'ランドマーク・フォーラムは、仕事と家族との関係を完全に新しいものにしてくれました。変化は本物で、続いています。',                                                                    attribution_title: 'シニア・プロダクトマネージャー', attribution_location: 'サンフランシスコ、米国' },
    },
  },
  {
    attribution_name: 'Marcus Bauer',
    source_locale: 'de-DE',
    featured: true,
    portraitKey: 'testimonial-2',
    i18n: {
      'en':    { quote: 'After fifteen years of being stuck in the same patterns, three days at Landmark opened up possibilities I couldn\'t see before.', attribution_title: 'Engineering Lead', attribution_location: 'Berlin, Germany' },
      'en-GB': { quote: 'After fifteen years of being stuck in the same patterns, three days at Landmark opened up possibilities I couldn\'t see before.', attribution_title: 'Engineering Lead', attribution_location: 'Berlin, Germany' },
      'de-DE': { quote: 'Nach fünfzehn Jahren in denselben Mustern eröffneten mir drei Tage bei Landmark Möglichkeiten, die ich vorher nicht sehen konnte.', attribution_title: 'Engineering Lead', attribution_location: 'Berlin, Deutschland' },
      'pt-BR': { quote: 'Depois de quinze anos preso nos mesmos padrões, três dias na Landmark abriram possibilidades que eu não conseguia enxergar antes.', attribution_title: 'Líder de Engenharia', attribution_location: 'Berlim, Alemanha' },
      'ja-JP': { quote: '15年間同じパターンに囚われていた私に、ランドマークでの3日間は、これまで見えなかった可能性を開いてくれました。',                                attribution_title: 'エンジニアリング・リード', attribution_location: 'ベルリン、ドイツ' },
    },
  },
  {
    attribution_name: 'Yuki Tanaka',
    source_locale: 'ja-JP',
    featured: true,
    portraitKey: 'testimonial-3',
    i18n: {
      'en':    { quote: 'What I learned at Landmark continues to inform every decision I make as a leader. I send my entire team.', attribution_title: 'Founder & CEO', attribution_location: 'Tokyo, Japan' },
      'en-GB': { quote: 'What I learned at Landmark continues to inform every decision I make as a leader. I send my entire team.', attribution_title: 'Founder & CEO', attribution_location: 'Tokyo, Japan' },
      'de-DE': { quote: 'Was ich bei Landmark gelernt habe, beeinflusst jede Entscheidung, die ich als Führungskraft treffe. Ich schicke mein gesamtes Team.', attribution_title: 'Gründerin & CEO', attribution_location: 'Tokio, Japan' },
      'pt-BR': { quote: 'O que aprendi na Landmark continua a informar cada decisão que tomo como líder. Eu mando toda a minha equipe.', attribution_title: 'Fundadora e CEO', attribution_location: 'Tóquio, Japão' },
      'ja-JP': { quote: 'ランドマークで学んだことは、リーダーとしての私のすべての決断に影響を与え続けています。チーム全員を参加させています。', attribution_title: '創業者兼CEO', attribution_location: '東京、日本' },
    },
  },
  {
    attribution_name: 'Mariana Costa',
    source_locale: 'pt-BR',
    featured: false,
    portraitKey: 'testimonial-4',
    i18n: {
      'en':    { quote: 'The Forum is the most concentrated three days of my life. I came home different — my husband and my kids noticed immediately.', attribution_title: 'School Director', attribution_location: 'São Paulo, Brazil' },
      'en-GB': { quote: 'The Forum is the most concentrated three days of my life. I came home different — my husband and my children noticed immediately.', attribution_title: 'School Director', attribution_location: 'São Paulo, Brazil' },
      'de-DE': { quote: 'Das Forum sind die intensivsten drei Tage meines Lebens. Ich kam anders nach Hause — mein Mann und meine Kinder haben es sofort bemerkt.', attribution_title: 'Schuldirektorin', attribution_location: 'São Paulo, Brasilien' },
      'pt-BR': { quote: 'O Fórum é os três dias mais concentrados da minha vida. Voltei para casa diferente — meu marido e meus filhos perceberam imediatamente.', attribution_title: 'Diretora de Escola', attribution_location: 'São Paulo, Brasil' },
      'ja-JP': { quote: 'フォーラムは私の人生で最も濃密な3日間でした。家に帰ったら別人になっていて、夫と子供たちはすぐに気づきました。', attribution_title: '学校長', attribution_location: 'サンパウロ、ブラジル' },
    },
  },
];

// ---------------------------------------------------------------------------
// Homepage content per locale
// ---------------------------------------------------------------------------

export const homepageContent: Record<Locale, {
  title: string;
  hero_eyebrow: string;
  hero_headline: string;
  hero_subheading: string;
  hero_primary_cta: string;
  hero_secondary_cta: string;
  pillars_heading: string;
  pillars: Array<{ heading: string; description: string }>;
  programs_heading: string;
  programs_intro: string;
  testimonials_heading: string;
  cta_heading: string;
  cta_subheading: string;
  cta_button: string;
  stat_main_description: string;
  stat_secondary_description: string;
  /** Optional per-locale hero video. iframe_url for Vimeo/YouTube embeds, mp4_url for direct video files. */
  hero_video?: { iframe_url?: string; mp4_url?: string; title?: string };
  /** Optional per-locale hero image key (from cms/data/seed-images/). Falls back to 'hero-home'. */
  hero_image_key?: string;
  /** Feature panel content (Forum marquee panel below hero) per locale. */
  feature_overlay_title: string;
  feature_overlay_tagline: string;
  feature_overlay_cta: string;
  feature_body: string;
  feature_primary_cta: string;
  feature_secondary_cta: string;
  meta_title: string;
  meta_description: string;
}> = {
  'en': {
    title: 'Home',
    // Hero matches live landmarkworldwide.com — large white uppercase H1
    // ("FREEDOM & PEACE OF MIND") centered over the hero video; no eyebrow
    // or subhead on the homepage.
    hero_eyebrow: '',
    hero_headline: 'Freedom & Peace of Mind',
    hero_subheading: '',
    hero_primary_cta: 'Discover The Forum',
    hero_secondary_cta: 'Free Introduction',
    // pillars_heading deliberately blank — live landmarkworldwide.com shows
    // the 3 cards directly with no heading above them.
    pillars_heading: '',
    pillars: [
      {
        heading: 'Global Leader',
        description:
          'Landmark is an internationally recognized personal and professional growth, training, and development company with a community of more than 3.5 million graduates.',
      },
      {
        heading: 'Leading-Edge Methodology',
        description:
          "Landmark's industry-leading approach enables people to both produce extraordinary results and enhance the quality of their lives through Landmark's proprietary technology.",
      },
      {
        heading: 'Individualized Impact',
        description:
          'Designed to make a unique difference for each participant, independent surveys show "<em>94% of participants agree The Forum made a profound and lasting difference in their lives.</em>"',
      },
    ],
    programs_heading: 'Our Programs',
    programs_intro: 'A structured curriculum that meets you where you are and takes you further than you knew was possible.',
    testimonials_heading: 'What graduates say',
    cta_heading: 'See what\'s possible',
    cta_subheading: 'Attend a free introduction in your city or online. No commitment required.',
    cta_button: 'Find an Introduction',
    stat_main_description: 'of Landmark Forum participants report a profound and lasting positive shift in their relationships, work, and view of life.',
    stat_secondary_description: 'graduates worldwide across 90+ countries since 1991.',
    hero_video: {
      iframe_url: 'https://player.vimeo.com/video/876515587?muted=1&autoplay=1&controls=0&loop=1&app_id=122963',
      title: 'US homepage hero video',
    },
    feature_overlay_title: 'The Forum',
    feature_overlay_tagline: 'An experience like no other.',
    feature_overlay_cta: 'Hear What People Say',
    feature_body: 'The Forum dramatically elevates your effectiveness in those areas of life that are most important to you and, at the same time, dramatically improves your overall quality of life. Not your typical course or lecture, The Forum uses some of the most respected and cutting-edge thinking and methodologies in the industry — resulting in unimaginable breakthrough results in just three days.',
    feature_primary_cta: 'Learn more about The Forum',
    feature_secondary_cta: 'Watch an Interactive Introduction',
    meta_title: 'Landmark Worldwide — Personal & Professional Development',
    meta_description: 'For over 30 years, Landmark has provided people with extraordinary results in their relationships, work, and quality of life. 3.5M+ graduates worldwide.',
  },
  'en-GB': {
    title: 'Home',
    hero_eyebrow: 'Since 1991 · 3.5 million graduates · 90+ countries',
    hero_headline: 'Create the future you didn\'t think was possible',
    hero_subheading: 'For over thirty years, Landmark\'s programmes have provided people with extraordinary results in their relationships, work, and quality of life.',
    hero_primary_cta: 'Explore The Landmark Forum',
    hero_secondary_cta: 'Free Introduction',
    pillars_heading: 'Why Landmark',
    pillars: [
      { heading: 'A Global Leader',  description: 'Three and a half million graduates across 90+ countries — the most widely-attended personal development programme in the world.' },
      { heading: 'A Distinct Methodology', description: 'A rigorous, dialogue-based approach. Not theory, not therapy — direct, immediately applicable transformation.' },
      { heading: 'Individualised Impact',  description: 'Results are personal. Whatever matters most to you — relationships, career, creative work — becomes the territory of the work.' },
    ],
    programs_heading: 'Our Programmes',
    programs_intro: 'A structured curriculum that meets you where you are and takes you further than you knew was possible.',
    testimonials_heading: 'What graduates say',
    cta_heading: 'See what\'s possible',
    cta_subheading: 'Attend a free introduction in your city or online. No commitment required.',
    cta_button: 'Find an Introduction',
    stat_main_description: 'of Landmark Forum participants report a profound and lasting positive shift in their relationships, work, and view of life.',
    stat_secondary_description: 'graduates worldwide across 90+ countries since 1991.',
    hero_image_key: 'hero-home-en-GB',
    feature_overlay_title: 'The Forum',
    feature_overlay_tagline: 'An experience like no other.',
    feature_overlay_cta: 'Hear What People Say',
    feature_body: 'The Forum dramatically elevates your effectiveness in those areas of life that are most important to you and, at the same time, dramatically improves your overall quality of life. Not your typical course or lecture, The Forum uses some of the most respected and cutting-edge thinking and methodologies in the industry — resulting in unimaginable breakthrough results in just three days.',
    feature_primary_cta: 'Learn more about The Forum',
    feature_secondary_cta: 'Watch an Interactive Introduction',
    meta_title: 'Landmark Worldwide UK — Personal & Professional Development',
    meta_description: 'For over 30 years, Landmark has provided people with extraordinary results in their relationships, work, and quality of life. 3.5M+ graduates worldwide.',
  },
  'de-DE': {
    title: 'Startseite',
    hero_eyebrow: 'Seit 1991 · 3,5 Millionen Absolventen · 90+ Länder',
    hero_headline: 'Erschaffen Sie die Zukunft, die Sie nicht für möglich hielten',
    hero_subheading: 'Seit über dreißig Jahren bieten die Programme von Landmark Menschen außergewöhnliche Ergebnisse in ihren Beziehungen, ihrer Arbeit und ihrer Lebensqualität.',
    hero_primary_cta: 'Das Landmark Forum entdecken',
    hero_secondary_cta: 'Kostenlose Einführung',
    pillars_heading: 'Warum Landmark',
    pillars: [
      { heading: 'Ein globaler Marktführer',  description: '3,5 Millionen Absolventen in über 90 Ländern — das weltweit am häufigsten besuchte Programm zur persönlichen Entwicklung.' },
      { heading: 'Eine eigenständige Methodik', description: 'Ein strenger, dialogbasierter Ansatz. Keine Theorie, keine Therapie — direkte, sofort anwendbare Transformation.' },
      { heading: 'Individualisierte Wirkung',   description: 'Die Ergebnisse sind persönlich. Was Ihnen am wichtigsten ist — Beziehungen, Karriere, kreative Arbeit — wird zum Gebiet der Arbeit.' },
    ],
    programs_heading: 'Unsere Programme',
    programs_intro: 'Ein strukturiertes Curriculum, das Sie dort abholt, wo Sie stehen, und Sie weiter bringt, als Sie für möglich hielten.',
    testimonials_heading: 'Stimmen der Absolventen',
    cta_heading: 'Sehen Sie, was möglich ist',
    cta_subheading: 'Besuchen Sie eine kostenlose Einführung in Ihrer Stadt oder online. Keine Verpflichtung erforderlich.',
    cta_button: 'Einführung finden',
    stat_main_description: 'der Landmark Forum-Teilnehmer berichten von einer tiefgreifenden und dauerhaften positiven Veränderung in ihren Beziehungen, ihrer Arbeit und ihrer Lebensanschauung.',
    stat_secondary_description: 'Absolventen weltweit in über 90 Ländern seit 1991.',
    hero_image_key: 'hero-home-de-DE',
    feature_overlay_title: 'Das Forum',
    feature_overlay_tagline: 'Eine Erfahrung wie keine andere.',
    feature_overlay_cta: 'Stimmen hören',
    feature_body: 'Das Forum hebt Ihre Wirksamkeit in den wichtigsten Bereichen Ihres Lebens dramatisch an und verbessert gleichzeitig Ihre Lebensqualität insgesamt. Kein typischer Kurs oder Vortrag — Das Forum nutzt einige der angesehensten und modernsten Denkansätze und Methodologien der Branche und führt in nur drei Tagen zu kaum vorstellbaren Durchbrüchen.',
    feature_primary_cta: 'Mehr über Das Forum erfahren',
    feature_secondary_cta: 'Interaktive Einführung ansehen',
    meta_title: 'Landmark Worldwide Deutschland — Persönliche & berufliche Entwicklung',
    meta_description: 'Seit über 30 Jahren bietet Landmark Menschen außergewöhnliche Ergebnisse in Beziehungen, Arbeit und Lebensqualität. 3,5 Mio.+ Absolventen weltweit.',
  },
  'pt-BR': {
    title: 'Página Inicial',
    hero_eyebrow: 'Desde 1991 · 3,5 milhões de graduados · 90+ países',
    hero_headline: 'Crie o futuro que você não pensava ser possível',
    hero_subheading: 'Por mais de trinta anos, os programas da Landmark proporcionaram às pessoas resultados extraordinários em seus relacionamentos, trabalho e qualidade de vida.',
    hero_primary_cta: 'Conheça o Fórum Landmark',
    hero_secondary_cta: 'Introdução Gratuita',
    pillars_heading: 'Por que Landmark',
    pillars: [
      { heading: 'Um Líder Global',  description: '3,5 milhões de graduados em mais de 90 países — o programa de desenvolvimento pessoal mais frequentado do mundo.' },
      { heading: 'Uma Metodologia Distinta', description: 'Uma abordagem rigorosa baseada em diálogo. Não é teoria, não é terapia — transformação direta e imediatamente aplicável.' },
      { heading: 'Impacto Individualizado',  description: 'Os resultados são pessoais. O que mais importa para você — relacionamentos, carreira, trabalho criativo — torna-se o território do trabalho.' },
    ],
    programs_heading: 'Nossos Programas',
    programs_intro: 'Um currículo estruturado que encontra você onde está e o leva mais longe do que você sabia ser possível.',
    testimonials_heading: 'O que os graduados dizem',
    cta_heading: 'Veja o que é possível',
    cta_subheading: 'Participe de uma introdução gratuita em sua cidade ou online. Sem compromisso.',
    cta_button: 'Encontrar uma Introdução',
    stat_main_description: 'dos participantes do Fórum Landmark relatam uma mudança positiva profunda e duradoura em seus relacionamentos, trabalho e visão de vida.',
    stat_secondary_description: 'graduados em todo o mundo em mais de 90 países desde 1991.',
    hero_image_key: 'hero-home-pt-BR',
    feature_overlay_title: 'O Fórum',
    feature_overlay_tagline: 'Uma experiência como nenhuma outra.',
    feature_overlay_cta: 'Ouça os depoimentos',
    feature_body: 'O Fórum eleva drasticamente sua eficácia nas áreas mais importantes da sua vida e, ao mesmo tempo, melhora drasticamente sua qualidade de vida em geral. Não é um curso ou palestra típica — O Fórum usa algumas das abordagens e metodologias mais respeitadas e inovadoras da indústria, resultando em conquistas inimagináveis em apenas três dias.',
    feature_primary_cta: 'Saiba mais sobre O Fórum',
    feature_secondary_cta: 'Assistir Introdução Interativa',
    meta_title: 'Landmark Worldwide Brasil — Desenvolvimento Pessoal & Profissional',
    meta_description: 'Há mais de 30 anos, a Landmark proporciona às pessoas resultados extraordinários em relacionamentos, trabalho e qualidade de vida. 3,5M+ graduados em todo o mundo.',
  },
  'ja-JP': {
    title: 'ホーム',
    hero_eyebrow: '1991年以来 · 350万人の修了生 · 90カ国以上',
    hero_headline: '可能だと思わなかった未来を創り出す',
    hero_subheading: '30年以上にわたり、ランドマークのプログラムは、人々の人間関係、仕事、生活の質において非凡な成果をもたらしてきました。',
    hero_primary_cta: 'ランドマーク・フォーラムを見る',
    hero_secondary_cta: '無料説明会',
    pillars_heading: 'ランドマークが選ばれる理由',
    pillars: [
      { heading: 'グローバルなリーダー',  description: '90カ国以上で350万人の修了生 — 世界で最も広く参加されているパーソナル・ディベロップメント・プログラム。' },
      { heading: '独自のメソドロジー', description: '対話に基づく厳密なアプローチ。理論でもセラピーでもなく、直接的で即座に応用可能な変容。' },
      { heading: '個別化されたインパクト',  description: '成果は個人的なものです。あなたにとって最も重要なこと — 人間関係、キャリア、創造的な仕事 — がワークの領域となります。' },
    ],
    programs_heading: '私たちのプログラム',
    programs_intro: 'あなたが今いる場所から始めて、可能だと知らなかった先まで連れて行く、構造化されたカリキュラム。',
    testimonials_heading: '修了生の声',
    cta_heading: '何が可能か、見てみましょう',
    cta_subheading: 'あなたの街またはオンラインで、無料説明会にご参加ください。お申し込みは不要です。',
    cta_button: '説明会を探す',
    stat_main_description: 'のランドマーク・フォーラム参加者が、人間関係、仕事、人生観における深く永続的な前向きな変化を報告しています。',
    stat_secondary_description: '1991年以来、90カ国以上で世界中に修了生がいます。',
    hero_image_key: 'hero-home-ja-JP',
    feature_overlay_title: 'フォーラム',
    feature_overlay_tagline: '他にはない体験。',
    feature_overlay_cta: '体験者の声を聞く',
    feature_body: 'フォーラムは、あなたの人生で最も大切な領域における効果を飛躍的に高めると同時に、人生全体の質を劇的に向上させます。典型的な講座や講義ではありません — フォーラムは業界で最も尊敬され、最先端の思考とメソドロジーを用い、わずか3日間で想像を超える成果をもたらします。',
    feature_primary_cta: 'フォーラムについて詳しく見る',
    feature_secondary_cta: 'インタラクティブな紹介動画を見る',
    meta_title: 'ランドマーク・ワールドワイド・ジャパン — パーソナル&プロフェッショナル・ディベロップメント',
    meta_description: '30年以上にわたり、ランドマークは人々の人間関係、仕事、生活の質において非凡な成果をもたらしてきました。世界で350万人以上の修了生。',
  },
};

// ---------------------------------------------------------------------------
// Site navigation per locale
// ---------------------------------------------------------------------------

export const siteNavigation: Record<Locale, {
  header_links: Array<{ label: string; kind: 'internal-page'|'external'|'anchor'; external_url?: string; anchor_id?: string }>;
  header_cta_label: string;
  footer_columns: Array<{ heading: string; links: Array<{ label: string; href: string }> }>;
  footer_legal: Array<{ label: string }>;
  social: Array<{ label: string; url: string }>;
  copyright_text: string;
  language_switcher_label: string;
  regional_phone?: string;
}> = {
  'en': {
    header_links: [
      { label: 'The Landmark Forum', kind: 'anchor', anchor_id: 'programs' },
      { label: 'Advanced Programs',  kind: 'anchor', anchor_id: 'programs' },
      { label: 'Subscription',       kind: 'anchor', anchor_id: 'programs' },
    ],
    header_cta_label: 'Schedule & Register',
    footer_columns: [
      { heading: 'Programs', links: [
        { label: 'The Landmark Forum', href: '/programs/the-landmark-forum' },
        { label: 'Advanced Course',    href: '/programs/advanced-course'    },
        { label: 'Personal Coaching',  href: '/programs/personal-coaching'  },
      ]},
      { heading: 'About', links: [
        { label: 'Our Story',  href: '/about' },
        { label: 'Newsroom',   href: '/newsroom' },
        { label: 'Vanto Group', href: '/vanto' },
        { label: 'Research',   href: '/research' },
      ]},
      { heading: 'Connect', links: [
        { label: 'Contact', href: '/contact' },
        { label: 'Centers', href: '/centers' },
        { label: 'LandmarkConnect', href: 'https://landmarkconnect.com' },
      ]},
    ],
    footer_legal: [
      { label: 'Privacy Policy' },
      { label: 'Terms of Service' },
      { label: 'Cookie Settings' },
    ],
    social: [
      { label: 'LinkedIn',  url: 'https://linkedin.com/company/landmark-worldwide' },
      { label: 'Facebook',  url: 'https://facebook.com/landmarkworldwide' },
      { label: 'YouTube',   url: 'https://youtube.com/landmarkworldwide' },
    ],
    copyright_text: '© 2026 Landmark Worldwide Enterprises, Inc. All rights reserved.',
    language_switcher_label: 'Country / Language',
    regional_phone: '+1 (415) 981-8850',
  },
  'en-GB': {
    header_links: [
      { label: 'Programmes', kind: 'anchor', anchor_id: 'programs' },
      { label: 'Stories',    kind: 'anchor', anchor_id: 'testimonials' },
      { label: 'About',      kind: 'anchor', anchor_id: 'about' },
    ],
    header_cta_label: 'Schedule & Register',
    footer_columns: [
      { heading: 'Programmes', links: [
        { label: 'The Landmark Forum', href: '/programs/the-landmark-forum' },
        { label: 'Advanced Course',    href: '/programs/advanced-course'    },
        { label: 'Personal Coaching',  href: '/programs/personal-coaching'  },
      ]},
      { heading: 'About', links: [
        { label: 'Our Story',  href: '/about' },
        { label: 'Newsroom',   href: '/newsroom' },
        { label: 'Vanto Group', href: '/vanto' },
        { label: 'Research',   href: '/research' },
      ]},
      { heading: 'Connect', links: [
        { label: 'Contact', href: '/contact' },
        { label: 'Centres', href: '/centers' },
        { label: 'LandmarkConnect', href: 'https://landmarkconnect.com' },
      ]},
    ],
    footer_legal: [
      { label: 'Privacy Policy' },
      { label: 'Terms of Service' },
      { label: 'Cookie Settings' },
    ],
    social: [
      { label: 'LinkedIn',  url: 'https://linkedin.com/company/landmark-worldwide' },
      { label: 'Facebook',  url: 'https://facebook.com/landmarkworldwide' },
      { label: 'YouTube',   url: 'https://youtube.com/landmarkworldwide' },
    ],
    copyright_text: '© 2026 Landmark Worldwide Enterprises, Inc. All rights reserved.',
    language_switcher_label: 'Country / Language',
    regional_phone: '+44 20 7559 1234',
  },
  'de-DE': {
    header_links: [
      { label: 'Programme',  kind: 'anchor', anchor_id: 'programs' },
      { label: 'Stimmen',    kind: 'anchor', anchor_id: 'testimonials' },
      { label: 'Über uns',   kind: 'anchor', anchor_id: 'about' },
    ],
    header_cta_label: 'Termine & Anmeldung',
    footer_columns: [
      { heading: 'Programme', links: [
        { label: 'Das Landmark Forum',   href: '/programs/das-landmark-forum' },
        { label: 'Fortgeschrittenenkurs', href: '/programs/fortgeschrittenenkurs' },
        { label: 'Persönliches Coaching', href: '/programs/persoenliches-coaching' },
      ]},
      { heading: 'Über uns', links: [
        { label: 'Unsere Geschichte', href: '/about' },
        { label: 'Newsroom',           href: '/newsroom' },
        { label: 'Vanto Group',        href: '/vanto' },
        { label: 'Forschung',          href: '/research' },
      ]},
      { heading: 'Kontakt', links: [
        { label: 'Kontakt', href: '/contact' },
        { label: 'Zentren', href: '/centers' },
        { label: 'LandmarkConnect', href: 'https://landmarkconnect.com' },
      ]},
    ],
    footer_legal: [
      { label: 'Datenschutz' },
      { label: 'AGB' },
      { label: 'Cookie-Einstellungen' },
    ],
    social: [
      { label: 'LinkedIn',  url: 'https://linkedin.com/company/landmark-worldwide' },
      { label: 'Facebook',  url: 'https://facebook.com/landmarkworldwide' },
      { label: 'YouTube',   url: 'https://youtube.com/landmarkworldwide' },
    ],
    copyright_text: '© 2026 Landmark Worldwide Enterprises, Inc. Alle Rechte vorbehalten.',
    language_switcher_label: 'Land / Sprache',
    regional_phone: '+49 30 1234 5678',
  },
  'pt-BR': {
    header_links: [
      { label: 'Programas',   kind: 'anchor', anchor_id: 'programs' },
      { label: 'Histórias',   kind: 'anchor', anchor_id: 'testimonials' },
      { label: 'Sobre',       kind: 'anchor', anchor_id: 'about' },
    ],
    header_cta_label: 'Datas & Inscrição',
    footer_columns: [
      { heading: 'Programas', links: [
        { label: 'O Fórum Landmark',  href: '/programs/o-forum-landmark' },
        { label: 'Curso Avançado',     href: '/programs/curso-avancado' },
        { label: 'Coaching Pessoal',   href: '/programs/coaching-pessoal' },
      ]},
      { heading: 'Sobre', links: [
        { label: 'Nossa História', href: '/about' },
        { label: 'Notícias',       href: '/newsroom' },
        { label: 'Vanto Group',    href: '/vanto' },
        { label: 'Pesquisa',       href: '/research' },
      ]},
      { heading: 'Conecte-se', links: [
        { label: 'Contato',          href: '/contact' },
        { label: 'Centros',          href: '/centers' },
        { label: 'LandmarkConnect',  href: 'https://landmarkconnect.com' },
      ]},
    ],
    footer_legal: [
      { label: 'Política de Privacidade' },
      { label: 'Termos de Uso' },
      { label: 'Configurações de Cookies' },
    ],
    social: [
      { label: 'LinkedIn',  url: 'https://linkedin.com/company/landmark-worldwide' },
      { label: 'Facebook',  url: 'https://facebook.com/landmarkworldwide' },
      { label: 'YouTube',   url: 'https://youtube.com/landmarkworldwide' },
    ],
    copyright_text: '© 2026 Landmark Worldwide Enterprises, Inc. Todos os direitos reservados.',
    language_switcher_label: 'País / Idioma',
    regional_phone: '+55 11 3456 7890',
  },
  'ja-JP': {
    header_links: [
      { label: 'プログラム', kind: 'anchor', anchor_id: 'programs' },
      { label: '体験談',     kind: 'anchor', anchor_id: 'testimonials' },
      { label: '会社概要',   kind: 'anchor', anchor_id: 'about' },
    ],
    header_cta_label: '日程と登録',
    footer_columns: [
      { heading: 'プログラム', links: [
        { label: 'ランドマーク・フォーラム', href: '/programs/landmark-forum-ja' },
        { label: 'アドバンスト・コース',     href: '/programs/advanced-course-ja' },
        { label: 'パーソナル・コーチング',   href: '/programs/personal-coaching-ja' },
      ]},
      { heading: '会社概要', links: [
        { label: '私たちの物語',  href: '/about' },
        { label: 'ニュースルーム', href: '/newsroom' },
        { label: 'ヴァント・グループ', href: '/vanto' },
        { label: 'リサーチ',       href: '/research' },
      ]},
      { heading: 'お問い合わせ', links: [
        { label: 'お問い合わせ',     href: '/contact' },
        { label: 'センター',         href: '/centers' },
        { label: 'LandmarkConnect',  href: 'https://landmarkconnect.com' },
      ]},
    ],
    footer_legal: [
      { label: 'プライバシーポリシー' },
      { label: '利用規約' },
      { label: 'クッキー設定' },
    ],
    social: [
      { label: 'LinkedIn',  url: 'https://linkedin.com/company/landmark-worldwide' },
      { label: 'Facebook',  url: 'https://facebook.com/landmarkworldwide' },
      { label: 'YouTube',   url: 'https://youtube.com/landmarkworldwide' },
    ],
    copyright_text: '© 2026 Landmark Worldwide Enterprises, Inc. All rights reserved.',
    language_switcher_label: '国 / 言語',
    regional_phone: '+81 3 1234 5678',
  },
};

export const REGIONAL_HERO_VARIANT = {
  experiment_key: 'demo.hero_headline_variant',
};
