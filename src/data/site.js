/**
 * Single source of truth for site content. Components render this data; updating
 * the bio, skills or projects means editing this file and nothing else.
 */

export const site = {
  name: 'Shawn Meister',
  brand: 'fullstackchef',
  domain: 'fullstackchef.dev',
  url: 'https://fullstackchef.dev',
  repo: 'https://github.com/CookingMeister/vue-portfolio-app',
  role: 'Full-Stack Developer',
  tagline: 'Full-stack developer, former executive chef',
  location: 'Fredericton, New Brunswick',
  description:
    'Full-stack developer in Fredericton, NB. Working across legacy and modern ' +
    'codebases - PHP, JavaScript, C, C++ and PL/B - modernizing long-running sites and ' +
    'building new ones to spec.'
}

export const websiteServices = {
  name: 'Sunbelt Computer Software',
  url: 'https://www.sunbelt-plb.net/contact/'
}

const linkedin = {
  id: 'linkedin',
  name: 'LinkedIn',
  action: 'Message me on LinkedIn',
  handle: 'in/shawn-meister',
  url: 'https://www.linkedin.com/in/shawn-meister/',
  icon: 'linkedin',
  blurb: 'Work history and professional inquiries.'
}

/** Forwarded by Cloudflare Email Routing. Also printed in resume/resume.html. */
const email = {
  id: 'email',
  name: 'Email',
  action: 'Send me an email',
  handle: 'hello@fullstackchef.dev',
  url: 'mailto:hello@fullstackchef.dev',
  icon: 'envelope',
  blurb: 'Opens your mail app and copies the address.'
}

const github = {
  id: 'github',
  name: 'GitHub',
  action: 'Browse my code on GitHub',
  handle: '@CookingMeister',
  url: 'https://github.com/CookingMeister?tab=repositories',
  icon: 'github',
  blurb: 'Public projects, experiments and source code.'
}

/** Profiles linked from the footer of every page. */
export const socialLinks = [linkedin, github]

/** Cards on the Contact page, in order. */
export const contactLinks = [linkedin, email, github]

export const about = {
  heading: 'Shawn Meister',
  subheading: 'Full-Stack Developer / Former Executive Chef / Homelab Tinkerer',
  // What I do today, said before the backstory so a skim gets it.
  lede: 'I lead AI integration for the PL/B products at Sunbelt Computer Software, building tools and samples that show PL/B developers how to add AI to their applications. I also work on the PL/B runtime in C and modernize long-running websites.',
  paragraphs: [
    'I came to this career sideways. Before writing software I ran kitchens as an executive chef, and the habits came with me: work clean, respect the timing, and never send out something you would not happily eat yourself. That is where the name fullstackchef.dev comes from.',

    'Day to day that means PHP, JavaScript, C, C++, and PL/B, a business programming language. I also handle website design and redesign at Sunbelt.',

    'Off the clock I run Proxmox VE, TrueNAS CE, OPNsense, and a Talos Linux Kubernetes cluster managed by GitOps. When I am not in a terminal I am outdoors somewhere in the Saint John River valley.'
  ],
  // Shown as kitchen order tickets; `station` is the line it was cooked on.
  highlights: [
    { value: '13 years', label: 'running professional kitchens', station: 'kitchen' },
    { value: '4 sites', label: 'rebuilt, the oldest from the 1990s', station: 'web' },
    { value: '15 methods', label: 'in a regex engine built in C', station: 'runtime' },
    { value: '3 nodes', label: 'in a Talos k8s cluster', station: 'homelab' }
  ],
  portrait: {
    src: '/img/profile.webp',
    alt: 'Shawn Meister smiling outdoors on a sunny day beside the water'
  }
}

/** Link text for each project link type, shared by the cards and the earlier-work list. */
export const linkLabels = { github: 'Source', demo: 'Live demo', site: 'Live site' }

/**
 * `links: []` marks closed-source work unless `sourcePlanned` flags an upcoming sample.
 * `status` labels work in progress without implying it has shipped.
 * A link's optional `label` replaces the default text for its type.
 * `featured`, `inProgress` and `earlier` pick the Portfolio section; with none of them a
 * project is listed as open source.
 */
