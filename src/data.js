export const projects = [
  {
    name: 'Holomoc Website Revamp',
    type: 'Company site',
    sub: 'Product catalog, CMS and AI chatbot',
    client: 'Holomoc',
    period: 'Nov 2026 to Dec 2026',
    status: 'Live',
    img: '/work/holomoc.jpg',
    logo: '/logos/holomoc.svg',
    text: 'Redesigned and rebuilt the website of Holomoc from scratch. Holomoc is an immersive AI integrator in Jakarta that delivers projection mapping, interactive displays, 3D and AI solutions. The site now has a searchable product catalog, a CMS for every page, and bilingual content in English and Indonesian.',
    points: ['27 product catalog with categories', 'Page and microsite blocks editable in the CMS', 'English and Indonesian content'],
    stack: ['Laravel 12', 'Blade', 'Bootstrap', 'Custom CMS'],
    live: 'https://holomoc.com',
  },
  {
    name: 'MAHA Islamic School',
    type: 'School',
    sub: 'School website with CMS and online admissions',
    client: 'MAHA Islamic School',
    period: 'Nov 2026 to Dec 2026',
    status: 'In progress',
    img: '/work/maha.jpg',
    logo: '/logos/maha.png',
    video: '/videos/maha-school.mp4',
    text: 'Designed and built the website of MAHA Islamic School from scratch. MAHA is an early childhood Islamic school (playgroup and kindergarten) in Bintaro, South Tangerang. It combines a warm public site with an admin CMS, online admissions and an automatic Instagram feed.',
    points: ['Online admissions (PPDB) with admin review', 'Admin CMS for every section', 'Instagram feed on the homepage'],
    stack: ['Laravel 13', 'Inertia', 'React', 'PostgreSQL'],
  },
  {
    name: 'Rahmadhatul Aisy Tahfidz School',
    type: 'School',
    sub: 'Foundation website with online admissions',
    client: 'Yayasan Rahmadhatul Aisy',
    period: 'Nov 2026 to Dec 2026',
    status: 'In progress',
    img: '/work/tahra.jpg',
    logo: '/logos/tahra.png',
    text: 'Official website for Yayasan Rahmadhatul Aisy, a Tahfidz school foundation running kindergarten, elementary and junior high units. I built the full stack: public pages for each unit, an online admissions flow and an admin panel to manage applicants.',
    points: ['One public section per school unit', 'Online admissions (PPDB) for three levels', 'Admin panel for applicants and content'],
    stack: ['Laravel 13', 'Inertia', 'React', 'PostgreSQL'],
  },
  {
    name: 'Hololabs',
    type: 'Booking and ticketing',
    sub: 'Immersive show website and seat reservation',
    client: 'Hololabs',
    period: 'Aug 2026 to Nov 2026',
    status: 'Live',
    img: '/work/hololabs.jpg',
    logo: '/logos/hololabs.png',
    text: 'Hololabs is an immersive AI experience venue with a 90 minute live show that combines projection video, an interactive DJ performance, AI avatar chat, a smart home demo and custom 3D printing. I built the website and the booking engine behind it.',
    points: ['13 seats per show, two shows a day', 'Full sessions auto route to the next free show', 'Manual transfer confirmation and admin panel'],
    stack: ['Next.js 15', 'React 19', 'PostgreSQL', 'Drizzle', 'Three.js'],
    live: 'https://hololabs.id',
  },
  {
    name: 'Kelas Bermain',
    type: 'Booking and ticketing',
    sub: 'Event registration and ticketing platform',
    client: 'Kelas Bermain',
    period: 'Sep 2026 to Nov 2026',
    status: 'Live',
    img: '/work/kelasbermain.jpg',
    logo: '/logos/kelasbermain.png',
    text: 'Designed and built the website and registration platform of Kelas Bermain, a creative learning activity for children aged 3 to 15 in Jabodetabek. Parents register by QR, pay by transfer and check in at the venue, while staff run everything from an internal ERP.',
    points: ['Registration, payment proof and check in', 'Certificate verification for parents', 'Internal ERP: events, children, vouchers, affiliates'],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    live: 'https://kelasbermain.id',
  },
  {
    name: 'Krista Food Games',
    type: 'Booth games',
    sub: 'Interactive booth games for Foopak',
    client: 'Sinar Mas APP (Foopak)',
    period: 'Sep 2026 to Nov 2026',
    status: 'Live',
    img: '/work/krista.jpg',
    logo: '/logos/sinarmas.png',
    video: '/videos/krista-food-games.mp4',
    text: 'An interactive web based booth experience built for Sinar Mas APP (Foopak) at Krista InterFOOD 2026 in PIK, Tangerang. I developed the full stack: a touchscreen visitor app with two games, phone number registration that auto fills on return visits, and an admin side.',
    points: ['Stop at 10.00 and Memory Match games', 'Phone number registration with auto fill', 'Built for a touchscreen kiosk, in three languages'],
    stack: ['Laravel 13', 'Inertia', 'React', 'Three.js', 'PostgreSQL'],
    live: 'https://kristafoodgamesv5.vercel.app',
  },
  {
    name: 'Spero.id',
    type: 'Company site',
    sub: 'Company profile website with a full CMS',
    client: 'PT Spero Mahakarya Nusantara',
    period: 'Oct 2026 to Nov 2026',
    status: 'Live',
    img: '/work/spero.jpg',
    logo: '/logos/spero.png',
    video: '/videos/compro-spero.mp4',
    text: 'The company profile website of PT Spero Mahakarya Nusantara, an IT consultancy covering software, IoT, 3D and interactive experiences. Every word, section and colour can be changed from the CMS, in English and Indonesian, with draft, preview and publish.',
    points: ['19 section types, editable and reorderable', 'Version history with restore', 'Instagram posts synced into the Update page'],
    stack: ['Laravel 12', 'Filament 5', 'MySQL'],
    live: 'https://spero.id',
  },
  {
    name: 'Skillage Laundry',
    type: 'Business system',
    sub: 'Laundry billing and finance system for a pesantren',
    client: 'SMK Skill Village Islamic School',
    period: 'Jul 2026 to Sep 2026',
    status: 'Live',
    img: '/work/skillage.jpg',
    logo: '/logos/skillage.png',
    text: 'Internal system that runs the laundry service of Skill Village Islamic School. It records student and teacher laundry, generates monthly bills, and tracks payments, expenses and profit and loss. It is still used by the admin team every day.',
    points: ['Student and teacher master data', 'Laundry transactions with status tracking and monthly billing', 'Expenses, cashbook and profit and loss with Excel export'],
    stack: ['Laravel 13', 'Blade', 'Tailwind CSS', 'Alpine.js'],
  },
]

