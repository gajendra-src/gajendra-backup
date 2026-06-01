// One ClonedPageSeed per cloned URL from landmarkworldwide.com.
// Each entry is the structured block composition for one page; the seed
// driver in `seed-cloned-pages.ts` turns these into Strapi Page entries.
//
// Filled out by hand, one page at a time, by reading the corresponding
// body HTML at web/public/lwclone/pages/{slug-with-__}.html.
//
// Legal pages (/privacypolicy, /terms-of-use) are deferred until the
// underlying api::legal-content.legal-content entries are seeded with the
// actual privacy/terms text.

import type { ClonedPageSeed, RichTextValue, SeedCtaGroup } from './seed-cloned-pages';

/** Plain-paragraph helper. Each string becomes one Strapi `blocks` paragraph.
 *  Children require `type: 'text'` — Strapi's blocks-field validator
 *  rejects bare `{ text: '...' }`. */
function paras(...lines: string[]): RichTextValue {
  return lines.map((text) => ({
    type: 'paragraph',
    children: [{ type: 'text', text } as never],
  }));
}

/** Forum "Register" CTA band. Reused on /how-the-forum-works, /who-benefits,
 *  /syllabus — each has the same dust-purple band with phone + two CTAs. */
const FORUM_REGISTER_CTA: SeedCtaGroup = {
  __component: 'blocks.cta-group',
  heading: 'Register for the Landmark Forum',
  subheading: 'Have questions or want to hear more? Give us a call anytime. 1-866-941-7406',
  ctas: [
    {
      link: {
        kind: 'external',
        label: 'Find Available Sessions',
        external_url: 'https://www.landmarkworldwide.com/schedules?prgID=7',
        open_in_new_tab: true,
      },
    },
    {
      link: {
        kind: 'external',
        label: 'Attend a Free Introduction',
        external_url: '/the-landmark-forum/attend-an-introduction',
      },
      style: 'secondary',
    },
  ],
  background_style: 'dust-purple',
};