export const projects = [
  {
    id: 'sunbelt-website',
    title: 'Sunbelt Computer Software Website',
    description:
      'Redesigned the mid-1990s website of the company that develops PL/B, covering its ' +
      'products, blog and support pages. I also moved its PHP forum from PHP 5.4, unsupported ' +
      'since 2015, to PHP 8, and still maintain it.',
    tags: ['Web Design', 'Redesign', 'PHP 8', 'PL/B'],
    image: '/img/sunbelt.webp',
    alt: 'Sunbelt Computer Software home page with a blue header and sun logo',
    featured: true,
    closedSource: true,
    links: [{ type: 'site', url: 'https://www.sunbelt-plb.net/' }]
  },
  {
    id: 'plb-regex-engine',
    title: 'PL/B Regex Engine',
    description:
      'A regular expression engine written from scratch in C for the PL/B runtime: a lighter ' +
      'alternative to PCRE2, for an environment PCRE2 could not serve. PL/B programs use it ' +
      'through a REGEX object with fifteen methods. It supports capture groups, ' +
      'backreferences, lazy quantifiers, POSIX classes and multiline matching, and a bounded ' +
      'backtracking stack means a runaway pattern raises an error and never hangs the program.',
    tags: ['C', 'C++', 'PL/B', 'Parsing', 'Backtracking'],
    featured: true,
    closedSource: true,
    links: []
  },
  {
    // The chat defaults to gpt-5.1, which OpenAI plans to shut down on 2027-04-01.
    id: 'plb-ai-document-chat',
    title: 'PL/B AI Document Chat',
    description:
      'A published sample that shows PL/B developers how to add AI to their own applications. ' +
      'Load PDF, Word, HTML or text files and ask a question. It finds the passages closest in ' +
      'meaning, sends them to an OpenAI model with the question, and lists the source files ' +
      'under the answer (RAG). It builds on a smaller sample that turns HTML files into ' +
      'embeddings.',
    tags: ['PL/B', 'JavaScript', 'OpenAI API', 'Embeddings', 'RAG', 'IndexedDB'],
    featured: true,
    links: [
      {
        type: 'github',
        label: 'Chat source',
        url: 'https://github.com/KcsDev1982/sunbelt-plb-samples/blob/main/ai/sunbelt_chat_resp.pls'
      },
      {
        type: 'github',
        label: 'Embedding source',
        url: 'https://github.com/KcsDev1982/sunbelt-plb-samples/blob/main/ai/embed.pls'
      }
    ]
  },
  {
    id: 'legacy-modernization',
    title: 'Legacy Site Modernization',
    description:
      'Three client websites, the oldest from the mid-1990s, rebuilt end to end as fast, ' +
      'responsive static sites for Polymathic Group, Parsons Professional Corporation and ' +
      'Parsons & Cummings. I restructured, reworded and restyled each one, and set ' +
      'them up to run on both IIS 10 and Azure.',
    tags: ['HTML', 'Tailwind CSS', 'JavaScript', 'IIS 10', 'Azure'],
    image: '/img/polymathic.webp',
    alt: 'Polymathic Group home page with a navy hero and a general ledger illustration',
    featured: true,
    closedSource: true,
    // http for now: certificates come with the planned move to Sunbelt's Azure server.
    // Switch these to https then, and remove the hosts from PENDING_HTTPS in site.spec.js.
    links: [
      { type: 'site', label: 'polymathic.com', url: 'http://polymathic.com/' },
      { type: 'site', label: 'parsons.ca', url: 'http://parsons.ca/' },
      { type: 'site', label: 'parsons.on.ca', url: 'http://parsons.on.ca/' }
    ]
  },
  {
    id: 'plb-chat-ide',
    title: 'PL/B IDE Help Bot',
    description:
      'An in-editor bot for looking up PL/B help without leaving the IDE. ' +
      'Built in PL/B with SQLite for storage and currently being tested by colleagues.',
    tags: ['PL/B', 'SQLite'],
    status: 'v0.2 pre-release',
    inProgress: true,
    closedSource: true,
    links: []
  },
  {
    id: 'plb-chromadb-sample',
    title: 'PL/B ChromaDB Sample',
    description:
      'Ask a question about PL/B and get an answer grounded in the HTML help files. ' +
      'Ollama runs Gemma 4 for chat, while embedding-gemma-2 converts the help content ' +
      'into vectors stored in ChromaDB for retrieval-augmented generation (RAG). ' +
      'Planned for release in the PL/B samples repository.',
    tags: ['PL/B', 'ChromaDB', 'Ollama', 'Gemma 4', 'embedding-gemma-2', 'RAG'],
    status: 'Internal demo',
    inProgress: true,
    sourcePlanned: true,
    links: []
  },
  {
    id: 'homelab-omni-proxmox',
    title: 'Talos Kubernetes Homelab',
    description:
      'A three-node Talos Linux Kubernetes cluster on Proxmox VE that keeps running if a node ' +
      'fails. Every change is a Git commit, applied by Flux CD and never by hand, and Sidero ' +
      'Omni manages the machines. Cilium handles networking and load balancing, SOPS and age ' +
      'encrypt secrets, and Renovate keeps versions current.',
    tags: ['Kubernetes', 'Talos Linux', 'Flux CD', 'Cilium', 'Proxmox VE'],
    image: '/img/omni.webp',
    alt: 'Sidero Omni dashboard showing one healthy cluster and three running Talos machines',
    links: [{ type: 'github', url: 'https://github.com/CookingMeister/homelab-omni-proxmox' }]
  },
  {
    id: 'openai-vue-app',
    title: 'Vue AI App',
    description:
      'A chat app you run yourself, for OpenAI models or local ones on Ollama or Strata. It ' +
      'searches the web, reads and creates images, and answers from your own documents with ' +
      'the sources cited (RAG). Chats and the document index stay in the browser, and an ' +
      'Express server keeps the API keys out of it.',
    tags: ['Vue 3', 'Vite', 'Express', 'OpenAI API', 'Ollama', 'IndexedDB', 'RAG'],
    image: '/img/vue-ai-app.webp',
    alt: 'Dark-themed chat app with a list of saved chats and an answer containing Python code',
    // No demo: it runs on the owner's API key or model server, so there is nothing to host publicly.
    links: [{ type: 'github', url: 'https://github.com/CookingMeister/openai-vue-app' }]
  },
  {
    id: 'deep-research-js',
    title: 'Deep Research CLI',
    description:
      'A command-line tool that researches a topic on the web and writes a report with linked ' +
      'sources. Give it a goal and it can find the gaps in its own report, research them, and ' +
      'stop when little is left to learn. It also takes follow-up questions and shows the ' +
      'estimated OpenAI cost. Ported to JavaScript from Aaron Francis’s deep-research and ' +
      'extended.',
    tags: ['Node', 'OpenAI API', 'Exa', 'AI Agents', 'CLI'],
    image: '/img/deep-research.webp',
    alt: 'Dark-themed research report with a table of contents, a summary and linked sources',
    // No demo: it runs in a terminal on the owner's OpenAI key.
    links: [{ type: 'github', url: 'https://github.com/CookingMeister/deep-research-js' }]
  },
  {
    id: 'music-festival-hub',
    title: 'Music Festival Wear',
    description:
      'MERN stack e-commerce application with a product catalogue and cart. I led the team of three.',
    tags: ['MongoDB', 'Express', 'React', 'Node'],
    image: '/img/festival.webp',
    alt: 'E-commerce landing page with logo and best-sellers carousel',
    links: [
      { type: 'demo', url: 'https://music-festival-hub.onrender.com/' },
      { type: 'github', url: 'https://github.com/CookingMeister/music-festival-hub' }
    ]
  },
  {
    id: 'simplyfit',
    title: 'SimplyFit App',
    description: 'MVC fitness tracker with a REST API for workouts. I led the team of four.',
    tags: ['Node', 'Express', 'MVC', 'REST'],
    earlier: true,
    // No demo: Heroku retired its free dynos.
    links: [{ type: 'github', url: 'https://github.com/CookingMeister/fitness-tracker-mvc' }]
  },
  {
    id: 'tech-blog',
    title: 'Tech Blog',
    description: '90s-themed MVC blog with authentication, posts, and threaded comments.',
    tags: ['Sequelize', 'MySQL', 'Express', 'EJS'],
    earlier: true,
    // No demo: Heroku retired its free dynos.
    links: [{ type: 'github', url: 'https://github.com/CookingMeister/tech-blog-sequelize' }]
  },
  {
    id: 'christmas-movie-generator',
    title: 'Christmas Movie Generator',
    description: 'Movie picker using a film API. I coded and fixed bugs on a team of four.',
    tags: ['JavaScript', 'REST API', 'CSS'],
    earlier: true,
    links: [{ type: 'github', url: 'https://github.com/CookingMeister/christmas-movie-generator' }]
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Dashboard',
    description: 'Five-day forecast with city search and persisted recent lookups.',
    tags: ['JavaScript', 'REST API', 'localStorage'],
    earlier: true,
    links: [
      { type: 'demo', url: 'https://cookingmeister.github.io/weather-dashboard/' },
      { type: 'github', url: 'https://github.com/CookingMeister/weather-dashboard' }
    ]
  }
]

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    skills: [
      'JavaScript (ES6+)',
      'PHP',
      'C',
      'C++',
      'PL/B + Visual PL/B',
      'Java',
      'HTML + CSS',
      'SQL',
      'YAML'
    ]
  },
  {
    id: 'frameworks',
    title: 'Libraries & Frameworks',
    skills: [
      'Vue 3 + Vue Router',
      'React + React Router',
      'Node',
      'Express',
      'Spring Boot',
      'GraphQL + Apollo Server',
      'Bootstrap',
      'Tailwind'
    ]
  },
  {
    id: 'hosting',
    title: 'Hosting & Deployment',
    skills: ['Azure', 'IIS 10', 'Cloudflare', 'Netlify', 'Render', 'AWS EC2']
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'IndexedDB', 'ChromaDB (vector database)']
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    skills: ['Git + GitHub/GitLab', 'Vite', 'Webpack', 'Vitest + Jest', 'Postman + Insomnia']
  },
  {
    id: 'infrastructure',
    title: 'Virtualization & Infrastructure',
    homelab: true,
    skills: [
      'Proxmox VE + clusters',
      'TrueNAS CE',
      'Kubernetes',
      'Talos Linux',
      'Sidero Omni',
      'Flux CD (GitOps)',
      'Cilium (eBPF networking)',
      'Traefik',
      'SOPS + age secrets',
      'Renovate',
      'Docker + Podman + Compose'
    ]
  },
  {
    id: 'networking',
    title: 'Networking',
    homelab: true,
    skills: [
      'OPNsense firewall & routing',
      'Managed switches',
      'DNS + DHCP servers',
      'Pi-hole + AdGuard'
    ]
  },
  {
    id: 'systems',
    title: 'Operating Systems & Shell',
    skills: ['Linux', 'Bash + Zsh', 'Windows + WSL', 'PowerShell', 'macOS']
  },
  {
    id: 'ai',
    title: 'AI & Retrieval',
    skills: [
      'Retrieval-augmented generation (RAG)',
      'Claude Code',
      'ChatGPT',
      'Ollama',
      'OpenWebUI',
      'Local models (Qwen, Gemma)',
      'Pi Agent'
    ]
  }
]