// research and development work for clients that is not a software build; each one counts as a client in the stats
export const rnd = [
  { name: 'MITA, Microbit Accident Avoider', client: 'Ministry of Transportation, Republic of Indonesia', link: '/mita.html', year: 2024 },
]

export const jobs = [
  {
    org: 'PT Spero Mahakarya Nusantara', logo: '/logos/spero.png', place: '8 months',
    roles: [
      {
        title: 'Full Stack Web Developer', meta: 'Contract · Sep 2026 to Dec 2026', now: true,
        text: 'Build and deploy client web products end to end, from database design and admin CMS to production. Delivered 6 live projects, with 2 more in progress, for corporate, event and school clients.',
        points: [
          'Kelas Bermain (kelasbermain.id): Built registration and ticketing for a children\'s learning program (ages 3 to 15): QR registration, payment proof, venue check in, certificate verification and an internal ERP. Processed 200+ children and over Rp85 million in website payments.',
          'Krista Food Games: Built a touchscreen booth app for Sinar Mas APP (Foopak) at Krista InterFOOD 2026: 2 games, phone number registration with auto fill, 3 languages. Reached 163 registered visitors and 673 plays in 4 days, with 98% playing at least one game.',
          'Skillage Laundry: Built a laundry management and finance system for a boarding school: weight based order tracking, automated monthly settlement with a 12 kg subsidy split to parents, cashbook, profit and loss reports. Serves 114 active users and has processed over Rp34 million in transactions since July 2026.',
          'Hololabs (hololabs.id): Built the website and booking engine for an immersive AI venue: per show seat quotas, automatic rerouting to the next free show, transfer confirmation, admin panel.',
          'Holomoc (holomoc.com): Rebuilt the company site for an immersive AI integrator, with a 27 product catalog and a CMS for every page.',
          'Spero.id: Built a company profile with a full CMS: 19 editable section types, English and Indonesian, draft and publish, version history, Instagram sync.',
          'In progress, MAHA Islamic School: Building a school website with online admissions, an admin CMS and an Instagram feed (in testing).',
          'In progress, Rahmadhatul Aisy Tahfidz School: Building a foundation website with online admissions for 3 school levels (in testing).',
          'Core stack: Laravel, Next.js, React, TypeScript, PostgreSQL',
        ],
      },
      {
        title: 'Web Developer', meta: 'Internship · May 2026 to Aug 2026',
        text: 'Built and maintained an internal project management tool used daily by the Spero team, and developed additional full stack and 3D web projects alongside.',
        points: [
          'KerjaanKita: Built a project management platform adopted by the Spero team for tracking client projects: workspaces, role based access, customizable workflows, drag and drop task boards, and Jira and AI document import. Used by 10 team members across 15 projects.',
          'Developed full stack apps on Laravel and Next.js, including EventFlow ERP with encrypted QR tickets, ENDORSE (an influencer marketplace) and Puri Depok Mas (a real estate site with a mortgage simulator).',
          'Built browser based 3D experiences with Three.js and React Three Fiber, including Kota Nusantara (a city builder) and Arkade Semesta (8 games in one hub), with 6 projects controlled by webcam hand and body tracking through MediaPipe.',
          'Stack: Laravel, Next.js, React, TypeScript, Three.js, PostgreSQL',
        ],
        more: { href: 'https://ghaisansyams.vercel.app', label: 'See these builds' },
      },
    ],
  },
  {
    org: 'Ministry of Transportation, Republic of Indonesia', logo: '/logos/kemenhub.svg', place: 'Indonesia, 5 months',
    roles: [{
      title: 'Students as Pioneers of Road Traffic and Transportation Safety 2024', meta: 'May 2024 to Sep 2024',
      text: 'Developed MITA (Microbit Accident Avoider) for the Ministry\'s road safety program, a smart vehicle prototype that detects obstacles and steers itself clear, in response to 27,531 road deaths recorded in Indonesia in 2022.',
      points: [
        'Ranked top 15 of 48 nationally, 1st in West Java and 2nd in Kota Depok, in Pelajar Pelopor 2024 with the project\'s scientific paper',
        'Engineered the sensing and control system: a BBC micro:bit V2 with an HC SR04 ultrasonic sensor that reads distance every 100 ms, programmed in Microsoft MakeCode so the car reverses, turns right and continues on a clear path at 15 cm',
        'Assembled the vehicle on a Yahboom Tiny:bit chassis with 2 driven wheels and a rechargeable battery',
        'Presented the prototype to government stakeholders, mentored by the AICI team at Universitas Indonesia, with a roadmap toward a single seat and a 4 seat vehicle',
      ],
      link: '/mita.html',
    }],
  },
  {
    org: 'Ministry of Communication and Information Technology, Republic of Indonesia', logo: '/logos/komdigi.svg', place: 'Indonesia, 6 months',
    roles: [{
      title: 'Crew Member', meta: 'Jul 2021 to Dec 2021',
      text: 'Crew member for the Digital Literacy Webinar series, a national program by the Ministry of Communication and Information Technology with Siberkreasi, teaching digital skills, ethics, safety and culture to communities across Indonesia.',
      points: [
        'Supported 300+ live webinars (2 per day, Monday to Saturday) for the Sumatra region, each with approx. 50 to 300 participants',
        'Set up and tested camera, microphone, lighting and audio and video mixing equipment before each session',
        'Hosted sessions on Zoom: admitted participants and selected questions for the resource persons and Key Opinion Leaders',
        'Recorded each session and produced transcripts of the speakers\' presentations',
      ],
    }],
  },
]

