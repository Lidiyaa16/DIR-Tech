export type Locale = 'en' | 'am'

export const CONTACT = {
  phone: '+251 911 530 217',
  phoneHref: 'tel:+251911530217',
  email: 'dirtechnologies2018@gmail.com',
  website: 'mela.et',
  websiteHref: 'https://mela.et',
  whatsappHref: 'https://wa.me/251911530217',
  telegramHref: 'https://t.me/+251911530217',
}

const en = {
  meta: {
    title: 'Dir Technologies PLC | IT Consulting, Web & Software Development in Ethiopia',
    description:
      'Dir Technologies PLC is an Addis Ababa technology company offering IT consulting, web development, custom software and Mela ERP for Ethiopian businesses.',
  },
  nav: {
    services: 'Services',
    products: 'Products',
    about: 'About',
    process: 'Process',
    contact: 'Contact',
    cta: 'Get in Touch',
    menu: 'Open menu',
    close: 'Close menu',
    language: 'Switch language',
    theme: 'Toggle color theme',
  },
  hero: {
    eyebrow: 'Technology partner in Addis Ababa',
    title: ['Connect.', 'Create.', 'Innovate.'],
    tagline: 'Your Business, Connected. Your Growth, Automated.',
    sub: 'We build technology that connects your teams, customers and data, then automates the work so your business can grow faster.',
    primary: 'Our Services',
    secondary: 'Contact Us',
    trust: ['IT Consulting', 'Web Development', 'Software Development'],
    dashboard: {
      title: 'Mela Business Pulse',
      live: 'Live sync',
      tabs: [
        {
          id: 'sales',
          label: 'Sales',
          kpis: [
            { label: 'Revenue', value: '2.4M', unit: 'ETB' },
            { label: 'Orders', value: '1,284', unit: '' },
            { label: 'Growth', value: '+32%', unit: 'MoM' },
          ],
          bars: [38, 52, 45, 68, 58, 80, 72, 92],
          barValues: ['180K', '245K', '210K', '315K', '275K', '380K', '340K', '455K'],
        },
        {
          id: 'inventory',
          label: 'Inventory',
          kpis: [
            { label: 'SKUs Tracked', value: '4,620', unit: '' },
            { label: 'Low Stock', value: '12', unit: 'alerts' },
            { label: 'Accuracy', value: '99.4%', unit: '' },
          ],
          bars: [64, 70, 62, 78, 84, 76, 88, 95],
          barValues: ['92%', '94%', '91%', '96%', '97%', '95%', '98%', '99%'],
        },
        {
          id: 'branches',
          label: 'Branches',
          kpis: [
            { label: 'Locations', value: '8', unit: 'active' },
            { label: 'Offline Sync', value: '100%', unit: 'ready' },
            { label: 'Uptime', value: '99.9%', unit: '' },
          ],
          bars: [50, 58, 66, 74, 82, 85, 90, 98],
          barValues: ['4', '5', '5', '6', '7', '7', '8', '8'],
        },
      ],
      months: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'Now'],
      synced: 'All branches synced',
      automated: 'Reports automated',
    },
  },
  services: {
    eyebrow: 'What we do',
    title: 'Services built around your business',
    sub: 'From strategy to launch and beyond, we help you choose, build and run the right technology.',
    inquire: 'Request this service',
    items: [
      {
        id: 'IT Consulting',
        title: 'IT Consulting',
        desc: 'Clear guidance on the technology your business needs and how to roll it out.',
        points: ['Technology strategy', 'Systems planning', 'Digital transformation'],
      },
      {
        id: 'Web Development',
        title: 'Web Development',
        desc: 'Fast, modern websites and web apps that win customers and work on every phone.',
        points: ['Business websites', 'E-commerce', 'Web applications'],
      },
      {
        id: 'Software Development',
        title: 'Software Development',
        desc: 'Custom software shaped to the way your organization actually works.',
        points: ['Custom software', 'Mobile apps', 'System integration'],
      },
    ],
  },
  products: {
    eyebrow: 'Our products',
    title: 'Software we build and run',
    featured: 'Featured product',
    melaTitle: 'Mela ERP',
    melaTagline: 'Your Business, in One System',
    melaDesc:
      'A complete business management system made for Ethiopian businesses: retail shops, hotels, pharmacies, factories and more.',
    highlights: [
      { value: '20+', label: 'Auto reports' },
      { value: 'Offline', label: 'POS resilient' },
      { value: 'Multi', label: 'Branch sync' },
    ],
    benefits: [
      '20+ auto-generated reports',
      'Sales and purchase control',
      'Low-stock alerts',
      'Multi-branch in one place',
      'Works offline',
      'Remote owner control',
    ],
    visit: 'Visit mela.et',
    demo: 'Book a demo',
    labEyebrow: 'Product Lab & Custom Builds',
    soonTitle: 'Expanding the Ethiopian business suite',
    soonDesc:
      'We continuously build focused modules and custom integrations tailored to local payments, tax workflows and mobile operations.',
    upcomingItems: ['Mela Mobile Owner App', 'Local Payment & E-Receipt Sync', 'Custom Industry APIs'],
    labCta: 'Discuss a custom tool',
  },
  why: {
    eyebrow: 'Why Dir Technologies',
    title: 'Technology that pays for itself',
    items: [
      { title: 'Boost Productivity', desc: 'Automate repetitive work so your team can focus on customers.' },
      { title: 'Manage Operations', desc: 'See sales, stock, staff and finance in one connected view.' },
      { title: 'Make Better Decisions', desc: 'Real-time reports and dashboards turn data into clear action.' },
      { title: 'Grow Your Business', desc: 'Scalable systems that grow with new branches and new markets.' },
    ],
  },
  process: {
    eyebrow: 'How we work',
    title: 'A simple path from idea to impact',
    growthLabel: 'Your growth journey',
    growth: [
      { title: 'Integrate', desc: 'Connect your tools, branches and data into one system.' },
      { title: 'Automate', desc: 'Let software handle reports, alerts and routine tasks.' },
      { title: 'Grow', desc: 'Use insights to scale with confidence.' },
    ],
    deliveryLabel: 'Our delivery model',
    delivery: [
      { title: 'Consult', desc: 'We learn your goals and recommend the right solution.' },
      { title: 'Build', desc: 'We design, develop and test with you every step.' },
      { title: 'Support', desc: 'Training, maintenance and local support after launch.' },
    ],
  },
  about: {
    eyebrow: 'About us',
    title: 'A local team building global-quality technology',
    story:
      'Dir Technologies PLC is a technology company based in Addis Ababa, Ethiopia. We started with a simple belief: every Ethiopian business, big or small, deserves software that is easy to use, reliable and built for local realities like unstable internet and multi-branch operations.',
    missionLabel: 'Our mission',
    mission:
      'To connect businesses, automate everyday operations and help organizations across Ethiopia grow with confidence through practical, well-built technology.',
    stats: [
      { value: '50+', label: 'Projects delivered' },
      { value: '30+', label: 'Happy clients' },
      { value: '5+', label: 'Years of experience' },
    ],
  },
  industries: {
    eyebrow: 'Industries',
    title: 'Industries we serve',
    items: ['Retail', 'Hospitality', 'Manufacturing', 'Healthcare & Pharmacy', 'Education', 'Startups'],
  },
  testimonials: {
    eyebrow: 'Client impact',
    title: 'Trusted by growing businesses',
    items: [
      {
        quote: 'Mela ERP gave us full control of stock across our branches. Reports that took days now take seconds.',
        name: 'Retail Business Owner',
        role: 'Multi-branch Retail, Addis Ababa',
        initials: 'RB',
      },
      {
        quote: 'Dir Technologies built our website quickly and professionally. Customers now find us online every day.',
        name: 'Hotel General Manager',
        role: 'Hospitality Sector, Bole',
        initials: 'HG',
      },
      {
        quote: 'Their team understood our process and delivered software that fits exactly how we work.',
        name: 'Operations Director',
        role: 'Manufacturing Plant, Addis Ababa',
        initials: 'OD',
      },
    ],
    note: 'Representative client feedback across our core sectors. Full case studies coming soon.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    ctaPrompt: 'Have a specific question about your setup?',
    ctaLink: 'Talk to our team',
    items: [
      {
        q: 'What services does Dir Technologies offer?',
        a: 'We offer IT consulting, web development and custom software development, including mobile apps and system integration. We also build and support Mela ERP.',
      },
      {
        q: 'How long does a typical project take?',
        a: 'A business website usually takes 2 to 4 weeks. Custom software depends on scope; we share a clear timeline after our first consultation.',
      },
      {
        q: 'Do you work with small businesses?',
        a: 'Yes. We work with shops, startups and large organizations alike, and shape every solution to fit your budget.',
      },
      {
        q: 'Do you provide training and support after launch?',
        a: 'Yes. Every project includes training for your team and ongoing local support and maintenance.',
      },
      {
        q: 'Can Mela ERP work without internet?',
        a: 'Yes. Mela ERP POS works offline and syncs automatically when the connection returns.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's build something together",
    sub: 'Tell us about your business and we will get back to you within one working day.',
    form: {
      name: 'Full name',
      email: 'Email',
      phone: 'Phone',
      service: 'Service needed',
      servicePlaceholder: 'Select a service',
      services: ['IT Consulting', 'Web Development', 'Software Development', 'Mela ERP', 'Other'],
      message: 'Message',
      messagePlaceholder: 'Tell us about your project...',
      submit: 'Send Message',
      success: 'Thank you! Your email app has opened with your message. Send it and we will reply soon.',
      required: 'Please fill in your name, phone and message.',
    },
    details: {
      phone: 'Phone',
      email: 'Email',
      location: 'Location',
      locationValue: 'Addis Ababa, Ethiopia',
      website: 'Website',
      copied: 'Copied',
      copy: 'Copy',
    },
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    mapTitle: 'Map showing Addis Ababa, Ethiopia',
  },
  footer: {
    about: 'Technology that connects businesses and automates growth, from Addis Ababa.',
    quickLinks: 'Quick links',
    servicesTitle: 'Services',
    contactTitle: 'Contact',
    backToTop: 'Back to top',
    rights: '© Dir Technologies PLC. Your Business, Connected. Your Growth, Automated.',
  },
  floating: { call: 'Call us', whatsapp: 'WhatsApp' },
}

export type Dictionary = typeof en

const am: Dictionary = {
  meta: {
    title: 'ዲር ቴክኖሎጂስ ኃ.የተ.የግ.ማ | የአይቲ ማማከር፣ የድረ-ገጽ እና የሶፍትዌር ልማት በኢትዮጵያ',
    description:
      'ዲር ቴክኖሎጂስ በአዲስ አበባ የሚገኝ የቴክኖሎጂ ኩባንያ ሲሆን የአይቲ ማማከር፣ የድረ-ገጽ ልማት፣ ብጁ ሶፍትዌር እና ሜላ ኢአርፒን ለኢትዮጵያ ንግዶች ያቀርባል።',
  },
  nav: {
    services: 'አገልግሎቶች',
    products: 'ምርቶች',
    about: 'ስለ እኛ',
    process: 'ሂደት',
    contact: 'ያግኙን',
    cta: 'ያግኙን',
    menu: 'ምናሌ ክፈት',
    close: 'ምናሌ ዝጋ',
    language: 'ቋንቋ ቀይር',
    theme: 'ገጽታ ቀይር',
  },
  hero: {
    eyebrow: 'በአዲስ አበባ የቴክኖሎጂ አጋርዎ',
    title: ['ያገናኙ።', 'ይገንቡ።', 'ይፍጠሩ።'],
    tagline: 'ቢዝነስዎ የተገናኘ። እድገትዎ አውቶማቲክ።',
    sub: 'ሰራተኞችዎን፣ ደንበኞችዎን እና መረጃዎን የሚያገናኝ ቴክኖሎጂ እንገነባለን፤ ስራውንም በራስ-ሰር በማድረግ ቢዝነስዎ በፍጥነት እንዲያድግ እናግዛለን።',
    primary: 'አገልግሎቶቻችን',
    secondary: 'ያግኙን',
    trust: ['የአይቲ ማማከር', 'የድረ-ገጽ ልማት', 'የሶፍትዌር ልማት'],
    dashboard: {
      title: 'የሜላ ቢዝነስ እይታ',
      live: 'ቀጥታ ማመሳሰል',
      tabs: [
        {
          id: 'sales',
          label: 'ሽያጭ',
          kpis: [
            { label: 'ገቢ', value: '2.4M', unit: 'ብር' },
            { label: 'ትዕዛዞች', value: '1,284', unit: '' },
            { label: 'እድገት', value: '+32%', unit: 'ወርሃዊ' },
          ],
          bars: [38, 52, 45, 68, 58, 80, 72, 92],
          barValues: ['180K', '245K', '210K', '315K', '275K', '380K', '340K', '455K'],
        },
        {
          id: 'inventory',
          label: 'ክምችት',
          kpis: [
            { label: 'ምርቶች', value: '4,620', unit: '' },
            { label: 'ዝቅተኛ ክምችት', value: '12', unit: 'ማሳወቂያ' },
            { label: 'ትክክለኛነት', value: '99.4%', unit: '' },
          ],
          bars: [64, 70, 62, 78, 84, 76, 88, 95],
          barValues: ['92%', '94%', '91%', '96%', '97%', '95%', '98%', '99%'],
        },
        {
          id: 'branches',
          label: 'ቅርንጫፎች',
          kpis: [
            { label: 'ቅርንጫፎች', value: '8', unit: 'ንቁ' },
            { label: 'ኦፍላይን ዝግጁ', value: '100%', unit: '' },
            { label: 'አስተማማኝነት', value: '99.9%', unit: '' },
          ],
          bars: [50, 58, 66, 74, 82, 85, 90, 98],
          barValues: ['4', '5', '5', '6', '7', '7', '8', '8'],
        },
      ],
      months: ['ወ1', 'ወ2', 'ወ3', 'ወ4', 'ወ5', 'ወ6', 'ወ7', 'አሁን'],
      synced: 'ሁሉም ቅርንጫፎች ተመሳስለዋል',
      automated: 'ሪፖርቶች በራስ-ሰር ተዘጋጅተዋል',
    },
  },
  services: {
    eyebrow: 'የምንሰራው',
    title: 'ለቢዝነስዎ የተዘጋጁ አገልግሎቶች',
    sub: 'ከእቅድ እስከ ትግበራና ከዚያም በኋላ ትክክለኛውን ቴክኖሎጂ እንዲመርጡ፣ እንዲገነቡ እና እንዲያስተዳድሩ እናግዛለን።',
    inquire: 'ይህን አገልግሎት ይጠይቁ',
    items: [
      {
        id: 'የአይቲ ማማከር',
        title: 'የአይቲ ማማከር',
        desc: 'ቢዝነስዎ የሚያስፈልገውን ቴክኖሎጂ እና አተገባበሩን በግልጽ እናማክራለን።',
        points: ['የቴክኖሎጂ ስትራቴጂ', 'የሲስተም እቅድ', 'ዲጂታል ትራንስፎርሜሽን'],
      },
      {
        id: 'የድረ-ገጽ ልማት',
        title: 'የድረ-ገጽ ልማት',
        desc: 'ደንበኞችን የሚስቡ፣ በሁሉም ስልኮች የሚሰሩ ፈጣን ዘመናዊ ድረ-ገጾች እና የድር መተግበሪያዎች።',
        points: ['የቢዝነስ ድረ-ገጾች', 'ኢ-ኮሜርስ', 'የድር መተግበሪያዎች'],
      },
      {
        id: 'የሶፍትዌር ልማት',
        title: 'የሶፍትዌር ልማት',
        desc: 'ድርጅትዎ በትክክል በሚሰራበት መንገድ የተቀረጸ ብጁ ሶፍትዌር።',
        points: ['ብጁ ሶፍትዌር', 'የሞባይል መተግበሪያዎች', 'የሲስተም ውህደት'],
      },
    ],
  },
  products: {
    eyebrow: 'ምርቶቻችን',
    title: 'የምንገነባቸው እና የምናስተዳድራቸው ሶፍትዌሮች',
    featured: 'ተለይቶ የቀረበ ምርት',
    melaTitle: 'ሜላ ኢአርፒ',
    melaTagline: 'ቢዝነስዎ ሁሉም በአንድ ሲስተም',
    melaDesc:
      'ለኢትዮጵያ ንግዶች የተሰራ የተሟላ የቢዝነስ ማኔጅመንት ሲስተም፤ ለሱቆች፣ ሆቴሎች፣ ፋርማሲዎች፣ ፋብሪካዎች እና ሌሎችም።',
    highlights: [
      { value: '20+', label: 'ቀጥታ ሪፖርቶች' },
      { value: 'ኦፍላይን', label: 'ያለ ኢንተርኔት' },
      { value: 'ብዙ', label: 'ቅርንጫፍ ማመሳሰል' },
    ],
    benefits: [
      '20+ በራስ-ሰር የሚዘጋጁ ሪፖርቶች',
      'የሽያጭ እና የግዢ ቁጥጥር',
      'የዝቅተኛ ክምችት ማሳወቂያ',
      'ብዙ ቅርንጫፎች በአንድ ቦታ',
      'ያለ ኢንተርኔት ይሰራል',
      'ባለቤቱ ከየትም ሆኖ ይቆጣጠራል',
    ],
    visit: 'mela.et ይጎብኙ',
    demo: 'ማሳያ ይጠይቁ',
    labEyebrow: 'የምርት ላብራቶሪ እና ብጁ ግንባታ',
    soonTitle: 'ለኢትዮጵያ ንግዶች የሚሰፉ መሳሪያዎች',
    soonDesc: 'ከሀገር ውስጥ ክፍያዎች፣ የግብር አሰራሮች እና የሞባይል ስራዎች ጋር የሚስማሙ አዳዲስ መሳሪያዎችን እየገነባን ነው።',
    upcomingItems: ['ሜላ የሞባይል ባለቤት መተግበሪያ', 'የሀገር ውስጥ ክፍያ እና ደረሰኝ ውህደት', 'ብጁ የኢንዱስትሪ APIs'],
    labCta: 'ብጁ መሳሪያ ያማክሩ',
  },
  why: {
    eyebrow: 'ለምን ዲር ቴክኖሎጂስ',
    title: 'ዋጋውን የሚመልስ ቴክኖሎጂ',
    items: [
      { title: 'ምርታማነትን ያሳድጉ', desc: 'ተደጋጋሚ ስራዎችን በራስ-ሰር በማድረግ ሰራተኞችዎ በደንበኞች ላይ እንዲያተኩሩ ያድርጉ።' },
      { title: 'ስራዎችን ያስተዳድሩ', desc: 'ሽያጭ፣ ክምችት፣ ሰራተኞች እና ፋይናንስን በአንድ እይታ ይመልከቱ።' },
      { title: 'የተሻለ ውሳኔ ይወስኑ', desc: 'የቀጥታ ሪፖርቶች እና ዳሽቦርዶች መረጃን ወደ ግልጽ ተግባር ይቀይራሉ።' },
      { title: 'ቢዝነስዎን ያሳድጉ', desc: 'ከአዳዲስ ቅርንጫፎች እና ገበያዎች ጋር አብረው የሚያድጉ ሲስተሞች።' },
    ],
  },
  process: {
    eyebrow: 'እንዴት እንሰራለን',
    title: 'ከሀሳብ ወደ ውጤት ቀላል መንገድ',
    growthLabel: 'የእድገት ጉዞዎ',
    growth: [
      { title: 'ያዋህዱ', desc: 'መሳሪያዎችዎን፣ ቅርንጫፎችዎን እና መረጃዎን በአንድ ሲስተም ያገናኙ።' },
      { title: 'በራስ-ሰር ያድርጉ', desc: 'ሪፖርቶችን፣ ማሳወቂያዎችን እና መደበኛ ስራዎችን ሶፍትዌር ይስራቸው።' },
      { title: 'ያድጉ', desc: 'መረጃን በመጠቀም በልበ ሙሉነት ያስፋፉ።' },
    ],
    deliveryLabel: 'የአሰራር ዘዴያችን',
    delivery: [
      { title: 'ማማከር', desc: 'ግቦችዎን ተረድተን ትክክለኛውን መፍትሄ እንጠቁማለን።' },
      { title: 'መገንባት', desc: 'በእያንዳንዱ ደረጃ ከእርስዎ ጋር ዲዛይን፣ ልማት እና ሙከራ እናደርጋለን።' },
      { title: 'ድጋፍ', desc: 'ከተጀመረ በኋላ ስልጠና፣ ጥገና እና የአካባቢ ድጋፍ።' },
    ],
  },
  about: {
    eyebrow: 'ስለ እኛ',
    title: 'ዓለም አቀፍ ጥራት ያለው ቴክኖሎጂ የሚገነባ የሀገር ውስጥ ቡድን',
    story:
      'ዲር ቴክኖሎጂስ ኃ.የተ.የግ.ማ በአዲስ አበባ፣ ኢትዮጵያ የሚገኝ የቴክኖሎጂ ኩባንያ ነው። የጀመርነው በአንድ ቀላል እምነት ነው፤ ትልቅም ይሁን ትንሽ እያንዳንዱ የኢትዮጵያ ቢዝነስ ለአጠቃቀም ቀላል፣ አስተማማኝ እና እንደ ያልተረጋጋ ኢንተርኔት እና ብዙ ቅርንጫፎች ያሉ የሀገር ውስጥ ሁኔታዎችን ታሳቢ ያደረገ ሶፍትዌር ይገባዋል።',
    missionLabel: 'ተልዕኳችን',
    mission:
      'ቢዝነሶችን በማገናኘት፣ የዕለት ተዕለት ስራዎችን በራስ-ሰር በማድረግ እና ተግባራዊ፣ በጥራት የተገነባ ቴክኖሎጂ በማቅረብ በመላው ኢትዮጵያ ያሉ ድርጅቶች በልበ ሙሉነት እንዲያድጉ ማገዝ።',
    stats: [
      { value: '50+', label: 'የተጠናቀቁ ፕሮጀክቶች' },
      { value: '30+', label: 'ደስተኛ ደንበኞች' },
      { value: '5+', label: 'የዓመታት ልምድ' },
    ],
  },
  industries: {
    eyebrow: 'ዘርፎች',
    title: 'የምናገለግላቸው ዘርፎች',
    items: ['ችርቻሮ', 'ሆቴል እና መስተንግዶ', 'ማምረቻ', 'ጤና እና ፋርማሲ', 'ትምህርት', 'ጀማሪ ኩባንያዎች'],
  },
  testimonials: {
    eyebrow: 'የደንበኞች ውጤት',
    title: 'በሚያድጉ ቢዝነሶች የታመነ',
    items: [
      {
        quote: 'ሜላ ኢአርፒ በሁሉም ቅርንጫፎቻችን ያለውን ክምችት ሙሉ በሙሉ እንድንቆጣጠር አስችሎናል። ቀናት ይወስዱ የነበሩ ሪፖርቶች አሁን በሰከንዶች ይዘጋጃሉ።',
        name: 'የችርቻሮ ንግድ ባለቤት',
        role: 'ብዙ ቅርንጫፍ ችርቻሮ፣ አዲስ አበባ',
        initials: 'ችባ',
      },
      {
        quote: 'ዲር ቴክኖሎጂስ ድረ-ገጻችንን በፍጥነት እና በሙያዊ ብቃት ሰራልን። አሁን ደንበኞች በየቀኑ በኦንላይን ያገኙናል።',
        name: 'የሆቴል ስራ አስኪያጅ',
        role: 'መስተንግዶ ዘርፍ፣ ቦሌ',
        initials: 'ሆስ',
      },
      {
        quote: 'ቡድናቸው አሰራራችንን ተረድቶ ልክ እንደምንሰራው የሚስማማ ሶፍትዌር አቀረበልን።',
        name: 'የኦፕሬሽንስ ዳይሬክተር',
        role: 'የማምረቻ ፋብሪካ፣ አዲስ አበባ',
        initials: 'ኦዳ',
      },
    ],
    note: 'በዋና ዋና ዘርፎቻችን የተገኙ የናሙና ግብረመልሶች። ዝርዝር የደንበኛ ታሪኮች በቅርቡ ይቀርባሉ።',
  },
  faq: {
    eyebrow: 'ተደጋጋሚ ጥያቄዎች',
    title: 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች',
    ctaPrompt: 'ስለ ቢዝነስዎ አሰራር የተለየ ጥያቄ አለዎት?',
    ctaLink: 'ቡድናችንን ያነጋግሩ',
    items: [
      {
        q: 'ዲር ቴክኖሎጂስ ምን አገልግሎቶችን ይሰጣል?',
        a: 'የአይቲ ማማከር፣ የድረ-ገጽ ልማት እና የሞባይል መተግበሪያዎችን እና የሲስተም ውህደትን ጨምሮ ብጁ የሶፍትዌር ልማት እንሰጣለን። ሜላ ኢአርፒንም እንገነባለን እንደግፋለን።',
      },
      {
        q: 'አንድ ፕሮጀክት በአብዛኛው ምን ያህል ጊዜ ይወስዳል?',
        a: 'የቢዝነስ ድረ-ገጽ በአብዛኛው ከ2 እስከ 4 ሳምንታት ይወስዳል። ብጁ ሶፍትዌር እንደ ስፋቱ ይለያያል፤ ከመጀመሪያው ምክክር በኋላ ግልጽ የጊዜ ሰሌዳ እናቀርባለን።',
      },
      {
        q: 'ከትናንሽ ቢዝነሶች ጋር ትሰራላችሁ?',
        a: 'አዎ። ከሱቆች፣ ጀማሪ ኩባንያዎች እና ትላልቅ ድርጅቶች ጋር እንሰራለን፤ እያንዳንዱን መፍትሄ ከበጀትዎ ጋር እናስማማለን።',
      },
      {
        q: 'ከተጀመረ በኋላ ስልጠና እና ድጋፍ ትሰጣላችሁ?',
        a: 'አዎ። እያንዳንዱ ፕሮጀክት ለሰራተኞችዎ ስልጠና እና ቀጣይነት ያለው የአካባቢ ድጋፍ እና ጥገናን ያካትታል።',
      },
      {
        q: 'ሜላ ኢአርፒ ያለ ኢንተርኔት ይሰራል?',
        a: 'አዎ። የሜላ ኢአርፒ POS ያለ ኢንተርኔት ይሰራል፤ ግንኙነቱ ሲመለስ በራስ-ሰር ይመሳሰላል።',
      },
    ],
  },
  contact: {
    eyebrow: 'ያግኙን',
    title: 'አብረን እንገንባ',
    sub: 'ስለ ቢዝነስዎ ይንገሩን፤ በአንድ የስራ ቀን ውስጥ ምላሽ እንሰጥዎታለን።',
    form: {
      name: 'ሙሉ ስም',
      email: 'ኢሜይል',
      phone: 'ስልክ',
      service: 'የሚፈልጉት አገልግሎት',
      servicePlaceholder: 'አገልግሎት ይምረጡ',
      services: ['የአይቲ ማማከር', 'የድረ-ገጽ ልማት', 'የሶፍትዌር ልማት', 'ሜላ ኢአርፒ', 'ሌላ'],
      message: 'መልዕክት',
      messagePlaceholder: 'ስለ ፕሮጀክትዎ ይንገሩን...',
      submit: 'መልዕክት ላክ',
      success: 'እናመሰግናለን! የኢሜይል መተግበሪያዎ ከመልዕክትዎ ጋር ተከፍቷል። ይላኩት፤ በቅርቡ እንመልስልዎታለን።',
      required: 'እባክዎ ስምዎን፣ ስልክዎን እና መልዕክትዎን ያስገቡ።',
    },
    details: {
      phone: 'ስልክ',
      email: 'ኢሜይል',
      location: 'አድራሻ',
      locationValue: 'አዲስ አበባ፣ ኢትዮጵያ',
      website: 'ድረ-ገጽ',
      copied: 'ተቀድቷል',
      copy: 'ቅዳ',
    },
    whatsapp: 'ዋትስአፕ',
    telegram: 'ቴሌግራም',
    mapTitle: 'አዲስ አበባ፣ ኢትዮጵያን የሚያሳይ ካርታ',
  },
  footer: {
    about: 'ቢዝነሶችን የሚያገናኝ እና እድገትን በራስ-ሰር የሚያደርግ ቴክኖሎጂ፣ ከአዲስ አበባ።',
    quickLinks: 'ፈጣን ማገናኛዎች',
    servicesTitle: 'አገልግሎቶች',
    contactTitle: 'ያግኙን',
    backToTop: 'ወደ ላይ ተመለስ',
    rights: '© ዲር ቴክኖሎጂስ ኃ.የተ.የግ.ማ። ቢዝነስዎ የተገናኘ። እድገትዎ አውቶማቲክ።',
  },
  floating: { call: 'ይደውሉ', whatsapp: 'ዋትስአፕ' },
}

export const dictionaries: Record<Locale, Dictionary> = { en, am }
