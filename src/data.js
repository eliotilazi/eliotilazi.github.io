// All the content of the portfolio lives here, so it is easy to update.

export const profile = {
  name: 'Eliot Ilazi',
  role: 'Albanian & French translator, web developer (React) and QA tester',
  location: 'Nyon, Switzerland',
  photo: 'https://avatars.githubusercontent.com/eliotilazi',
  intro:
    'I translate between Albanian, French and English, test websites in those three languages, and design and deliver real web projects, from the first idea to the live website.',
  languages: ['Albanian (native)', 'French (native)', 'English (C2)'],
  email: 'ilazieliot@gmail.com',
  github: 'https://github.com/eliotilazi',
  linkedin: 'https://www.linkedin.com/in/eliot-ilazi-8727a8382/',
}

export const about = [
  'About ten years (2017 to 2026) in a family transport company, as managing partner from 2023, taught me how a business really works: client relations, a team of about 30 people, invoicing, accounting and organisation. I was the main contact of clients, suppliers and authorities in Albanian, French and English.',
  'In those years I translated and drafted contracts, business emails and official documents between Albanian, French and English, including customs documents and ATA carnets, which lets me build multilingual websites and applications.',
  'Today I use that experience to build web tools that solve concrete problems: a 3D configurator for custom furniture, a route planner for a transport company and websites for independent professionals.',
  'I work with JavaScript, TypeScript, React, Node.js, Python and SQL, ship with Docker and GitHub Actions, and I am open to remote work.',
]

export const projects = [
  {
    title: 'Online coffee shop in React',
    text: 'A complete online shop for a demo coffee roastery: catalogue with search and filters, product pages with size and grind options, a cart that remembers its content and respects the stock, and a checkout with validation. Prices follow Swiss rules, with two VAT rates and free delivery from CHF 50.',
    tech: ['React 18', 'Vite', 'Context + useReducer', 'Automated tests', 'GitHub Actions', 'GitHub Pages'],
    role: 'Design, React components and state management, shop rules (stock, promo code, VAT, delivery), tests and automatic deployment.',
    accent: 'shop',
    demo: 'https://eliotilazi.github.io/coffee-shop/',
    code: 'https://github.com/eliotilazi/coffee-shop',
  },
  {
    title: 'Live exchange rates in React',
    text: 'A dashboard that loads live data from the European Central Bank: a currency converter, a chart for any pair over 1 month to 5 years, and a watchlist with daily and monthly changes. Made for Swiss businesses that invoice or buy in euros and dollars.',
    tech: ['React 18', 'REST API (fetch)', 'Custom hooks', 'SVG charts', 'Automated tests', 'GitHub Actions'],
    role: 'Design, API integration with loading and error states, a reusable data hook with request cancelling, the chart drawn without a library, tests and automatic deployment.',
    accent: 'fx',
    demo: 'https://eliotilazi.github.io/exchange-rates/',
    code: 'https://github.com/eliotilazi/exchange-rates',
  },
  {
    title: 'Van rental website with online booking',
    text: 'A complete 7-page website for a demo van rental company: fleet with filters, prices, FAQ with search, contact form and a 3-step booking. The price updates live with the real rules of the trade: half days, kilometres included, long rental discounts, insurance, opening hours and availability. In French, Albanian and English.',
    tech: ['JavaScript (ES modules)', 'HTML', 'CSS', 'Form validation', 'Automated tests', 'GitHub Pages'],
    role: 'Business rules based on my ten years in transport, the booking logic and pricing engine, the design, the three translations, tests and deployment.',
    accent: 'rental',
    demo: 'https://eliotilazi.github.io/van-rental/',
    code: 'https://github.com/eliotilazi/van-rental',
  },
  {
    title: 'Quote calculator for custom furniture',
    text: 'A live quote tool for a demo furniture workshop: kitchens, wardrobes, bedrooms, built-in units and terraces. The customer enters the dimensions and the finish level and gets an itemised estimate with installation, delivery and Swiss VAT, in French, Albanian or English.',
    tech: ['JavaScript (ES modules)', 'HTML', 'CSS', 'Automated tests', 'GitHub Pages'],
    role: 'Pricing model based on my work in custom furniture, the calculation engine, the three translations, tests and deployment.',
    accent: 'quote',
    demo: 'https://eliotilazi.github.io/quote-calculator/',
    code: 'https://github.com/eliotilazi/quote-calculator',
  },
  {
    title: '3D custom furniture configurator',
    text: 'An online tool that lets a client draw their room (dimensions, flooring, furniture) and see it in 3D directly in the browser.',
    tech: ['HTML', 'CSS', 'JavaScript', 'three.js', 'Cloudflare Pages'],
    role: 'Requirements, materials and rendering, testing on different room sizes, deployment.',
    accent: 'wood',
  },
  {
    title: 'Invoice automation with n8n',
    text: 'A workflow for small businesses: it reads PDF invoices, pulls out the number, date, supplier, VAT and totals, checks that the amounts add up and adds each invoice to a Google Sheet, flagging anything that needs a look.',
    tech: ['n8n', 'Google Sheets', 'PDF extraction', 'Automation'],
    role: 'Workflow design, data extraction and checks, Google Sheets setup and testing on sample invoices.',
    accent: 'quote',
  },
  {
    title: 'Transport route planner',
    text: 'A web application to organise the delivery routes of a transport company: drivers, vehicles and schedules.',
    tech: ['Python', 'PostgreSQL (Neon)', 'Render'],
    role: 'Defining the needs from my own experience in transport, testing, putting it into production.',
    accent: 'route',
  },
  {
    title: 'Websites for independent professionals',
    text: 'Presentation websites for small businesses and freelancers: clear, fast and readable on mobile.',
    tech: ['HTML', 'CSS', 'Cloudflare Pages / Workers'],
    role: 'Design, content and publication.',
    accent: 'web',
  },
]

export const skills = ['HTML5', 'CSS3', 'JavaScript', 'React', 'three.js', 'Python', 'SQL', 'PostgreSQL', 'Git & GitHub', 'Cloudflare', 'TypeScript', 'Node.js', 'REST APIs', 'Docker', 'Linux', 'GitHub Actions', 'Automated testing', 'Excel & Google Sheets', 'n8n automation', 'Localization QA', 'Translation AL / FR / EN']

export const education = [
  { school: 'BSc in Computing and IT, The Open University (distance learning, completed): Python and Java, databases and SQL, web development, networks, security and software engineering', years: '2023 – 2026' },
  { school: 'Albanian School in Switzerland, Albanian language and culture, completed with the distinction "très bien"', years: '2010 – 2014' },
  { school: 'Compulsory schooling, Établissement secondaire de Nyon', years: '2004 – 2017' },
]