export const orgs = [
  {
    org: 'Forum OSIS Jawa Barat', place: 'West Java', span: '2 years',
    roles: [
      { title: 'Brand Ambassador', meta: 'Oct 2023 to Jan 2025' },
      { title: 'Vice Treasurer', meta: 'Feb 2023 to Sep 2023' },
    ],
  },
  {
    org: 'Youth Ranger Indonesia', place: 'Jakarta and Banten', span: '1 year 1 month',
    roles: [{ title: 'Vice Treasurer', meta: 'Dec 2023 to Dec 2024', text: 'Deputy Treasurer of the Jakarta and Banten district, overseeing the finances of 2 regions.' }],
  },
]

export const awards = [
  { cat: 'biz', rank: 'Semifinalist', title: 'HSBPC Ganesha Business Management Festival 2025', org: 'Ganesha Business Management Festival', date: 'May 2025', level: 'National' },
  { cat: 'biz', rank: '2nd Place', title: 'Business Initiation Plan, 5ME2045 Business Competition II', org: 'Mata Garuda', date: 'Feb 2025', level: 'Regional', tag: 'Winner' },
  { cat: 'biz', rank: 'Semifinalist', title: 'BRAND UI 2024, High School Business Plan Competition', org: 'HIMANIA FIA UI', date: 'Nov 2024', level: 'National' },
  { cat: 'biz', rank: 'Semifinalist', title: 'UI Innovation War 2024, Business Plan Competition', org: 'BEM Universitas Indonesia', date: 'Oct 2024', level: 'National' },
  { cat: 'biz', rank: 'Semifinalist', title: '180 Degrees Consulting Case Competition 2024', org: 'Universitas Gadjah Mada', date: 'Jul 2024', level: 'National' },
  { cat: 'biz', rank: 'Gold Medal', title: "Best SDG's Project, Youth Leaders Exchange and Conference 2024, Kuala Lumpur", org: 'GoldNation', date: 'Apr 2024', level: 'International', tag: 'Winner', gold: true },
  { cat: 'rnd', rank: 'Top 15', title: 'Scientific Paper, Pelajar Pelopor Keselamatan Lalu Lintas, National Level 2024, 48 Participants', org: 'Ministry of Transportation, Republic of Indonesia', date: '2024', level: 'National', tag: 'Winner' },
  { cat: 'rnd', rank: '1st Place', title: 'Scientific Paper, Pelajar Pelopor Keselamatan Lalu Lintas, West Java Province 2024', org: 'Dinas Perhubungan Jawa Barat', date: '2024', level: 'Province', tag: 'Winner', gold: true },
  { cat: 'rnd', rank: '2nd Place', title: 'Scientific Paper, Pelajar Pelopor Keselamatan Lalu Lintas, Kota Depok 2024', org: 'Dinas Perhubungan Kota Depok', date: '2024', level: 'City', tag: 'Winner' },
]