export const skillGroups = [
  {
    title: 'Development & tools',
    categories: skillCategories.filter((category) => !category.homelab)
  },
  {
    title: 'Homelab & networking',
    categories: skillCategories.filter((category) => category.homelab)
  }
]

/** Printed by the terminal card on the Resume page, as the output of `whoami`. */
export const whoami = [
  { key: 'name', value: site.name },
  { key: 'role', value: site.role },
  { key: 'leads', value: 'AI integration for PL/B' },
  { key: 'base', value: site.location },
  { key: 'works in', value: 'C, C++, PL/B, PHP, JavaScript' },
  { key: 'runs', value: 'Talos Kubernetes on Proxmox VE' },
  { key: 'before', value: 'Ran professional kitchens, 13 years' }
]

/**
 * Newest first. `kind: 'software'` draws a filled dot on the career line; any
 * other kind ('kitchen', 'education') is life before software and draws a
 * hollow one. Keep this in step with resume/resume.html, the full record.
 */
export const career = [
  {
    when: '2024-06 → now',
    title: 'Software Developer',
    place: 'Sunbelt Computer Software · Remote',
    kind: 'software',
    accomplishments: [
      'Lead AI integration for the PL/B products, including samples published on GitHub.',
      'Built a regular expression engine from scratch in C for the PL/B language runtime.',
      'Migrated Sunbelt’s forum from PHP 5.4 to PHP 8.'
    ]
  },
  {
    when: '2024',
    title: 'Certificate, Full Stack Web Development',
    place: 'University of New Brunswick · top performer, 96%',
    kind: 'software'
  },
  {
    when: '2015-04 → 2023-09',
    title: 'Executive Chef',
    place: 'The Palate Restaurant · Fredericton, NB',
    kind: 'kitchen',
    accomplishments: [
      'Grew revenue to $1.1 million and kept staff turnover low in critical positions.'
    ]
  },
  {
    when: '2002',
    title: 'Bachelor of Arts, Psychology and Philosophy',
    place: 'University of New Brunswick · Fredericton, NB',
    kind: 'education'
  }
]

/** Version-neutral path: replace the file in `public/` and the link still works. */
export const resumeFile = '/resume.pdf'
