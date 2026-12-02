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
      title: 'Mela ERP overview',
      live: 'Connected',
      tabs: [
        {
          id: 'sales',
          label: 'Sales',
          kpis: [
            { label: 'Sales', value: 'Live', unit: 'tracking' },
            { label: 'Orders', value: 'Unified', unit: '' },
            { label: 'Reports', value: 'Auto', unit: '' },
          ],
          bars: [38, 52, 45, 68, 58, 80, 72, 92],
          barValues: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Now'],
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
      'A complete business management system made for Ethiopian businesses. Manage sales, inventory, purchases, branches and staff across retail shops, hotels, guest houses, pharmacies, factories and more. It also includes a product catalogue for businesses that want to display inventory as sellable products.',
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
      'Online catalogue of your products',
      'Flexible packages by users, locations and products',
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
      { title: 'Support', desc: 'Training and local support for the Mela ERP system or custom solution we develop.' },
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
      { value: '5+', label: 'Years of experience' },
    ],
  },
  industries: {
    eyebrow: 'Industries',
    title: 'Industries we serve',
    items: ['Retail', 'Hotels & Guest Houses', 'Hospitality', 'Manufacturing', 'Healthcare & Pharmacy', 'Education', 'Startups'],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    ctaPrompt: 'Need help choosing a Mela ERP package?',
    ctaLink: 'Talk to our team',
    items: [
      {
        q: 'What can Mela ERP manage?',
        a: 'Mela ERP brings sales, inventory, purchases, branches, staff and reporting into one system. Available modules can be selected based on the needs of each business.',
      },
      {
        q: 'Can Mela ERP sell or display products online?',
        a: 'Yes. Mela ERP includes a product catalogue for businesses that want to present their inventory as sellable products and make it available to customers.',
      },
      {
        q: 'How are Mela ERP packages priced?',
        a: 'Packages vary according to the number of users, business locations and products carried. We recommend a package after understanding your current operation and growth plans.',
      },
      {
        q: 'Can Mela ERP support multiple business locations?',
        a: 'Yes. Mela ERP helps manage operations across business locations, with package options based on how many locations your business needs.',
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
      title: 'የሜላ ኢአርፒ አጠቃላይ እይታ',
      live: 'ተገናኝቷል',
      tabs: [
        {
          id: 'sales',
          label: 'ሽያጭ',
          kpis: [
            { label: 'ሽያጭ', value: 'ቀጥታ', unit: 'ክትትል' },
            { label: 'ትዕዛዞች', value: 'አንድ', unit: 'እይታ' },
            { label: 'ሪፖርቶች', value: 'ራስ-ሰር', unit: '' },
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
      'ለኢትዮጵያ ንግዶች የተሰራ የተሟላ የቢዝነስ ማኔጅመንት ሲስተም። ሽያጭን፣ ክምችትን፣ ግዢን፣ ቅርንጫፎችን እና ሰራተኞችን በአንድ ስርዓት ያስተዳድራል። ለሱቆች፣ ሆቴሎች፣ እንግዶች ቤቶች፣ ፋርማሲዎች እና ሌሎችም ይሆናል። ንግዶች ክምችታቸውን እንደሚሸጡ ምርቶች ለማቅረብ የሚያገለግል የምርት ካታሎግም አለው።',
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
      'የምርቶች ኦንላይን ካታሎግ',
      'በተጠቃሚ፣ ቦታ እና ምርት መጠን የተለያዩ ጥቅሎች',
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
      { title: 'ድጋፍ', desc: 'ለሜላ ኢአርፒ ወይም ለእኛ ለምንገነባው ብጁ መፍትሄ የሚሰጥ ስልጠና እና የአካባቢ ድጋፍ።' },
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
      { value: '5+', label: 'የዓመታት ልምድ' },
    ],
  },
  industries: {
    eyebrow: 'ዘርፎች',
    title: 'የምናገለግላቸው ዘርፎች',
    items: ['ችርቻሮ', 'ሆቴሎች እና እንግዶች ቤቶች', 'ሆቴል እና መስተንግዶ', 'ማምረቻ', 'ጤና እና ፋርማሲ', 'ትምህርት', 'ጀማሪ ኩባንያዎች'],
  },
  faq: {
    eyebrow: 'ተደጋጋሚ ጥያቄዎች',
    title: 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች',
    ctaPrompt: 'የሜላ ኢአርፒ ጥቅል ለመምረጥ እገዛ ይፈልጋሉ?',
    ctaLink: 'ቡድናችንን ያነጋግሩ',
    items: [
      {
        q: 'ሜላ ኢአርፒ ምን ማስተዳደር ይችላል?',
        a: 'ሜላ ኢአርፒ ሽያጭን፣ ክምችትን፣ ግዢን፣ ቅርንጫፎችን፣ ሰራተኞችን እና ሪፖርቶችን በአንድ ስርዓት ያገናኛል። ክፍሎች በእያንዳንዱ ቢዝነስ ፍላጎት መሰረት ይመረጣሉ።',
      },
      {
        q: 'ሜላ ኢአርፒ ምርቶችን በኦንላይን ያሳያል?',
        a: 'አዎ። ክምችታቸውን እንደሚሸጡ ምርቶች ለማቅረብና ለደንበኞች ለማድረስ የሚጠቀሙ ቢዝነሶች የምርት ካታሎግ አለው።',
      },
      {
        q: 'የሜላ ኢአርፒ ጥቅሎች እንዴት ይለያያሉ?',
        a: 'ጥቅሎች በተጠቃሚዎች፣ በቢዝነስ ቦታዎች እና በተያዙ ምርቶች ብዛት ይለያያሉ። የአሁኑን አሠራር እና የወደፊት ዕቅድዎን ከመረዳት በኋላ ጥቅል እንመክራለን።',
      },
      {
        q: 'ሜላ ኢአርፒ በብዙ የቢዝነስ ቦታዎች ላይ ይሰራል?',
        a: 'አዎ። ሜላ ኢአርፒ በተለያዩ የቢዝነስ ቦታዎች ያሉ ስራዎችን ለማስተዳደር ያግዛል፤ ጥቅሎቹም በሚያስፈልጉዎት ቦታዎች ብዛት ይለያያሉ።',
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