export const clonedPages: ClonedPageSeed[] = [
  // ─── /about-us (hub) ──────────────────────────────────────────────────
  {
    slug: '/about-us',
    title: 'About Us',
    page_kind: 'about',
    meta_title: 'About Us — Landmark Worldwide',
    meta_description:
      'The Landmark Advantage — innovative, effective, and immediately relevant programs offered worldwide.',
    locales: {
      'de-DE': {
        title: 'Über Landmark',
        meta_title: 'Über Landmark — Landmark Worldwide',
        meta_description:
          'Landmark befindet sich im Besitz seiner Angestellten; der Hauptsitz der Firma ist San Francisco.',
        blocks: [
          {
            __component: 'blocks.hero',
            variant: 'left-aligned',
            eyebrow: 'Über uns',
            headline: 'Der Landmark Vorteil',
            subheading: 'Innovativ, effektiv und unmittelbar relevant.',
          },
          {
            __component: 'blocks.rich-text',
            width: 'narrow',
            align: 'left',
            body: paras(
              'Landmark befindet sich im Besitz seiner Angestellten; der Hauptsitz der Firma ist San Francisco. Landmark bietet Programme, welche herkömmliche Ansichten und Muster der Entscheidungsfindung infrage stellen. Sie bieten neue Werkzeuge – sogar eine neue Art, Sprache zu nutzen – um deutlichen Wandel herbeizuführen und grundlegend zu beeinflussen, was möglich ist.',
              'Die Programme werden sowohl im privaten wie im öffentlichen Sektor durch eine einzigartige, verifizierte Lernmethode vermittelt. Das Landmark Forum ist der Grundbaustein aller Programme, die Landmark anbietet.',
              'Landmark-Programme werden in mehr als 125 Städten weltweit angeboten. Die jährlichen Teilnehmerzahlen machen Landmark zu einem der größten, wichtigsten und abwechslungsreichsten Lernumfeld der Welt.',
            ),
          },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        eyebrow: 'About Us',
        headline: 'The Landmark Advantage',
        subheading: 'Innovative, effective, and immediately relevant',
      },
      {
        __component: 'blocks.section-card-grid',
        cards: [
          {
            link: { kind: 'external', label: 'Our Leaders', external_url: '/about-us/meet-our-faculty' },
            heading: 'Our Leaders',
            description: "Landmark's programs are created out of a commitment to bring about a shift in what's possible in being human. Leaders of Landmark's programs create the space in which those breakthroughs can happen.",
            image_filename: 'facultyHero.jpg',
          },
          {
            link: { kind: 'external', label: 'Company Overview', external_url: '/about-us/company-overview' },
            heading: 'Company Overview',
            description: 'Landmark is an international personal and professional growth, training and development company committed to the principle that people have the possibility of success, fulfillment, and greatness.',
            image_filename: 'CompanyOverview.jpg',
          },
          {
            link: { kind: 'external', label: 'Corporate Consulting', external_url: '/about-us/corporate-consulting' },
            heading: 'Corporate Consulting',
            description: "Landmark's global consulting firm, Vanto Group, enables its clients to create unprecedented results in areas like growth, innovation, organizational resilience, and business transformation.",
            image_filename: 'corporate-consulting.jpg',
          },
          {
            link: { kind: 'external', label: 'Newsroom', external_url: '/about-us/newsroom' },
            heading: 'Newsroom',
            description: 'See where Landmark or its Participants have been in the news.',
            image_filename: 'aboutHero-(1).jpg',
          },
          {
            link: { kind: 'external', label: 'Independent Research', external_url: '/about-us/independent-research' },
            heading: 'Independent Research',
            description: "The facts speak for themselves. Landmark's programs have been the subjects of several independent research studies. See what they found.",
            image_filename: 'independentResearch_Hero.jpg',
          },
          {
            link: { kind: 'external', label: 'Resources', external_url: '/about-us/resources' },
            heading: 'Resources',
            description: 'Download course information or see books by Landmark Forum Leaders and Graduates.',
            image_filename: '6_6_Landmark_Resources_Hero.jpg',
          },
          {
            link: { kind: 'external', label: 'What People Say', external_url: '/about-us/what-people-say' },
            heading: 'What People Say',
            description: 'Forum Graduates continue to experience breakthrough results year after year. These graduates want to share their breakthroughs, their stories, and what they are committed to, with you.',
            image_filename: 'gettyimages-1124687939-612x612.jpg',
          },
        ],
      },
    ],
  },

  // ─── /advanced-programs (hub) ─────────────────────────────────────────
  {
    slug: '/advanced-programs',
    title: 'Advanced Programs',
    meta_title: 'Advanced Programs — Landmark Worldwide',
    meta_description:
      'Accelerate and expand your extraordinary life. Experience an immediate difference in realizing what matters most to you.',
    locales: {
      'de-DE': {
        title: 'Weiterführende Programme',
        meta_title: 'Weiterführende Programme — Landmark Worldwide',
        meta_description:
          'Gestalten Sie heute Ihre Zukunft. Spüren Sie direkt und unmittelbar den Unterschied, wenn Sie Ihre Ziele erreichen.',
        blocks: [
          {
            __component: 'blocks.hero',
            variant: 'left-aligned',
            eyebrow: 'Weiterführende Programme',
            headline: 'Landmark weiterführende Programme',
            subheading:
              'Gestalten Sie heute Ihre Zukunft. Spüren Sie direkt und unmittelbar den Unterschied, wenn Sie in den Lebensbereichen, die Ihnen am meisten bedeuten, Ihre Ziele erreichen.',
          },
          {
            __component: 'blocks.section-card-grid',
            cards: [
              {
                link: { kind: 'external', label: 'Fortgeschrittenenkurs', external_url: '/de/advanced-programs/the-landmark-advanced-course' },
                heading: 'Fortgeschrittenenkurs',
                description: 'Gestalten Sie eine Zukunft Ihres eigenen Designs, die nicht von der Vergangenheit begrenzt ist.',
                image_filename: 'advanced-course_hero-(3).jpg',
              },
              {
                link: { kind: 'external', label: 'Abendseminar', external_url: '/de/advanced-programs/evening-seminars' },
                heading: 'Abendseminar',
                description: 'Seminare über 10 Abendsessions, die Ihnen erlauben, das Gelernte direkt im Alltag anzuwenden.',
                image_filename: '01-Online-Hero1200x648.jpg',
              },
              {
                link: { kind: 'external', label: 'Programm Selbstdarstellung und Führungsstil', external_url: '/de/advanced-programs/self-expression-and-leadership-program' },
                heading: 'Programm Selbstdarstellung und Führungsstil',
                description: 'Erweitern Sie Ihre natürliche Fähigkeit zur Führung und erleben Sie den Unterschied auf größerer Ebene.',
                image_filename: 'selp_hero3.jpg',
              },
              {
                link: { kind: 'external', label: 'Kommunikationsprogramme', external_url: '/de/advanced-programs/communication-programs' },
                heading: 'Kommunikationsprogramme',
                description: 'Erschließen Sie sich eine neue Welt der Kommunikation – wo Zuhören und Sprechen neue Dimensionen und unerwartete Kraft entfalten.',
                image_filename: 'CommunicationCourse.jpg',
              },
            ],
          },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        eyebrow: 'Advanced Programs',
        headline: 'Accelerate and expand your extraordinary life',
        subheading: 'Experience an immediate difference in realizing what matters most to you.',
      },
      {
        __component: 'blocks.section-card-grid',
        cards: [
          {
            link: { kind: 'external', label: 'Advanced Course', external_url: '/advanced-programs/the-landmark-advanced-course' },
            heading: 'Advanced Course',
            description: 'Create a future of your own design, not limited by the past. Move the notion of possibility from an abstract idea to a day-to-day living reality.',
            image_filename: 'advanced-course_hero-(3).jpg',
          },
          {
            link: { kind: 'external', label: 'Master Class Series', external_url: '/advanced-programs/master-class-series' },
            heading: 'Master Class Series',
            description: 'As the name suggests, each of these 10-session seminars is led by two of our most senior and distinguished Leaders.',
            image_filename: '01-Online-Hero1200x648.jpg',
          },
          {
            link: { kind: 'external', label: 'Self-Expression and Leadership Program', external_url: '/advanced-programs/self-expression-and-leadership-program' },
            heading: 'Self-Expression and Leadership Program',
            description: 'Expand your natural capacity for leadership, and experience the difference you can make on a broader scale.',
            image_filename: 'selp_hero3.jpg',
          },
          {
            link: { kind: 'external', label: 'Communication Programs', external_url: '/advanced-programs/communication-programs' },
            heading: 'Communication Programs',
            description: 'Gain access to a new world of communication — where listening and speaking take on new dimensions and provide unexpected power and results.',
            image_filename: 'CommunicationCourse.jpg',
          },
          {
            link: { kind: 'external', label: 'Personal Coaching Program', external_url: '/advanced-programs/personal-coaching-program' },
            heading: 'Personal Coaching Program',
            description: 'Take your vision and commitments and invest them with new possibility and power.',
            image_filename: 'advance-program-7_1.png',
          },
          {
            link: { kind: 'external', label: 'Landmark Training Academy', external_url: '/advanced-programs/landmark-training-academy' },
            heading: 'Landmark Training Academy',
            description: 'Make an unquestionable difference for people, organizations, communities, society, and the world.',
            image_filename: 'GettyImages-1039606566.jpg',
          },
          {
            link: { kind: 'external', label: 'The Wisdom Area', external_url: '/advanced-programs/the-wisdom-area' },
            heading: 'The Wisdom Area',
            description: 'Merge the dimensions of vision, commitment and play. Live a life of ongoing growth and development.',
            image_filename: 'wisdom-area.png',
          },
        ],
      },
    ],
  },

  // ─── /the-landmark-forum/attend-an-introduction-to-the-landmark-forum ─
  // The clone has byte-identical /attend-an-introduction; we seed under
  // this canonical slug and rely on the catch-all to fall through to the
  // clone for the alias until URL aliasing is implemented.
  {
    slug: '/the-landmark-forum/attend-an-introduction-to-the-landmark-forum',
    title: 'Attend an Introduction to The Landmark Forum',
    alias_slugs: ['/the-landmark-forum/attend-an-introduction'],
    meta_title: 'Attend a Free Introduction — The Landmark Forum',
    meta_description:
      'A free Introduction to The Landmark Forum is an opportunity to get your questions answered, see how The Forum works, and discover why people walk out with freedom and power.',
    locales: {
      'de-DE': {
        title: 'Einführungsveranstaltung zum Landmark Forum',
        meta_title: 'Einführungsveranstaltung — Das Landmark Forum',
        meta_description: 'Eine kostenlose Einführung in das Landmark Forum gibt Ihnen die Möglichkeit, Fragen zu stellen und zu sehen, wie das Forum funktioniert.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Einführungsveranstaltung zum Landmark Forum' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Eine kostenlose Einführung in das Landmark Forum gibt Ihnen die Möglichkeit, Ihre Fragen zu stellen, zu sehen, wie das Forum tatsächlich funktioniert, und zu entdecken, warum Menschen mit Freiheit, Kraft und einer völlig neuen Lebenserfahrung aus dem Kurs gehen.', 'Es gibt drei Arten von Einführungen: eine 90-minütige "Unlock Your Life"-Vorschau, ein größerer dreistündiger Special Evening, geleitet von einem Forumleiter, und kleinere lokale Versammlungen, die fast täglich weltweit stattfinden.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'Attend an Introduction to The Landmark Forum',
      },
      {
        __component: 'blocks.two-column',
        media_position: 'left',
        media_image_filename: 'GettyImages-498323417.jpeg',
        body: [
          ...paras(
            "Attending a free Introduction to The Landmark Forum is an opportunity to get your questions answered, see how The Forum actually works, and discover why people walk out of the course with freedom, power, and a whole new experience of being alive. You'll also hear from people who've completed the course about their experiences and the difference The Landmark Forum has made in their lives. What might be possible for you out of your participation in the Forum?",
            'There are three types of introductions:',
          ),
          {
            type: 'list',
            format: 'unordered',
            children: [
              { type: 'list-item', children: [{ type: 'text', text: 'Unlock Your Life: A Preview to the Forum — an empowering and fun 90-minute event that occurs on Saturdays where you will have the opportunity to engage in powerful conversations and begin to explore the types of specific breakthrough results that you might want to produce for yourself in The Forum.' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'A Special Evening about The Landmark Forum — a larger three-hour introduction led by a Landmark Forum Leader, where you will see why The Forum is an experience like no other. You will get a direct experience of the types of breakthroughs that are possible for you, and the opportunity to discover a new and powerful access to happiness and an expanded quality of life.' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'An Introduction to The Landmark Forum — a smaller local gathering led by trained event leaders held almost daily throughout the world. Contact a Landmark office for dates and times.' }] } as never,
            ],
          },
        ],
        cta: {
          link: {
            kind: 'external',
            label: 'See Schedules',
            external_url: 'https://landmark-online.com/self/self-mws/',
            open_in_new_tab: true,
          },
        },
      },
    ],
  },

  // ─── /the-landmark-forum/the-landmark-forum-for-reviewers ─────────────
  {
    slug: '/the-landmark-forum/the-landmark-forum-for-reviewers',
    title: 'The Landmark Forum for Reviewers',
    meta_title: 'The Landmark Forum for Reviewers — Landmark Worldwide',
    meta_description:
      'Take possibility to the next level. A special Landmark Forum for graduate reviewers, more than a review — expand and deepen your transformation with fellow graduates.',
    locales: {
      'de-DE': {
        title: 'Das Landmark Forum für Wiederholungsteilnehmer',
        meta_title: 'Das Landmark Forum für Wiederholungsteilnehmer',
        meta_description: 'Bringen Sie die Möglichkeit auf die nächste Stufe. Ein spezielles Landmark Forum für Absolventen.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Das Landmark Forum für Wiederholungsteilnehmer', subheading: 'Erweitern Sie die Landschaft der Transformation: Entdecken Sie Kraft, Freiheit, vollen Selbstausdruck und Seelenruhe® wieder.', image_filename: 'Forum-for-Reviewers.jpg' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Bringen Sie die Möglichkeit auf die nächste Stufe. Dieses spezielle Landmark Forum für Absolventen ist mehr als ein "Review". Ob Sie kürzlich Absolvent sind oder seit Jahren teilnehmen — erweitern und vertiefen Sie Ihre Transformation gemeinsam mit anderen Absolventen.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'The Landmark Forum for Reviewers',
        subheading: 'Expand the landscape of transformation: Rediscover power, freedom, full self-expression, and peace of mind®',
        image_filename: 'Forum-for-Reviewers.jpg',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          "Take possibility to the next level. This special Landmark Forum for graduate reviewers is more than a 'review.' Whether you're a recent graduate or have been participating for years, expand and deepen your transformation with fellow graduates.",
        ),
      },
      {
        __component: 'blocks.course-summary',
        heading: 'Course Schedule',
        schedule_heading: 'Course Schedule',
        schedule_text: paras(
          'The Landmark Forum for Reviewers is presented in either two full days (Saturday and Sunday) with a Tuesday evening session or three full days (Friday, Saturday, and Sunday) with a Tuesday evening session. Each full day begins at 9:00 a.m. and typically ends at approximately 10:00 p.m. Breaks are approximately every 2-3 hours, with a 90-minute dinner break. The evening session generally runs from 7:00 p.m. to 10:15 p.m. (in certain locations, from 7:30 p.m. to 10:45 p.m.).',
          'Note: The Landmark Forum for Reviewers includes a seminar in the price of tuition.',
        ),
      },
    ],
  },

  // ─── /the-landmark-forum/syllabus ─────────────────────────────────────
  {
    slug: '/the-landmark-forum/syllabus',
    title: 'Syllabus',
    meta_title: 'Syllabus — The Landmark Forum',
    meta_description:
      'A day-by-day description of The Landmark Forum. The Forum offers practical and tested methodologies for producing breakthroughs.',
    locales: {
      'de-DE': {
        title: 'Lehrplan',
        meta_title: 'Lehrplan — Das Landmark Forum',
        meta_description:
          'Der Landmark Forum Kurslehrplan. Eine tagesweise Beschreibung der Forum-Inhalte: Erster Tag, Zweiter Tag, Dritter Tag, Abschlussabend.',
        blocks: [
          {
            __component: 'blocks.hero',
            variant: 'left-aligned',
            eyebrow: 'Das Landmark Forum',
            headline: 'Lehrplan',
            subheading: 'Der Landmark Forum Kurslehrplan.',
            image_filename: 'evening-seminar.jpg',
          },
          {
            __component: 'blocks.syllabus-accordion',
            default_expanded: 'first',
            days: [
              {
                day_label: 'Erster Tag',
                segments: [
                  { title: 'Orientierung und Überblick', description: paras('Die Teilnehmer erhalten einen Überblick über das Forum, was sie erwarten können, sowie Hinweise und Anregungen, um den größtmöglichen Nutzen zu ziehen.') },
                  { title: 'Bereits-immer-Zuhören™', description: paras('Wir sehen uns die Filter an, durch die unsere Beziehungen zu Menschen, Umständen und uns selbst gefärbt werden, und entdecken eine erfrischende Freiheit.') },
                  { title: 'Die verborgene Kraft des Kontexts', description: paras('Wir untersuchen, wie verborgene Kontexte bestimmen, was wir sehen, was wir nicht sehen, und was uns möglich erscheint.') },
                ],
              },
              {
                day_label: 'Zweiter Tag',
                segments: [
                  { title: 'Die Illusion des "Irgendwann": Möglichkeit neu denken', description: paras('Wir betrachten den Begriff der Möglichkeit in einem völlig neuen Licht — nicht als etwas Entferntes, sondern als unmittelbare Kraft.') },
                  { title: 'Der Mythos von Ist, Weil und Ich', description: paras('Wir erforschen die Natur dessen, was wir als Realität bezeichnen, und entdecken, dass wir selbst es sind, die diese Realitäten konstruieren.') },
                ],
              },
              {
                day_label: 'Dritter Tag',
                segments: [
                  { title: 'Der durchdringende Einfluss der Vergangenheit', description: paras('Wir erhalten eine Technologie, um die Vergangenheit dort zu platzieren, wo sie hingehört — in die Vergangenheit.') },
                  { title: 'Veränderung vs. Transformation', description: paras('In diesem Abschnitt des Forums geschieht für die Teilnehmer die eigentliche Verschiebung — die Transformation.') },
                ],
              },
              {
                day_label: 'Abschlussabend',
                segments: [
                  { title: 'Neue Möglichkeiten, Durchbruchsergebnisse und ein kurzer Rückblick', description: paras('Die Teilnehmer teilen mit ihren Gästen die neuen Möglichkeiten, die sie für sich geschaffen haben.') },
                  { title: 'Transformation als Lebensweise', description: paras('Im Landmark Forum bewegt sich der Begriff der Möglichkeit von einem abstrakten Ideal zu einer alltäglichen, gelebten Realität.') },
                ],
              },
            ],
          },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        eyebrow: 'The Landmark Forum',
        headline: 'Syllabus',
        subheading:
          "A day-by-day description of The Landmark Forum. The Forum offers practical and tested methodologies for producing breakthroughs. Grounded in a model of transformative learning, participants gain an awareness of the basic structures in which they know, think, and act.",
        image_filename: 'evening-seminar.jpg',
        primary_cta: {
          link: { kind: 'external', label: 'Download Syllabus', external_url: '/lwclone/getattachment/LF_Syllabus_ENG_R1.pdf', open_in_new_tab: true },
        },
        secondary_cta: {
          link: { kind: 'external', label: 'Descargar contenido del curso', external_url: '/lwclone/getattachment/LF_Syllabus_SPANISH_R1.pdf', open_in_new_tab: true },
        },
      },
      {
        __component: 'blocks.syllabus-accordion',
        default_expanded: 'first',
        days: [
          {
            day_label: 'DAY ONE',
            segments: [
              {
                label: 'I.',
                title: 'Orientation and Overview: How the Landmark Forum Works',
                description: paras(
                  'Participants are given an overview — a sense of what they might expect, as well as tips and ideas for how to get the most value. The daily schedule is reviewed, and there is an opportunity to ask questions.',
                  'The stage is set for people to engage powerfully with the material, maximize the value of their participation, and produce unprecedented results in a short period of time.',
                ),
              },
              {
                label: 'II.',
                title: 'Already Always Listening™',
                description: paras(
                  'In the Already Always Listening segment, we visit the notion that while we think of ourselves as open-minded and objective, in fact our approach to ourselves, our circumstances, and others is often filtered and even obscured by pre-existing notions and ideas — by our upbringing, our values, our past experiences.',
                  'In this session, we see those filters for what they are — an all-pervasive influence that profoundly colors our relationships with people, circumstances, and even ourselves. An awareness of these filters, and a recognition of the striking limits that they impose, allows for a refreshing freedom. People, situations, and our approach to life alter dramatically.',
                ),
              },
              {
                label: 'III.',
                title: 'The Hidden Power of Context',
                description: paras(
                  "Here we propose the view that in all human endeavors, context is decisive. That is, the hidden contexts from which we live determine what we see and what we don't see; what we consider and what we fail to notice; what we are able to do and what seems beyond our reach. In this view, all behavior — all ways of being and acting — are correlated to the context(s) from which we live our lives.",
                  'When these contexts become apparent and known, we can begin to see the unwitting process by which they were assembled, and the degree to which they govern our everyday lives. We are left, possibly for the first time, with a choice about who we are and who we can be, separate from these contexts.',
                ),
              },
              {
                label: 'IV.',
                title: 'The Vicious Circle™',
                description: paras(
                  'In the Vicious Circle segment, we suggest that it is a human tendency to collapse what happened with the story we tell about what happened. This collapsing happens so fast it becomes hard to separate the two, and we think of them as one and the same. Almost immediately, and certainly over time, the story we tell ourselves becomes the way it is — the reality we know.',
                  'When we are able to separate what happened from our story or interpretation, we discover that much of what we considered already determined, given and fixed, may in fact not be that way.',
                ),
              },
              {
                label: 'V.',
                title: 'Rackets™: The Payoff and the Cost',
                description: paras(
                  "In the Rackets segment, we discuss the idea of a racket as an unproductive way of being or acting that includes a complaint that something shouldn't be the way it is. Often, we don't notice that while our complaints may seem justified, even legitimate, there is a certain payoff — some advantage or benefit we are receiving that reinforces the cycle of behavior.",
                  'By recognizing this pattern, its costs, and how we have been keeping the pattern in place, we have the choice to interrupt the cycle and discover new ways of interacting that lead to new levels of happiness, satisfaction, and fulfillment in areas that are most important to us.',
                ),
              },
            ],
          },
          {
            day_label: 'DAY TWO',
            segments: [
              {
                label: 'I.',
                title: 'The Illusion of Someday: Rethinking Possibility',
                description: paras(
                  'If someone says to us, "X is possible," we would normally understand them to mean that X does not now exist, and that its existence, even someday, is not certain. Our use of the word possibility is different from this ordinary usage. We are not speaking about something remote or something that may happen out in the future.',
                  'This new view of possibility has an immediate and powerful impact on who we are, how we live our lives, and how we see things — now, in the present.',
                ),
              },
              {
                label: 'II.',
                title: 'The Myth of Is, Because, and I',
                description: paras(
                  'In this section, we explore the nature of what we think of as reality, which includes an objective world that exists independent of us, where cause and effect are key operative factors; where I, as an identity, is a collection of characteristics, attributes, and experiences from the past.',
                  'Here, we observe not so much the particulars of the realities we construct, but that it is human to construct such realities, and then forget that we are the ones who constructed them.',
                ),
              },
              {
                label: 'III.',
                title: 'Distinguishing: Opening New Worlds',
                description: paras(
                  'To distinguish something means to take something from an undifferentiated background and bring it to the foreground. Just as learning a new language builds a bridge to a new culture, drawing distinctions gives us a facility to navigate in areas that were previously inaccessible.',
                  'With this ability to distinguish, we are left with new worlds and opportunities for action.',
                ),
              },
              {
                label: 'IV.',
                title: 'Freedom from Anxiety',
                description: paras(
                  'Consider that one of the primary obstacles to effectiveness is fear. No matter how accomplished, successful, or courageous we are, fear and anxiety seem to play a role at some point in all of our lives.',
                  'When we see that our relationship to our anxieties and fears inadvertently gives them a life of their own, something else becomes possible. We find ourselves being powerful in the face of what has stopped us before.',
                ),
              },
              {
                label: 'V.',
                title: 'How Identities Get Constructed',
                description: paras(
                  "In this session, we inquire into how our identity — who we consider ourselves to be — got created. The process began in childhood, as we gradually adopted ways of being and acting to deal successfully with things that didn't quite go the way we thought they should.",
                  "When we begin to see that our identity was put together in response to something that we had determined shouldn't be, the result is a new freedom in saying who we are — a fundamental shift in what we see and know as possible.",
                ),
              },
            ],
          },
          {
            day_label: 'DAY THREE',
            segments: [
              {
                label: 'I.',
                title: 'The Pervasive Influence of the Past',
                description: paras(
                  'Much of what makes up today and even tomorrow seems to be an extension or variation of what has come before. What we see as possible — what we are working toward — is essentially a more, better, or different version of the past.',
                  'In this section, we are given a technology for putting the past where it belongs — in the past. We begin to design our lives as a free and authentic expression — from what is possible, rather than what has been.',
                ),
              },
              {
                label: 'II.',
                title: 'Change vs. Transformation',
                description: paras(
                  'We take for granted that things "are" a particular way. To effect change, we go to work on altering circumstances, the people around us, even ourselves. In this session, we explore the difference between change and transformation.',
                  'It is here in this section of The Landmark Forum that the shift, or transformation, occurs for people. This dramatic shift enables us to think and act outside existing views and limits, and to redefine ourselves and the reality we have known.',
                ),
              },
              {
                label: 'III.',
                title: 'Language as an Access to Power',
                description: paras(
                  'Language is commonly thought of as a bridge to the world. We seldom, if ever, consider that language may in fact be what brings that world into being.',
                  'In this session, we explore a new view of language that alters the very nature of what is possible. Language comes to be seen as a creative act. Listening and speaking take on new dimensions and unexpected power.',
                ),
              },
              {
                label: 'IV.',
                title: 'New Possibilities',
                description: paras(
                  'After putting a large degree of the past in the past, like a painter with a blank canvas, you are free to speculate on what is now possible out of the work you have done in The Forum.',
                  'In this session, you will speculate and begin to create powerful and nurturing new possibilities for your Life, your Living, and Yourself.',
                ),
              },
            ],
          },
          {
            day_label: 'Evening Session',
            segments: [
              {
                label: 'I.',
                title: 'New Possibilities, Breakthrough Results, and a Quick Review',
                description: paras(
                  "In this last three-hour session, participants share with each other, and with the guests they've invited to join them, the new possibilities they've created for themselves. Key discussions and critical insights are revisited.",
                  'Guests get an experience of what The Landmark Forum is and its benefits, and they have a unique opportunity to see how it works by directly participating in a portion of the technology.',
                ),
              },
              {
                label: 'II.',
                title: 'Transformation as a Way of Living',
                description: paras(
                  'In The Landmark Forum, the notion of possibility moves from an abstract ideal to a day-to-day living reality. Life becomes framed in a new way.',
                  'The Landmark Forum leaves you with an ability to relate to life with new freedom and power. The abilities you learn never leave you, and are yours forever.',
                ),
              },
              {
                label: 'III.',
                title: 'Dealing Powerfully with Breakdowns',
                description: paras(
                  "Here, we explore a technology for handling breakdowns effectively. By breakdowns, we mean something that we say shouldn't be or something that stops us from achieving what we want to achieve. Instead of seeing breakdowns in that familiar way, we begin to view breakdowns as a pathway.",
                  'As a result, we are left with the confidence to step beyond our comfort zone, and to welcome breakdowns as an occasion for leadership and accomplishment.',
                ),
              },
            ],
          },
        ],
      },
      FORUM_REGISTER_CTA,
    ],
  },

  // ─── /advanced-programs/the-landmark-advanced-course ──────────────────
  {
    slug: '/advanced-programs/the-landmark-advanced-course',
    title: 'Advanced Course',
    meta_title: 'The Landmark Advanced Course — Landmark Worldwide',
    meta_description:
      'The Advanced Course starts where The Landmark Forum left off — tools and technology for creating a future of your own design.',
    locales: {
      'de-DE': {
        title: 'Der Fortgeschrittenenkurs',
        meta_title: 'Der Fortgeschrittenenkurs — Landmark Worldwide',
        meta_description: 'Der Fortgeschrittenenkurs beginnt nach Abschluss des Landmark Forums. Gestalten Sie eine Zukunft nach Ihrem eigenen Konzept.',
        blocks: [
          {
            __component: 'blocks.hero',
            variant: 'left-aligned',
            headline: 'Der Fortgeschrittenenkurs',
            subheading: 'Gestalten Sie eine Zukunft nach Ihrem eigenen Konzept ohne sich von Vergangenem limitieren zu lassen. Verwandeln Sie die Vorstellung von Ihren Möglichkeiten von einer abstrakten Idee in eine tagtäglich gelebte Realität.',
            image_filename: 'advanced-course_hero-(4).jpg',
          },
          {
            __component: 'blocks.course-summary',
            heading: 'Der Landmark-Fortgeschrittenenkurs',
            body: paras(
              'Der Fortgeschrittenenkurs beginnt nach Abschluss des Landmark Forums. Der Landmark-Fortgeschrittenenkurs verspricht, Sie mit den Instrumenten und Technologien auszustatten, um eine Zukunft nach Ihrem eigenen Konzept gestalten zu können.',
            ),
            outcomes: [
              'Eine Fähigkeit entwickeln, Dinge so zu erkennen, wie sie wirklich sind — unabhängig von Ihren Hoffnungen, Vorlieben und Ängsten.',
              'Aus gewohnten Denkmustern heraustreten, um völlig neue Perspektiven zu erfinden.',
              'Eine Zukunft aus der Zukunft heraus gestalten, nicht limitiert von der Vergangenheit.',
              'Die Vorstellung von Möglichkeit von einer abstrakten Idee in eine tagtäglich gelebte Realität verwandeln.',
            ],
            additional_info_text: paras(
              'Mit dieser Klarheit kommen neue Macht und Freiheit, die Ihnen einen tatkräftigen Zugang zu einer Welt eröffnen, die bereit ist, erfunden zu werden.',
            ),
            schedule_heading: 'Kursplan',
            schedule_text: paras(
              'Der Landmark-Fortgeschrittenenkurs findet an drei aufeinanderfolgenden Tagen statt — Freitag, Samstag und Sonntag, beginnend um 9:00 Uhr und endend gegen 21:00 Uhr. Hinzu kommt eine Abendsitzung am darauffolgenden Dienstag von 19:00 bis 22:15 Uhr.',
            ),
          },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'Advanced Course',
        subheading: 'Create a future of your own design, not limited by the past. Move the notion of possibility from an abstract idea to a day-to-day living reality.',
        image_filename: 'advanced-course_hero-(4).jpg',
      },
      {
        __component: 'blocks.course-summary',
        heading: 'The Landmark Advanced Course',
        body: paras(
          'The Advanced Course starts where The Landmark Forum left off. The Landmark Advanced Course promises to leave you with the tools and technology for creating a future of your own design. In this course, you will:',
        ),
        outcomes: [
          'Develop a facility for recognizing things as they really are — distinct from your hopes, preferences, and fears',
          'Step outside familiar and habitual ways of thinking to invent whole new perspectives and approaches that lead to new ways of being and acting',
          'Design a future from the future, not limited by the past',
          'Move the notion of possibility from an abstract idea to a day-to-day living reality',
        ],
        additional_info_heading: '',
        additional_info_text: paras(
          "Rather than being limited by who you've considered yourself to be, opportunities for being and acting will powerfully show themselves. With this clarity comes a new power and freedom giving you hands-on access to a world that's open to being invented. Your vision and goals begin to emerge and flourish — to invite a plan of action that allows you to make the difference you're out to make. Conditions and circumstances begin to reorder and realign themselves inside of what you stand for. You'll have the freedom to choose a richer and more expansive game and meet the call of possibility bigger than yourself.",
        ),
        schedule_heading: 'Course Schedule',
        schedule_text: paras(
          "The Landmark Advanced Course includes individual work with the course leader in front of the room, and hands-on practice in the use of Landmark's technology. The Landmark Advanced Course takes place during three consecutive days — Friday, Saturday, and Sunday, starting at 9:00 a.m. and ending at approximately 9:00 p.m. There is also an evening session the following Tuesday from 7:00 p.m. to 10:15 p.m. (in certain locations, from 7:30 p.m. to 10:45 p.m.) to complete the course. Breaks are scheduled regularly throughout the day, including one 60-minute meal break. (Note: In Japan this course is four days and one evening, beginning on a Thursday instead of a Friday)",
        ),
      },
    ],
  },

  // ─── /advanced-programs/self-expression-and-leadership-program ────────
  {
    slug: '/advanced-programs/self-expression-and-leadership-program',
    title: 'Self-Expression and Leadership Program',
    meta_title: 'Self-Expression and Leadership Program — Landmark Worldwide',
    meta_description:
      'Expand your natural capacity for leadership, and experience the difference you can make on a broader scale.',
    locales: {
      'de-DE': {
        title: 'Programm Selbstdarstellung und Führungsstil',
        meta_title: 'Programm Selbstdarstellung und Führungsstil — Landmark Worldwide',
        meta_description: 'Erweitern Sie Ihre natürliche Fähigkeit zur Führung und erleben Sie den Unterschied, den Sie auf größerer Ebene machen können.',
        blocks: [
          {
            __component: 'blocks.hero',
            variant: 'left-aligned',
            headline: 'Programm Selbstdarstellung und Führungsstil',
            subheading: 'Erweitern Sie Ihre natürliche Fähigkeit zur Führung und erleben Sie den Unterschied, den Sie auf größerer Ebene machen können.',
            image_filename: 'selp_hero3.jpg',
          },
          {
            __component: 'blocks.course-summary',
            heading: 'Das Programm für Selbstausdruck und Leiterschaft',
            body: paras(
              'In jedem Moment haben wir die Möglichkeit, uns selbst auszudrücken und Führung zu übernehmen — einen Unterschied zu machen, zur Lebensqualität beizutragen und eine Wirkung zu erzielen, die unserer Vorstellung vom Möglichen entspricht.',
            ),
            outcomes: [
              'Ihre Gedanken und Ideen so ausdrücken, dass sie die Ausrichtung, Kooperation und Partnerschaft anderer hervorrufen.',
              'Ein Projekt entwerfen und Ihre Leidenschaft, Ihr Engagement und Ihre Vision lebendig werden lassen.',
              'Sich vollständig teilen, sodass andere Sie aus den neuen Möglichkeiten heraus erleben, die Sie geschaffen haben.',
              'Andere stärken, neue Möglichkeiten in ihrem Leben zu schaffen und diese zu verwirklichen.',
            ],
            schedule_heading: 'Programm-Ablauf',
            schedule_text: paras(
              'Das Landmark-Programm für Selbstausdruck und Leiterschaft findet über einen Zeitraum von vier Monaten durch Dialog und Übungen statt. Teilnehmer treffen sich monatlich an einem Samstag oder Sonntag von 10:00 bis 18:30 Uhr; zusätzlich werden in Wochen ohne Wochenendsitzung zweieinhalbstündige Abendsitzungen abgehalten.',
            ),
          },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'Self-Expression and Leadership Program',
        subheading: 'Expand your natural capacity for leadership, and experience the difference you can make on a broader scale.',
        image_filename: 'selp_hero3.jpg',
      },
      {
        __component: 'blocks.course-summary',
        heading: 'Self-Expression and Leadership Program',
        body: paras(
          'Each moment we have the opportunity to express ourselves and provide leadership — to make a difference, to contribute to the quality of life, to have an impact equal to what you see as possible. Expand your natural capacity for leadership and experience the difference you can make on a broader scale.',
        ),
        outcomes: [
          'Find yourself expressing your thinking and ideas effectively in a way that calls forth the alignment, cooperation, and partnership of others.',
          'Design a project and see your passion, commitment, and vision come alive.',
          "Share yourself fully such that others relate to you from the new possibilities you've created.",
          'Empower others in creating new possibilities in their lives and in making those possibilities happen.',
        ],
        additional_info_heading: '',
        additional_info_text: paras(
          'To see what course participants have accomplished, visit Making a Difference at landmarkforumnews.com.',
        ),
        schedule_heading: 'Course Schedule',
        schedule_text: paras(
          'The Landmark Self-Expression and Leadership Program takes place through dialogue and exercises during a four-month period. Participants meet monthly on a Saturday or Sunday from 10:00 a.m. until 6:30 p.m.; in addition, during weeks when no Saturday or Sunday meeting occurs, a 2½-hour evening session is scheduled. (There are 12 evening sessions.)',
        ),
        leaders_heading: 'Leaders',
        leaders_text: paras(
          "Self-Expression and Leadership Program leaders are accomplished women and men who provide their time and talent out of their recognition of and commitment to the value that this program provides. They are trained intensively for approximately two years to be able to deliver the value of this course in people's lives.",
        ),
      },
    ],
  },

  // ─── /advanced-programs/communication-programs ────────────────────────
  // Three back-to-back course-summary blocks.
  {
    slug: '/advanced-programs/communication-programs',
    title: 'Transform Your Communication for Personal Growth',
    meta_title: 'Communication Programs — Landmark Worldwide',
    meta_description:
      'Communication: speaking and listening — actions that seem ordinary or routine — take on an unexpected power and potency.',
    locales: {
      'de-DE': {
        title: 'Das Landmark Kommunikationsprogramm',
        meta_title: 'Kommunikationsprogramme — Landmark Worldwide',
        meta_description: 'Gehört werden, sich einen Namen machen, zuhören können. Das Landmark Kommunikationsprogramm.',
        blocks: [
          {
            __component: 'blocks.hero',
            variant: 'left-aligned',
            headline: 'Gehört werden, sich einen Namen machen, zuhören können',
            subheading: 'Das Landmark Kommunikationsprogramm.',
            image_filename: 'CommunicationCourse.jpg',
          },
          {
            __component: 'blocks.course-summary',
            heading: 'Der Kommunikationskurs: Zugang zur Kraft',
            body: paras(
              'Dieser Kurs bringt Kommunikation — das grundlegendste Phänomen unseres Lebens — vom Hintergrund in den Vordergrund und verschafft uns Zugang zu dem mächtigsten und nützlichsten Werkzeug, das in diesem Geschäft des Lebens verfügbar ist.',
              'Als Teilnehmer werden Sie:',
            ),
            outcomes: [
              'Eine neue Art des Zuhörens entdecken, die Ihnen erlaubt, in jedem Gespräch effektiv zu kommunizieren.',
              'Ein dramatisch erhöhtes Maß an Effektivität in Situationen erleben, in denen Sie zuvor ineffektiv waren.',
              'Eine Fähigkeit erlangen, Ihre Gespräche durchweg generativ und möglichkeitsbasiert zu führen.',
              'Erfahren, was es braucht, andere einzuladen, mit Ihnen an neuen Möglichkeiten teilzunehmen.',
            ],
            schedule_heading: 'Kursplan',
            schedule_text: paras(
              'Jeder Kurs findet während eines vollen Wochenendes und einer Abendsitzung statt: Samstag und Sonntag 9:00 bis 21:00 Uhr und eine Wochenend-Abendsitzung 19:00 bis 22:30 Uhr.',
            ),
          },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'Transform Your Communication for Personal Growth',
        subheading: 'Communication: speaking and listening — actions that seem ordinary or routine — take on an unexpected power and potency.',
        image_filename: 'CommunicationCourse.jpg',
      },
      {
        __component: 'blocks.course-summary',
        heading: 'The Access to Power',
        body: paras(
          'This course brings communication — the most basic phenomenon of our lives — from the background to the foreground, giving us access to the most powerful and useful tool available in this business of living.',
          'As a participant, you will:',
        ),
        outcomes: [
          "Discover a new way of listening that allows you to communicate effectively in any conversation, with freedom and peace of mind regardless of the conversation's content.",
          'Experience a dramatically increased level of effectiveness in situations in which you may have previously been ineffective.',
          'Gain an ability to consistently have your conversations be generative and possibility-based versus reaction-based.',
          'Experience what it takes to invite others to participate with you in new possibilities.',
          'Find yourself able to create and/or restore affinity and/or love, at any time, under any circumstance.',
          'Discover a new access in being free to fully be yourself in communication with people from all walks of life.',
        ],
        additional_info_heading: '',
        additional_info_text: paras(
          "The course literally brings a new world of communication into being — one that moves people and transforms both you and the person you're in communication with.",
        ),
        schedule_text: paras(
          'Each course takes place during one full weekend and one evening session: Saturday and Sunday 9:00 a.m. to 9:00 p.m., and a weekday evening session 7:00 p.m. to 10:30 p.m.',
        ),
      },
      {
        __component: 'blocks.course-summary',
        heading: 'The Power to Create',
        body: paras(
          "In this advanced Communication Course, you'll identify and replace old patterns with new practices of listening and speaking — practices that leave you reliable and masterful in generating new possibilities in every aspect of your life.",
        ),
        outcomes: [
          'Communicate with a new level of impact, effectiveness, and peace of mind',
          'Experience being heard and hearing others in a way that each is truly known to the other',
          'Create new futures in your relationships, families, jobs, and community',
          'Gain structures and tools to replace old patterns with new practices of listening and speaking',
        ],
        schedule_text: paras(
          'Each course takes place during one full weekend and one evening session: Saturday and Sunday 9:00 a.m. to 9:00 p.m., and a weekday evening session that generally runs 7:00 p.m. to 10:30 p.m.',
        ),
      },
      {
        __component: 'blocks.course-summary',
        heading: 'The Team, Management, and Leadership Program',
        body: paras(
          'The Team, Management, and Leadership Program is a year-long advanced training program designed to bring a new level of power to your management and leadership of projects and teams.',
          "In this program, you'll:",
        ),
        outcomes: [
          "Complete this program as someone for whom the unique distinctions of Landmark's Communication Courses are a natural part of who you are.",
          'Awaken your commitment to contributing the power and magic of communication to an ever-increasing number of people and dramatically elevate your effectiveness in doing so.',
          'Become proficient in a unique Technology For Accomplishment Through Communication that enables you to produce previously unpredictable results by creating, causing, and managing teams and teamwork.',
        ],
        schedule_text: paras(
          'Participants work as a team with others from their city, generating and producing local Communication Courses. The program consists of five weekend sessions held at three-month intervals, as well as monthly classroom sessions, local team meetings, and continuing practice in communication and enrollment through fulfilling projects.',
        ),
        additional_info_heading: 'For More Information',
        additional_info_text: paras(
          'For tuition, schedule information, and to register, please contact us.',
        ),
      },
    ],
  },

  // ─── /advanced-programs/landmark-training-academy ─────────────────────
  {
    slug: '/advanced-programs/landmark-training-academy',
    title: 'Landmark Training Academy',
    meta_title: 'Landmark Training Academy — Landmark Worldwide',
    meta_description:
      'Make an unquestionable difference for people, organizations, communities, society, and the world.',
    locales: {
      'de-DE': {
        title: 'Landmark Training Akademie',
        meta_title: 'Landmark Training Akademie — Landmark Worldwide',
        meta_description: 'Machen Sie einen unbestreitbaren Unterschied für Menschen, Organisationen, Gemeinschaften, die Gesellschaft und die Welt.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Landmark Training Akademie', image_filename: 'GettyImages-1039606566.jpg' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Die Landmark Training Akademie schult und entwickelt Menschen, die sich der Leistung auf höchstem Niveau verpflichtet fühlen und mit Integrität, Verantwortung, Authentizität und Exzellenz agieren.', 'Die Akademie bietet drei Ausbildungspfade: Leiterausbildung, Veranstaltungsproduktion und Kommunikation. Für weitere Informationen rufen Sie 800-888-9590 an.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'Landmark Training Academy',
        image_filename: 'GettyImages-1039606566.jpg',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          'The Landmark Training Academy powerfully trains and develops people who are committed to performing at high levels, and operating with integrity, responsibility, authenticity, and excellence. Through Landmark’s unique and impactful training in leadership, event production, and communication, participants make an unquestionable difference for people, organizations, communities, society, and the world.',
          'The Landmark Training Academy offers three pathways in its training programs:',
        ),
      },
      {
        __component: 'blocks.cta-group',
        ctas: [
          { link: { kind: 'external', label: 'Leaders Training Pathway', external_url: 'https://www.landmarkworldwide.com/advanced-programs/landmark-training-academy/leaders-training-academy-pathway', open_in_new_tab: true } },
          { link: { kind: 'external', label: 'Event Production Training Pathway', external_url: 'https://www.landmarkworldwide.com/advanced-programs/landmark-training-academy/event-production-training-pathway', open_in_new_tab: true } },
          { link: { kind: 'external', label: 'Communications Training Pathway', external_url: 'https://www.landmarkworldwide.com/advanced-programs/landmark-training-academy/communications-training-pathway', open_in_new_tab: true } },
        ],
        background_style: 'default',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          'As a global leader and innovator in offering world-class training and development, Landmark has created the Landmark Training Academy. The Academy optimizes our decades of experience in producing exceptional leaders, event producers, and communicators with our industry-leading training and development methodologies and powerful multi-disciplinary approaches, to train and develop participants, so that they gain knowledge, skill, aptitude, and direct on-the-court experience in being a leader. Specifically, participants will be developed in effective communication, program and event leading, public speaking, event production, selling with authenticity, and project development.',
          'For more information regarding The Landmark Training Academy, please contact us at 800-888-9590.',
        ),
      },
    ],
  },

  // ─── /advanced-programs/the-wisdom-area ────────────────────────────────
  {
    slug: '/advanced-programs/the-wisdom-area',
    title: 'The Wisdom Area',
    meta_title: 'The Wisdom Area — Landmark Worldwide',
    meta_description: 'Merge the dimensions of vision, commitment and play. Live a life of ongoing growth and development.',
    locales: {
      'de-DE': {
        title: 'Der Wisdom-Bereich',
        meta_title: 'Der Wisdom-Bereich — Landmark Worldwide',
        meta_description: 'Verbinden Sie die Dimensionen von Vision, Engagement und Spiel. Leben Sie ein Leben kontinuierlichen Wachstums und kontinuierlicher Entwicklung.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', eyebrow: 'Wisdom-Kursbereich', headline: 'Verbinden Sie die Dimensionen von Vision, Engagement und Spiel.', subheading: 'Leben Sie ein Leben kontinuierlichen Wachstums und kontinuierlicher Entwicklung.' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Der Wisdom-Kursbereich bietet eine Reihe fortgeschrittener Kurse für Absolventen, die sich auf eine geschaffene Zukunft konzentrieren wollen — von Wisdom Courses und der Conference for Global Transformation bis zu Year-end Vacation Courses und Special Events.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        eyebrow: 'Wisdom Course Area',
        headline: 'Merge the dimensions of vision, commitment and play.',
        subheading: 'Live a life of ongoing growth and development.',
      },
      {
        __component: 'blocks.section-card-grid',
        cards: [
          {
            link: { kind: 'external', label: 'Wisdom Courses', external_url: 'https://www.landmarkwisdomcourses.com/wisdom-essentials-and-unlimited/', open_in_new_tab: true },
            heading: 'Wisdom Courses',
            description: 'Explore the possibilities of untold joy and fulfillment available for the living of your whole life, and consider maybe anything else is just a mistake, an oversight, that’s easily corrected.',
            image_filename: 'Wisdom_Unlimited.png',
          },
          {
            link: { kind: 'external', label: 'Conference for Global Transformation', external_url: 'https://www.landmarkwisdomcourses.com/conference-for-global-transformation/', open_in_new_tab: true },
            heading: 'Conference for Global Transformation',
            description: 'This virtual conference is for people who have or want to establish a commitment for the world. Come meet and connect with leaders and change makers; learn from the experience of others who are impacting life on the planet.',
            image_filename: 'Conference-for-Global-Transformation.png',
          },
          {
            link: { kind: 'external', label: 'Year-end Vacation', external_url: 'https://www.landmarkwisdomcourses.com/year-end-vacation-course/', open_in_new_tab: true },
            heading: 'Year-end Vacation',
            description: 'Join the expanded Wisdom community in a spectacular resort setting to explore a unique aspect of growth and development, and the difference we can make in our communities.',
            image_filename: 'Year-end-Vacation_-522362863.jpg',
          },
          {
            link: { kind: 'external', label: 'Partnership Explorations', external_url: 'https://www.landmarkwisdomcourses.com/partnership-explorations-course/', open_in_new_tab: true },
            heading: 'Partnership Explorations',
            description: 'Generate an entirely new template for being related — a new network of conversations, not on repeating past patterns, but on creating expansive, effective partnerships.',
            image_filename: 'Partnership-Explorations-2152907529.jpg',
          },
          {
            link: { kind: 'external', label: 'Advanced Offerings', external_url: 'https://www.landmarkwisdomcourses.com/advanced-offerings/', open_in_new_tab: true },
            heading: 'Advanced Offerings',
            description: 'These offerings are designed for senior Landmark graduates who are focused on a created future; those with a concern for a lifetime of growth and development expressed in Community.',
            image_filename: 'Advanced-1191366938.jpg',
          },
          {
            link: { kind: 'external', label: 'Developmental Course on Relating and Relationships', external_url: 'https://www.landmarkwisdomcourses.com/advanced-offerings/developmental-course/', open_in_new_tab: true },
            heading: 'Developmental Course on Relating and Relationships',
            description: 'It could be said everything happens in relationship with others — and when our lives work, our relationships are working. Explore the degree to which relationships work as a function of communication, sharing, and being related.',
            image_filename: 'Developmental-Course-on-Relating-and-Relationships-1128752479.jpg',
          },
          {
            link: { kind: 'external', label: 'Special Events', external_url: 'https://www.landmarkwisdomcourses.com/special-events/', open_in_new_tab: true },
            heading: 'Special Events',
            description: 'New, one-time only, or other special events offered by the Wisdom Course Area.',
            image_filename: 'Special-events-1270751150.jpg',
          },
          {
            link: { kind: 'external', label: 'Vacation Courses & Specialized Development', external_url: 'https://www.landmarkworldwide.com/vacation-courses-specialized-development', open_in_new_tab: true },
            heading: 'Vacation Courses & Specialized Development',
            description: 'Distinctive vacation-format programs that blend personal development with travel.',
            image_filename: 'Vacation-Courses-Specialized-Development-2117657188.jpg',
          },
        ],
      },
    ],
  },

  // ─── /subscription ────────────────────────────────────────────────────
  {
    slug: '/subscription',
    title: 'Subscribe for only $39 per month',
    meta_title: 'Landmark Subscription — Landmark Worldwide',
    meta_description:
      'For the price of just a few seminars, each year you can participate in dozens of seminars, access major discounts on weekend courses, and use On-Demand Content 24/7.',
    locales: {
      'de-DE': {
        title: 'Abonnieren Sie für nur 39 $ pro Monat',
        meta_title: 'Landmark Abonnement — Landmark Worldwide',
        meta_description: 'Für den Preis weniger Seminare können Sie jährlich an Dutzenden von Seminaren teilnehmen, Rabatte auf Wochenendkurse erhalten und 24/7 On-Demand-Inhalte nutzen.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Abonnieren Sie für nur 39 $ pro Monat*', subheading: 'Für den Preis weniger Seminare können Sie jährlich an Dutzenden von Seminaren teilnehmen und exklusive Abonnenten-Events besuchen.' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Als Abonnent können Sie ohne zusätzliche Kosten an Dutzenden von US- und kanadischen Angeboten teilnehmen: Live-Online-Seminare, Self-Expression & Leadership Programme, exklusive Subscriber-Only-Seminare, On-Demand-Inhalte und mehr.', '*Sie können jederzeit nach 12 Monaten nach eigenem Ermessen kündigen. Abonnent-Rabatte gelten nur für US- und kanadische Kurse.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'Subscribe for only $39 per month*',
        subheading:
          'For the price of just a few seminars, each year you can participate in dozens of seminars, major discounts on weekend courses, exclusive subscriber events, and 24/7 On-Demand Content.',
      },
      {
        __component: 'blocks.cta-group',
        heading: 'Are you in Canada?',
        ctas: [
          {
            link: {
              kind: 'external',
              label: 'View Canadian Subscription Price',
              external_url: 'https://www.landmarkworldwide.com/subscription-canada',
              open_in_new_tab: true,
            },
            style: 'secondary',
          },
        ],
        background_style: 'dust-purple',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: [
          ...paras(
            'As a Subscriber, you can participate – at no additional cost – in any of dozens of US and Canadian offerings. Your subscription includes:',
          ),
          {
            type: 'list',
            format: 'unordered',
            children: [
              { type: 'list-item', children: [{ type: 'text', text: 'Live online seminars and events — standard 10-session seminars, Self-Expression & Leadership Programs, and Landmark Training Academy Courses (Leaders Training Program, Leading/Engagement/Contribution).' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'New Subscriber-Only monthly and quarterly live online seminars — Wisdom Inquiries, Movies with Distinctions, Community Conversations.' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'On-Demand Content that you can listen to or view 24/7.' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'Fun and surprisingly powerful AI Tools to support your transformation.' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'Special Subscriber offerings — interviews with individuals shaping our society, special events, conversations for sharing and connecting.' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'Special Subscriber Discounts off the tuition of some of our most popular courses.' }] } as never,
            ],
          },
          ...paras(
            '*You can cancel anytime at your discretion after 12-months. Select events may have an incremental fee required to participate. Subscriber Discounts off the tuition of courses only applies to US and Canadian courses.',
          ),
        ],
      },
      {
        __component: 'blocks.faq-accordion',
        heading: 'Subscription Frequently Asked Questions',
        items: [
          { question: 'Who can purchase a subscription?', answer: paras('People who have completed The Landmark Forum.') },
          { question: 'Is purchasing a subscription mandatory to participate in Landmark Programs?', answer: paras('No, the vast majority of our programs are available as stand-alone courses or seminars. However, subscribers also participate in subscriber-only events, on-demand content, AI tools, subscriber discounts, and more.') },
          { question: 'What do I do if I decide to cancel my subscription?', answer: paras('You can cancel your subscription at any time by contacting your local office, after completing the minimum 12-month commitment.') },
          { question: 'What forms of payment are accepted?', answer: paras('All major credit cards are accepted and you must have a credit card on file to participate in this program.') },
          { question: 'Who do I contact for more information?', answer: paras('Please contact the customer service team at (888) 234-8044 or customerservice@landmarkworldwide.com.') },
        ],
      },
    ],
  },

  // ─── /contactus ────────────────────────────────────────────────────────
  // Original page has a Kentico-rendered contact form; we render a hero +
  // right-rail contact channels rich-text. The structured lead-form block
  // requires a form_config relation seeded separately — deferred.
  {
    slug: '/contactus',
    title: 'Contact Us',
    meta_title: 'Contact Us — Landmark Worldwide',
    meta_description: 'Get in touch with Landmark Worldwide for course inquiries, press, or general information.',
    locales: {
      'de-DE': {
        title: 'Landmark kontaktieren',
        meta_title: 'Kontakt — Landmark Worldwide',
        meta_description: 'Nehmen Sie Kontakt mit Landmark Worldwide auf — für Kursanfragen, Presse oder allgemeine Informationen.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Landmark kontaktieren' },
          {
            __component: 'blocks.rich-text',
            width: 'narrow',
            align: 'left',
            body: paras(
              'Kontakt / Impressum: Für Anfragen zu Kursen, Terminen oder allgemeinen Informationen, kontaktieren Sie bitte unser Kundenserviceteam unter +49 (0)30 / 700 173 50 oder customerservice@landmarkworldwide.de.',
              'Für Presse-Anfragen wenden Sie sich bitte an press@landmarkworldwide.com.',
            ),
          },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'Contact Us',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          'How can we help you?',
          'Customer service inquiries: Please contact our customer service team at (888) 234-8044 or customerservice@landmarkworldwide.com.',
          'Press inquiries: For all media and press inquiries, please contact press@landmarkworldwide.com.',
          'Employment inquiries: To learn about employment opportunities at Landmark Worldwide, please visit our careers page.',
        ),
      },
    ],
  },

  // ─── /advanced-programs/evening-seminars ──────────────────────────────
  // Placeholder: full implementation would use seminar-catalog block with
  // ~30 seminar-instance entries seeded separately. For now: hero + intro.
  {
    slug: '/advanced-programs/evening-seminars',
    title: 'Evening Seminars',
    meta_title: 'Evening Seminars — Landmark Worldwide',
    meta_description: 'Landmark evening seminars take place over 10 evening sessions, offering an immediate difference in realizing what matters most to you.',
    locales: {
      'de-DE': {
        title: 'Abendseminar',
        meta_title: 'Abendseminar — Landmark Worldwide',
        meta_description: 'Das Landmark Seminarprogramm. Seminare finden in hunderten Orten weltweit statt und sind offen für alle Absolventen des Landmark Forums.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', eyebrow: 'Weiterführende Programme', headline: 'Abendseminar', subheading: 'Das Landmark Seminarprogramm.', image_filename: 'evening-seminar_hero.jpg' },
          {
            __component: 'blocks.rich-text', width: 'narrow', align: 'left',
            body: paras(
              'Seminare finden in hunderten Orten weltweit statt und sind offen für alle Absolventen des Landmark Forums. Mit 70.000 Teilnehmern jährlich ist das Landmark Seminarprogramm ein Schlüsselelement, das Landmark zu einer der größten und weitreichendsten Studiengemeinschaft weltweit macht.',
              'Die Seminare finden in 10 Abendsitzungen statt und ermöglichen es, die Inhalte im natürlichen Verlauf des Lebens aufzunehmen und anzuwenden. Jede Abendsitzung bietet Unterscheidungen, Gespräche und Übungen, die Teilnehmer sofort in die Tat umsetzen können.',
            ),
          },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        eyebrow: 'Advanced Programs',
        headline: 'Landmark Seminars',
        subheading: 'Seminars are designed for graduates of The Landmark Forum to extend, expand, and apply the work of the Forum to specific areas of focus.',
        image_filename: 'evening-seminar_hero.jpg',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          'Seminars occur in 10 evening sessions, allowing the content to be assimilated and applied during the natural course of life. Each evening session provides distinctions, conversations, and exercises participants can immediately put into action.',
          'For a complete list of available evening seminars in your region, please check the Course Schedule or contact your local office.',
        ),
      },
    ],
  },

  // ─── /advanced-programs/master-class-series ────────────────────────────
  {
    slug: '/advanced-programs/master-class-series',
    title: 'Master Class Series',
    meta_title: 'Master Class Series — Landmark Worldwide',
    meta_description: 'Each of these 10-session seminars is led by two of our most senior and distinguished Leaders.',
    locales: {
      'de-DE': {
        title: 'Master-Class-Reihe',
        meta_title: 'Master-Class-Reihe — Landmark Worldwide',
        meta_description: 'Jedes dieser 10-teiligen Seminare wird von zwei unserer erfahrensten und angesehensten Leiter geleitet.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', eyebrow: 'Weiterführende Programme', headline: 'Master-Class-Reihe', subheading: 'Jedes dieser 10-teiligen Seminare wird von zwei unserer erfahrensten und angesehensten Leiter geleitet.', image_filename: '01-Online-Hero1200x648.jpg' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Die Master-Class-Reihe bietet zehnteilige Seminare, die von zwei unserer erfahrensten und angesehensten Leiter geführt werden — eine tiefe Auseinandersetzung mit spezifischen Bereichen der Untersuchung, Praxis und Transformation.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        eyebrow: 'Advanced Programs',
        headline: 'Master Class Series',
        subheading: 'As the name suggests, each of these 10-session seminars is led by two of our most senior and distinguished Leaders.',
        image_filename: '01-Online-Hero1200x648.jpg',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          'The Master Class Series offers ten-session seminars led by two of our most senior and distinguished Leaders, providing a deep dive into specific areas of inquiry, practice, and transformation.',
          'For the current Master Class Series schedule and to register, please check the Course Schedule or contact your local office.',
        ),
      },
    ],
  },

  // ─── /privacypolicy (legal) ───────────────────────────────────────────
  {
    slug: '/privacypolicy',
    title: 'Privacy Policy',
    page_kind: 'legal',
    meta_title: 'Privacy Policy — Landmark Worldwide',
    meta_description: 'How Landmark collects, uses, and protects your personal information.',
    locales: {
      'de-DE': {
        title: 'Datenschutzrichtlinie',
        meta_title: 'Datenschutzrichtlinie — Landmark Worldwide',
        meta_description: 'Wie Landmark Ihre personenbezogenen Daten erhebt, verwendet und schützt.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Landmark Globale Datenschutzrichtlinie' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Diese Datenschutzrichtlinie beschreibt, wie Landmark Worldwide Ihre personenbezogenen Daten erhebt, verwendet und offenlegt, wenn Sie unsere Website besuchen, unsere Dienste nutzen oder einen Kauf auf landmarkworldwide.de tätigen. Der vollständige Text ist auf landmarkworldwide.de/privacy-policy verfügbar.', 'Bei Fragen zum Datenschutz wenden Sie sich bitte an privacy@landmarkworldwide.com.') },
        ],
      },
    },
    blocks: [
      { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Privacy Policy' },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          "This Privacy Policy describes how Landmark Worldwide collects, uses, and discloses your personal information when you visit, use our services, or make a purchase from landmarkworldwide.com. The full text of the current Privacy Policy is available from the official Landmark site at landmarkworldwide.com/privacypolicy.",
          'For privacy-related inquiries, please contact privacy@landmarkworldwide.com.',
        ),
      },
    ],
  },

  // ─── /terms-of-use (legal) ────────────────────────────────────────────
  {
    slug: '/terms-of-use',
    title: 'Terms of Use',
    page_kind: 'legal',
    meta_title: 'Terms of Use — Landmark Worldwide',
    meta_description: 'Terms governing your use of landmarkworldwide.com.',
    locales: {
      'de-DE': {
        title: 'Nutzungsbedingungen',
        meta_title: 'Nutzungsbedingungen — Landmark Worldwide',
        meta_description: 'Bedingungen für die Nutzung von landmarkworldwide.de.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Nutzungsbedingungen' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Diese Nutzungsbedingungen regeln Ihren Zugriff auf und Ihre Nutzung von landmarkworldwide.de. Durch den Zugriff auf oder die Nutzung der Website erklären Sie sich an diese Bedingungen gebunden. Der vollständige Text ist auf landmarkworldwide.de/terms-of-use verfügbar.') },
        ],
      },
    },
    blocks: [
      { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Terms of Use' },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          "These Terms of Use govern your access to and use of landmarkworldwide.com. By accessing or using the site, you agree to be bound by these terms. The full text of the current Terms of Use is available from the official Landmark site at landmarkworldwide.com/terms-of-use.",
        ),
      },
    ],
  },

  // ─── /about-us/meet-our-faculty ───────────────────────────────────────
  // Placeholder: faculty-grid block requires api::leader entries seeded
  // first. For now: hero + intro + CTA to "Become a Leader".
  {
    slug: '/about-us/meet-our-faculty',
    title: 'Our Leaders',
    page_kind: 'about',
    meta_title: 'Meet Our Leaders — Landmark Worldwide',
    meta_description: "Landmark's programs are created out of a commitment to bring about a shift in what's possible in being human.",
    locales: {
      'de-DE': {
        title: 'Die Landmark-Fakultät',
        meta_title: 'Die Landmark-Fakultät — Landmark Worldwide',
        meta_description: 'Die Schulleitung des Landmark Forums und der Fortgeschrittenenkurse. Dynamisch und effizient.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', eyebrow: 'Über uns', headline: 'Dynamisch und effizient.', subheading: 'Die Landmark-Fakultät – Die Schulleitung des Landmark Forums und der Fortgeschrittenenkurse.' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Unsere Programmdirektoren vermitteln unsere bahnbrechende Landmark-Methodologie und führen Gruppendiskussionen, die mitreißen, beflügeln und für jeden Teilnehmer durchschlagende Erfolge produzieren. Unsere Fakultät erzielt kontinuierlich begeistertes Feedback von allen Teilnehmern – sowohl für die unnachahmliche Art der Kommunikation, als auch für die Spitzenqualität des Lehrmaterials.', 'Einem kürzlichen Industriereport der Marketdata Enterprises zufolge ist „Landmark eine der namhaftesten Schulungseinrichtungen der Branche, mit mehr als 760 Schulungsleitern rund um die Welt."') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'Our Leaders',
        subheading: "Landmark's programs are created out of a commitment to bring about a shift in what's possible in being human. Leaders of Landmark's programs create the space in which those breakthroughs can happen.",
      },
      {
        __component: 'blocks.cta-group',
        heading: 'Interested in becoming a Landmark Forum or Advanced Course leader?',
        ctas: [
          {
            link: {
              kind: 'external',
              label: 'More about Becoming a Leader',
              external_url: '/advanced-programs/landmark-training-academy',
            },
          },
        ],
        background_style: 'accent',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          "Our faculty roster will appear here once individual Leader profiles are seeded into the CMS. In the meantime, learn more about becoming a Landmark Forum or Advanced Course leader through the Landmark Training Academy.",
        ),
      },
    ],
  },

  // ─── /contactusoffices ────────────────────────────────────────────────
  // Placeholder: office-locator block requires api::office entries seeded
  // first. For now: hero + intro.
  {
    slug: '/contactusoffices',
    title: 'Contact Us',
    meta_title: 'Contact Landmark Offices — Landmark Worldwide',
    meta_description: 'Find a Landmark office in your region.',
    locales: {
      'de-DE': {
        title: 'Landmark-Büros kontaktieren',
        meta_title: 'Landmark-Büros kontaktieren — Landmark Worldwide',
        meta_description: 'Finden Sie ein Landmark-Büro in Ihrer Region.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Landmark-Büros kontaktieren' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Landmark betreibt Büros in über 125 Städten weltweit. Um ein Büro in Ihrer Nähe zu finden, besuchen Sie bitte landmarkworldwide.com/contactusoffices oder kontaktieren Sie unsere Hauptlinie für Kundenservice unter (888) 234-8044.') },
        ],
      },
    },
    blocks: [
      { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Contact Us' },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          "Landmark operates offices in over 125 cities worldwide. To find an office near you, please visit landmarkworldwide.com/contactusoffices or contact our main customer service line at (888) 234-8044.",
        ),
      },
    ],
  },

  // ─── /about-us/independent-research ───────────────────────────────────
  {
    slug: '/about-us/independent-research',
    title: 'Independent Research',
    page_kind: 'research',
    meta_title: 'Independent Research — Landmark Worldwide',
    meta_description: "Landmark's programs have been the subjects of several independent research studies.",
    locales: {
      'de-DE': {
        title: 'Studien und Artikel',
        meta_title: '94 % unserer Teilnehmer — Landmark Worldwide',
        meta_description: 'Publikationen über Landmark. Unabhängige Studien und Pressebeiträge.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: '94 % unserer Teilnehmer', subheading: 'Publikationen über Landmark.' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Die Landmark-Programme waren Gegenstand mehrerer unabhängiger Forschungsstudien — durchgeführt von Organisationen wie Yankelovich, Inc., der Talent Foundation, IMC, Harris Interactive, Robert Marzano, USC und der Harvard Business School.', 'Eine vollständige Bibliografie unabhängiger Studien wird hier verfügbar sein, sobald einzelne Studieneinträge ins CMS aufgenommen wurden.') },
        ],
      },
    },
    blocks: [
      { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Independent Research' },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          "Landmark's programs have been the subjects of several independent research studies conducted by organizations including Yankelovich, Inc., the Talent Foundation, IMC, Harris Interactive, Robert Marzano, USC, and Harvard Business School.",
          'A complete bibliography of independent research studies will be available here once individual study entries are seeded into the CMS.',
        ),
      },
    ],
  },

  // ─── /about-us/newsroom ───────────────────────────────────────────────
  {
    slug: '/about-us/newsroom',
    title: 'Newsroom',
    page_kind: 'newsroom',
    meta_title: 'Newsroom — Landmark Worldwide',
    meta_description: 'See where Landmark or its Participants have been in the news.',
    locales: {
      'de-DE': {
        title: 'Presse',
        meta_title: 'Presse — Landmark Worldwide',
        meta_description: 'Erfahren Sie, wo Landmark oder seine Teilnehmer in den Medien waren.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Presse' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Erfahren Sie, wo Landmark oder seine Teilnehmer in den Medien waren. Aktuelle Pressespiegel und Pressemitteilungen werden hier angezeigt, sobald einzelne Artikeleinträge in das CMS aufgenommen wurden.', 'Bei Presse-Anfragen wenden Sie sich an: press@landmarkworldwide.com.') },
        ],
      },
    },
    blocks: [
      { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Newsroom' },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          'See where Landmark or its Participants have been in the news. Recent press coverage and press releases will appear here once individual article entries are seeded into the CMS.',
          'For press inquiries: Anne Fischer, anne@landmarkworldwide.com, (888) 234-8044. For high-resolution images, please contact press@landmarkworldwide.com.',
        ),
      },
    ],
  },

  // ─── /about-us/what-people-say ─────────────────────────────────────────
  {
    slug: '/about-us/what-people-say',
    title: 'What People Say',
    page_kind: 'about',
    meta_title: 'What People Say — Landmark Worldwide',
    meta_description: 'Forum Graduates continue to experience breakthrough results year after year.',
    locales: {
      'de-DE': {
        title: 'Was die Menschen sagen',
        meta_title: 'Was die Menschen sagen — Landmark Worldwide',
        meta_description: 'Teilnehmer berichten. Das Landmark Forum – Meinungen über uns.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Was die Menschen sagen', subheading: 'Absolventen des Landmark Forums erleben Jahr für Jahr Durchbrucherfolge. Diese Absolventen möchten ihre Durchbrüche, ihre Geschichten und das, wofür sie sich engagieren, mit Ihnen teilen.' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Hier finden Sie die Stimmen unserer Absolventen — Geschichten von Menschen, die das Landmark Forum besucht haben und über die Veränderungen in ihrem Leben sprechen.', 'Video-Testimonials werden hier erscheinen, sobald einzelne Testimonial-Einträge in das CMS aufgenommen wurden.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'What People Say',
        subheading: 'Forum Graduates continue to experience breakthrough results year after year. These graduates want to share their breakthroughs, their stories, and what they are committed to, with you.',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          'Featured graduate stories include Mike Posner (Singer, Songwriter, and Record Producer), Red Whittaker (Roboticist), Aspen Matis (Author), Alan Menken (Composer), and Peri Steffenhagen.',
          'Video testimonials from Forum graduates Timettra, Scott, Nanae, Adrian, Gina, Omari, and Vincent will appear here once testimonial entries are seeded into the CMS.',
        ),
      },
    ],
  },

  // ─── /advanced-programs/personal-coaching-program ──────────────────────
  // Complex page with 8 distinct sections in the original. We seed a
  // condensed version: hero + question-callout + benefit list (rich-text)
  // + how-it-works + CTA. Full benefit-grid + coach-grid + lead-form
  // build-out is deferred to a follow-up batch.
  {
    slug: '/advanced-programs/personal-coaching-program',
    title: 'Personal Performance Coaching',
    meta_title: 'Personal Performance Coaching — Landmark Worldwide',
    meta_description: 'Take your vision and commitments and invest them with new possibility and power. Landmark Personal Performance Coaching.',
    locales: {
      'de-DE': {
        title: 'Persönliches Performance-Coaching',
        meta_title: 'Persönliches Performance-Coaching — Landmark Worldwide',
        meta_description: 'Geben Sie Ihren Visionen und Verpflichtungen neue Möglichkeiten und Kraft. Landmark Persönliches Performance-Coaching.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', eyebrow: 'Landmark Persönliches Performance-Coaching', headline: 'Geben Sie Ihren Visionen und Verpflichtungen neue Möglichkeiten und Kraft.' },
          { __component: 'blocks.question-callout', question: 'Erleben Sie alle Durchbrüche, die für ein Leben nach Ihrem eigenen Konzept notwendig sind?', body: paras('Was wäre, wenn Sie einen Landmark-Coach als Champion hätten — einen Champion dafür, dass Ihr Leben in Erfüllung dessen gelebt wird, was Ihnen wichtig ist?'), background_style: 'limestone', alignment: 'center' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Maßgeschneidert für Absolventen des Landmark Forums und durchgeführt in bequem geplanten Telefonsitzungen — Landmark Personal Coaching ist in verschiedenen Paketen ab einer 10-Sessions-Verpflichtung zu 3.400 USD verfügbar.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        eyebrow: 'Landmark Personal Performance Coaching',
        headline: 'Take your vision and commitments and invest them with new possibility and power.',
      },
      {
        __component: 'blocks.question-callout',
        question: 'Are you experiencing all of the breakthroughs necessary for a life of your design?',
        body: paras(
          'What if you had a Landmark Coach as a champion — a champion for your life being lived in fulfillment of what matters to you, reliably realizing your goals, objectives and intentions? Coaching is at times that work for you. Thousands of Landmark graduates have found that using a Landmark Personal Coach over time creates a clearing for unforeseen miracles and breakthroughs. Landmark Personal Performance Coaching is convenient — just a phone call away.',
        ),
        background_style: 'limestone',
        alignment: 'center',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: [
          ...paras('Your Landmark Personal Coach is Committed to You Experiencing Breakthroughs:'),
          {
            type: 'list',
            format: 'unordered',
            children: [
              { type: 'list-item', children: [{ type: 'text', text: 'Accessing excellence in your personal performance' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'Confidence in your ability to communicate, collaborate, and lead with effectiveness' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'Experiencing an effectiveness and ease in your personal and professional relationships' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'Being at ease with life transitions and embracing new horizons' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: "Being unstoppable in making the difference you're out to make" }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'Living a life of health, fitness, and vitality' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'Seeing a particular passion come to life' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: "The distinctions of all the Landmark's programs that you have participated in, come to life in the fulfillment of your goals" }] } as never,
            ],
          },
        ],
      },
      {
        __component: 'blocks.cta-group',
        heading: 'Ready to get started?',
        subheading: 'Landmark Personal Performance Coaching builds on your passions, emboldens your self-expression, and celebrates your accomplishments.',
        ctas: [
          { link: { kind: 'anchor', label: 'Get Started', anchor_id: 'personalcoaching-form' } },
        ],
        background_style: 'dust-purple',
      },
      {
        __component: 'blocks.two-column',
        media_position: 'left',
        media_image_filename: 'GettyImages-540532122_12-19-2024.jpg',
        heading: 'How Landmark Personal Coaching Works',
        body: paras(
          'In a powerful and dynamic one-to-one interchange, Landmark coaches work with you to clarify and powerfully align your goals and objectives with what really matters to you. Landmark coaches listen to widen perspectives and explore what you want to focus on, what you\'re passionate about, where you find yourself getting stuck, and which structures, practices, and timeframes will support you in achieving those results.',
          "Create a short- or long-term coaching relationship to empower you in fulfilling your ongoing goals and objectives. Custom-tailored for graduates of The Landmark Forum and delivered in conveniently scheduled phone sessions, Landmark Personal Coaching is available in various packages starting from a 10-session engagement at $3,400 USD.",
        ),
        cta: {
          link: { kind: 'anchor', label: 'Request a personal introduction today', anchor_id: 'personalcoaching-form' },
        },
      },
    ],
  },

  // ─── /about-us/corporate-consulting ───────────────────────────────────
  {
    slug: '/about-us/corporate-consulting',
    title: 'Corporate Consulting',
    page_kind: 'about',
    meta_title: 'Corporate Consulting — Landmark Worldwide',
    meta_description:
      "Vanto Group, Landmark's wholly owned global consulting firm, partners with teams and organizations to achieve extraordinary business breakthroughs.",
    locales: {
      'de-DE': {
        title: 'Unternehmensberatung',
        meta_title: 'Unternehmensberatung — Landmark Worldwide',
        meta_description: 'Vanto Group, Landmarks weltweit tätiges Beratungsunternehmen, partnert mit Teams und Organisationen, um außergewöhnliche Geschäftsdurchbrüche zu erreichen.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Unternehmensberatung' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Während Landmark Einzelpersonen befähigt, wahrhaft außergewöhnliche Durchbrüche in ihrem persönlichen Leben zu erzielen, partnert Landmarks vollständig im Eigentum stehende globale Beratungsfirma Vanto Group mit Teams und Organisationen, um außergewöhnliche Geschäftsdurchbrüche zu erreichen.') },
          { __component: 'blocks.cta-group', ctas: [{ link: { kind: 'external', label: 'Mehr erfahren', external_url: 'http://www.vantogroup.com/' } }], background_style: 'default' },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'Corporate Consulting',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          "While Landmark enables individuals to produce truly extraordinary breakthroughs in their personal lives, Landmark's wholly owned global consulting firm, Vanto Group, partners with teams and organizations to achieve extraordinary business breakthroughs. By applying Landmark's unique methodology to address business challenges, Vanto Group enables its clients to create unprecedented results in areas like growth, innovation, organizational resilience, and business transformation, all while creating an exceptional quality of life for people at work. Vanto Group works with organizations of all sizes in virtually every industry.",
        ),
      },
      {
        __component: 'blocks.cta-group',
        ctas: [
          {
            link: {
              kind: 'external',
              label: 'Find out More',
              external_url: 'http://www.vantogroup.com/',
            },
          },
        ],
        background_style: 'default',
      },
    ],
  },

  // ─── /about-us/resources ──────────────────────────────────────────────
  {
    slug: '/about-us/resources',
    title: 'Resources',
    page_kind: 'resources',
    meta_title: 'Resources — Landmark Worldwide',
    meta_description:
      'Brochures, syllabus, books by Landmark Forum leaders, books by graduates, and more.',
    locales: {
      'de-DE': {
        title: 'Ressourcen',
        meta_title: 'Ressourcen — Landmark Worldwide',
        meta_description: 'Broschüren, Lehrpläne, Bücher von Landmark Forum Leitern, Bücher von Absolventen und mehr.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Ressourcen' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Laden Sie Kursinformationen herunter, sehen Sie Bücher von Landmark Forum Leitern und Absolventen oder erfahren Sie mehr über die Erfahrung des Landmark Forums durch das Teilen anderer.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'Resources',
      },
      {
        __component: 'blocks.related-links',
        heading: 'Resources',
        display_mode: 'bullets',
        links: [
          {
            link: {
              kind: 'external',
              label: 'Learn More About The Landmark Forum',
              external_url: '/about-us/resources/learn-more-about-the-landmark-forum',
            },
            heading: 'Learn More About The Landmark Forum',
            description:
              'Download The Landmark Forum Brochure, a Day-by-Day Course Syllabus, or Independent Studies about The Landmark Forum.',
          },
          {
            link: {
              kind: 'external',
              label: 'Landmark Books by Landmark Forum Leaders',
              external_url: '/about-us/resources/landmark-books-by-landmark-forum-leaders',
            },
            heading: 'Landmark Books by Landmark Forum Leaders',
            description:
              "In Insights & Distinctions, Landmark Forum leaders point out what's possible if we step outside of what we know, and embrace our capacity to bring forth an entirely new possibility for living.",
          },
          {
            link: {
              kind: 'external',
              label: 'Books by Landmark Graduates',
              external_url: '/about-us/resources/books-by-landmark-graduates',
            },
            heading: 'Books by Landmark Graduates',
            description: 'Find books on a myriad of interesting subjects.',
          },
          {
            link: {
              kind: 'external',
              label: 'Sharing about The Landmark Forum',
              external_url: '/about-us/resources/sharing-about-the-landmark-forum',
            },
            heading: 'Sharing about The Landmark Forum',
            description:
              'People often share about their Landmark Forum experience from many angles or dimensions — the difference it made for them, how it works differently with various interests and goals, the breakthroughs that are possible.',
          },
        ],
      },
    ],
  },

  // ─── /the-landmark-forum/how-the-forum-works ───────────────────────────
  {
    slug: '/the-landmark-forum/how-the-forum-works',
    title: 'How the Forum Works',
    meta_title: 'How the Landmark Forum Works — Landmark Worldwide',
    meta_description:
      "Landmark's unique breakthrough ideas and methodologies. A practical methodology for producing breakthroughs in people's lives.",
    locales: {
      'de-DE': {
        title: 'Wie das Forum funktioniert',
        meta_title: 'Wie das Landmark Forum funktioniert',
        meta_description: 'Landmarks einzigartige bahnbrechende Ideen und Methoden. Eine praktische Methode, um Durchbrüche im Leben der Menschen zu erzielen.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Wie das Forum funktioniert', subheading: 'Landmarks einzigartige bahnbrechende Ideen und Methoden.' },
          { __component: 'blocks.two-column', media_position: 'left', media_image_filename: 'theForum_herov2.jpeg', body: paras('Das Landmark Forum bietet eine praktische Methode, um Durchbrüche im Leben der Menschen zu erzielen — Errungenschaften, die außergewöhnlich und außerhalb des Vorhersehbaren liegen.', 'Durch das Engagement mit getesteten und bewährten Ideen und Methoden entdecken die Teilnehmer blinde Flecken in ihrer Effektivität, Leistung und Zufriedenheit im Leben.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'How the Forum Works',
        subheading: "Landmark's Unique Breakthrough Ideas & Methodologies",
      },
      {
        __component: 'blocks.two-column',
        media_position: 'left',
        media_image_filename: 'theForum_herov2.jpeg',
        heading: '',
        body: paras(
          "The Landmark Forum offers a practical methodology for producing breakthroughs in people's lives — achievements that are extraordinary, outside of what's predictable. The Landmark Forum is grounded in a model of transformative learning — a way of learning that gives people an awareness of the basic structures in which they know, think, and act.",
          "Through engaging in tested and proven ideas and methodologies, participants discover blind spots to their effectiveness, performance, and overall satisfaction in life. From that awareness comes a fundamental shift that leaves people fulfilling on those matters that are most important to them. Participants find themselves with an expanded quality of life, and able to think and act beyond existing views and limits — in their personal lives, their work and professions, their relationships, and other areas of interest.",
        ),
      },
      FORUM_REGISTER_CTA,
    ],
  },

  // ─── /the-landmark-forum/who-benefits ──────────────────────────────────
  {
    slug: '/the-landmark-forum/who-benefits',
    title: 'Who Benefits',
    meta_title: 'Who Benefits from the Landmark Forum — Landmark Worldwide',
    meta_description:
      '3.5 million people on 6 continents, from all walks of life, have participated in Landmark programs.',
    locales: {
      'de-DE': {
        title: 'Wer profitiert',
        meta_title: 'Wer profitiert vom Landmark Forum',
        meta_description: '3,5 Millionen Menschen auf 6 Kontinenten — aus allen Lebensbereichen — haben an Landmark-Programmen teilgenommen.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: '3,5 Millionen Menschen auf 6 Kontinenten,', subheading: 'aus allen Lebensbereichen — haben an Landmark-Programmen teilgenommen.' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Wir haben in unserer Forschung festgestellt, dass die Menschen, die am Landmark Forum teilnehmen, das Leben als fortlaufende Chance betrachten. Sie sind neugierig, daran interessiert, den Verlauf ihres Lebens zu gestalten, und engagieren sich für ein Leben in Fülle.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: '3.5 Million People on 6 Continents,',
        subheading: 'from all walks of life, have participated in Landmark programs',
      },
      {
        __component: 'blocks.two-column',
        media_position: 'left',
        media_image_filename: 'GettyImages-109722746.jpeg',
        heading: 'Who Benefits',
        body: [
          ...paras(
            'We have found overall in our research that the kinds of people who participate in The Landmark Forum are those who consider life an ongoing opportunity:',
          ),
          // Strapi blocks-field list shape: each child is a list-item with
          // its own text children. Direct text children at list level are
          // rejected by the validator.
          {
            type: 'list',
            format: 'unordered',
            children: [
              { type: 'list-item', children: [{ type: 'text', text: 'They are people not satisfied with reaching a particular plateau — they see life as an opportunity to keep learning. Their interests may range from communicating and relating more effectively to going beyond their current levels of performance.' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'Others are curious. They like what they see and hear from their friends, and they want to find out about it for themselves.' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'They are people who have a high interest in shaping the course of their lives.' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'Others are interested in giving themselves a certain advantage or edge in dealing effectively with, and even embracing, change.' }] } as never,
              { type: 'list-item', children: [{ type: 'text', text: 'They are people interested in living life fully; in making the right choices and pursuing what is important to them.' }] } as never,
            ],
          },
        ],
      },
      FORUM_REGISTER_CTA,
    ],
  },

  // ─── /about-us/company-overview ───────────────────────────────────────
  {
    slug: '/about-us/company-overview',
    title: 'Landmark Company Overview',
    page_kind: 'about',
    meta_title: 'Company Overview — Landmark Worldwide',
    meta_description:
      "Landmark Worldwide is an international personal and professional growth, training and development company — a global educational enterprise.",
    locales: {
      'de-DE': {
        title: 'Landmark Unternehmensprofil',
        meta_title: 'Unternehmensprofil — Landmark Worldwide',
        meta_description: 'Landmark Worldwide ist ein internationales Unternehmen für persönliches und berufliches Wachstum, Schulung und Entwicklung — ein globales Bildungsunternehmen.',
        blocks: [
          { __component: 'blocks.hero', variant: 'left-aligned', headline: 'Landmark Unternehmensprofil', subheading: 'Landmark Worldwide ist ein internationales Unternehmen für persönliches und berufliches Wachstum — verpflichtet dem Grundsatz, dass Menschen die Möglichkeit zu Erfolg, Erfüllung und Größe haben.' },
          { __component: 'blocks.rich-text', width: 'narrow', align: 'left', body: paras('Landmark bietet das Landmark Forum, Seminare und Kurse an, die innovativ, effektiv und sofort relevant sind. Die Ideen, Erkenntnisse und Unterscheidungen, auf denen die Landmark-Technologie basiert, und die erzielten Ergebnisse machen Landmark zu einem Marktführer und Innovator.', 'Mit Hauptsitz in San Francisco bietet Landmark Programme in mehr als 125 Städten weltweit über Büros an. Darüber hinaus bietet Vanto Group als hundertprozentige Tochtergesellschaft internationale Unternehmensberatung an.', 'Landmark ist ein gewinnorientiertes Unternehmen, das zu 100 % im Besitz von über 600 Mitarbeitern durch einen Employee Stock Ownership Plan (ESOP) und ähnliche internationale Pläne ist.') },
        ],
      },
    },
    blocks: [
      {
        __component: 'blocks.hero',
        variant: 'left-aligned',
        headline: 'Landmark Company Overview',
        subheading:
          'Landmark Worldwide is an international personal and professional growth, training and development company — a global educational enterprise committed to the fundamental principle that people have the possibility of success, fulfillment and greatness.',
      },
      {
        __component: 'blocks.rich-text',
        width: 'narrow',
        align: 'left',
        body: paras(
          "It offers The Landmark Forum, seminars, and courses that are innovative, effective and immediately relevant. The ideas, insights and distinctions on which Landmark's technology are based and the results they have produced make Landmark a leader and innovator in its field.",
          'As featured in top media including The New York Times, The Wall Street Journal, TIME magazine, The London Observer and The Sydney Morning Herald, Landmark is recognized as a global brand name. Headquartered in San Francisco, Landmark offers programs in more than 125 cities via offices worldwide. In addition, Vanto Group, a wholly owned subsidiary, offers corporate consulting internationally. Millions of people on six continents have participated in The Landmark Forum, Landmark seminars, and Landmark courses.',
          "Landmark is a for-profit company 100% owned by over 600 employees through an Employee Stock Ownership Plan (ESOP) and similar international plans. The organization's executive team reports to a Board of Directors that is elected annually by the ESOP.",
          'Landmark is acknowledged as having the best leaders in the business. Each year, more than 193,000 people participate in its courses worldwide.',
        ),
      },
    ],
  },
];