// core: the short list shown as highlighted tiles; skills: everything else, grouped
export const coreSkills = [
  { name: 'TypeScript', tag: 'Language', note: 'Typed code across the frontend and the server' },
  { name: 'React', tag: 'Frontend', note: 'Component based interfaces and dashboards' },
  { name: 'Next.js', tag: 'Frontend', note: 'Full stack React apps with server rendering' },
  { name: 'Laravel', tag: 'Backend', note: 'Full stack PHP framework for APIs, admin panels and Inertia apps' },
  { name: 'REST APIs', tag: 'Backend', note: 'Clean APIs secured with JWT and OAuth' },
  { name: 'PostgreSQL', tag: 'Data', note: 'Relational data, indexes and transactions' },
  { name: 'Go', tag: 'Backend', note: 'Learning it for small and fast backend services', learning: true },
  { name: 'Rust', tag: 'Systems', note: 'Learning it for safe and fast systems programming', learning: true },
]

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'PHP', 'SQL', 'Python', 'HTML', 'CSS'] },
  { group: 'Frontend', items: ['Vite', 'Tailwind CSS', 'Inertia.js', 'Blade', 'Alpine.js', 'shadcn/ui', 'Framer Motion', 'GSAP', 'Zustand', 'TanStack Query', 'React Hook Form', 'Zod'] },
  { group: 'Backend and APIs', items: ['Laravel Sanctum', 'Laravel Reverb', 'Filament', 'Node.js', 'Prisma', 'Drizzle', 'NextAuth.js'] },
  { group: 'Databases and cloud', items: ['MySQL', 'SQLite', 'Supabase', 'Neon', 'Vercel', 'GitHub Actions', 'Git and GitHub'] },
  { group: 'Testing and quality', items: ['PHPUnit', 'Vitest', 'Playwright', 'ESLint', 'Prettier', 'Oxlint', 'bcrypt hashing'] },
  { group: 'AI and 3D', items: ['Claude API', 'Claude Code', 'Three.js', 'React Three Fiber', 'GLSL shaders', 'MediaPipe'] },
]
