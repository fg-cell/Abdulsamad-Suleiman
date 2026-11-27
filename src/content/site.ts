export type ProjectStatus =
  | "Concept"
  | "Prototype"
  | "In development"
  | "Research"
  | "Completed";

export type SkillLevel =
  | "Foundational"
  | "Working knowledge"
  | "Learning"
  | "Exploring";

export type SocialLink = {
  label: string;
  url: string;
  icon: "github" | "linkedin" | "mail" | "x" | "other";
};

export type TimelineEntry = {
  period: string;
  title: string;
  description: string;
  tag: string;
};

export type Skill = {
  name: string;
  summary: string;
  application: string;
  projects: string[];
  level: SkillLevel;
  status: string;
};

export type SkillCategory = {
  id: string;
  name: string;
  accent: "accent" | "cyan" | "emerald";
  description: string;
  skills: Skill[];
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  year: string;
  cover: string;
  accent: "accent" | "cyan" | "emerald" | "violet";
  technologies: string[];
  problem: string;
  solution: string;
  architecture: string[];
  process: string[];
  screenshots: string[];
  lessons: string[];
  roadmap: string[];
  featured: boolean;
};

export type ResearchEntry = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  status: "Exploring" | "Ongoing" | "Published" | "Archived";
  tags: string[];
  updated: string;
  body: string;
};

export type Venture = {
  name: string;
  status: "Idea" | "Concept" | "Experiment";
  summary: string;
  tags: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  body: string;
};

export type BeyondPillar = {
  title: string;
  description: string;
  note: string;
};

export type LearningGroup = {
  title: string;
  description: string;
  items: string[];
};

export type Profile = {
  name: string;
  firstName: string;
  headline: string;
  intro: string;
  shortBio: string;
  location: string;
  availability: string;
  email: string;
  resumeUrl: string;
  portrait: string;
  socials: SocialLink[];
};

export type About = {
  title: string;
  paragraphs: string[];
  philosophy: string;
  ambitions: string[];
  curiosity: string[];
  timeline: TimelineEntry[];
};

export type Education = {
  institution: string;
  department: string;
  level: string;
  period: string;
  interests: string[];
  coursework: string[];
  projects: string[];
  achievements: string[];
};

export type Experience = {
  company: string;
  department: string;
  role: string;
  duration: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technicalExposure: string[];
  projects: string[];
  lessons: string[];
};

export type Contact = {
  title: string;
  description: string;
  email: string;
  formNote: string;
  collaboration: string;
  inquiry: string;
};

export type SiteContent = {
  profile: Profile;
  about: About;
  education: Education;
  experience: Experience;
  skills: SkillCategory[];
  projects: Project[];
  research: ResearchEntry[];
  ventures: Venture[];
  beyond: {
    intro: string;
    pillars: BeyondPillar[];
    gallery: string[];
  };
  learning: {
    intro: string;
    groups: LearningGroup[];
  };
  posts: BlogPost[];
  contact: Contact;
};

export const defaultContent: SiteContent = {
  profile: {
    name: "Abdussamad Suleiman",
    firstName: "Abdussamad",
    headline: "Exploring Technology. Building Ideas. Engineering Possibilities.",
    intro:
      "A computer science student, technology enthusiast, and aspiring software engineer exploring the intersection of artificial intelligence, software engineering, emerging technologies, and innovation.",
    shortBio:
      "Computer science student at the Federal University of Technology, Babura (FUTB), with a practical interest in AI, software engineering, networks, and the ideas that connect them.",
    location: "Nigeria",
    availability: "Open to conversations",
    email: "hello@abdussamad.example",
    resumeUrl: "/api/resume",
    portrait: "/images/abdul.jpg",
    socials: [
      { label: "GitHub", url: "https://github.com/your-handle", icon: "github" },
      { label: "LinkedIn", url: "https://linkedin.com/in/your-handle", icon: "linkedin" },
      { label: "Email", url: "mailto:hello@abdussamad.example", icon: "mail" },
    ],
  },
  about: {
    title: "A builder's mindset, still in motion.",
    paragraphs: [
      "Abdussamad is a computer science student at the Federal University of Technology, Babura (FUTB). His work sits at the intersection of software engineering, artificial intelligence, and emerging technology — with a focus on turning abstract ideas into things that can be tested, understood, and improved.",
      "His technical interests are deliberately broad: Python and JavaScript, React and React Native, backend architecture, databases, blockchain, and the practical deployment of local AI. The through-line is not a single tool. It is a preference for systems that are coherent, useful, and honest about their constraints.",
      "The portfolio is organised as a working map rather than a finished biography. Projects are concepts, prototypes, and experiments. Research notes are questions in progress. The goal is to make the process visible: what is being explored, what is being built, and what is still unknown.",
    ],
    philosophy:
      "Build small enough to understand, clearly enough to explain, and thoughtfully enough to improve.",
    ambitions: [
      "Grow into a software engineer who can move between interface, backend, and infrastructure without losing the thread of the product.",
      "Use AI as a practical layer in real workflows, not as a decorative feature.",
      "Create tools that make complex systems feel a little more human.",
    ],
    curiosity: [
      "Local language models and personal AI infrastructure",
      "Agentic systems that can plan, use tools, and explain their decisions",
      "Blockchain applications where the technology is genuinely the right fit",
      "Backend architecture, database performance, and network fundamentals",
    ],
    timeline: [
      {
        period: "Now",
        title: "Computer science at FUTB",
        description:
          "Building a foundation in software, systems, and computational thinking while exploring AI and emerging technology independently.",
        tag: "Academic",
      },
      {
        period: "Experience",
        title: "Information Technology at NEXIM Bank",
        description:
          "Professional exposure within an IT department at a national development finance institution.",
        tag: "Professional",
      },
      {
        period: "Ongoing",
        title: "Independent building & research",
        description:
          "Prototyping concepts across AI, blockchain, marketplaces, and developer tools, with an emphasis on learning in public.",
        tag: "Exploration",
      },
    ],
  },
  education: {
    institution: "Federal University of Technology, Babura (FUTB)",
    department: "Computer Science",
    level: "Undergraduate",
    period: "Current",
    interests: [
      "Artificial intelligence",
      "Software engineering",
      "Emerging technologies",
      "Systems and networks",
    ],
    coursework: [
      "Computer science foundations",
      "Software development",
      "Data and systems",
      "Technical electives",
    ],
    projects: [
      "Independent AI and software experiments",
      "Concept prototypes across web, mobile, and blockchain",
    ],
    achievements: ["Achievements and certifications can be added in the admin studio."],
  },
  experience: {
    company: "Nigerian Export-Import Bank (NEXIM Bank)",
    department: "Information Technology",
    role: "Role to be added",
    duration: "Duration to be added",
    location: "Nigeria",
    summary:
      "Professional exposure within an Information Technology department at a national development finance institution. Specific responsibilities and outcomes will be documented with care as they are confirmed.",
    responsibilities: [
      "IT department exposure — detailed responsibilities to be added.",
      "Enterprise technology environment — specific projects to be added.",
    ],
    technicalExposure: [
      "Professional IT workflows",
      "Enterprise technology environments",
      "Working alongside technical teams",
    ],
    projects: ["Specific projects to be added."],
    lessons: ["Lessons learned to be added."],
  },
  skills: [
    {
      id: "programming",
      name: "Programming",
      accent: "accent",
      description:
        "The core languages used to move from an idea to a working system, with different strengths for different layers of the stack.",
      skills: [
        {
          name: "Python",
          summary: "Scripting, automation, data work, and AI experimentation.",
          application:
            "Used for practical automation, local AI experiments, and backend scripting where clarity and ecosystem support matter.",
          projects: ["Offixen", "Vyrax", "Local AI experiments"],
          level: "Working knowledge",
          status: "Continuously applied",
        },
        {
          name: "JavaScript",
          summary: "The connective language for modern web and mobile experiences.",
          application:
            "Used across React interfaces, server routes, and interaction-heavy frontend work.",
          projects: ["Syntrix Hub", "NexMarket", "Customer Support Chat"],
          level: "Working knowledge",
          status: "Actively used",
        },
        {
          name: "TypeScript",
          summary: "A typed layer for larger interfaces and safer refactoring.",
          application:
            "Preferred for React, Next.js, and mobile projects where contracts between data and UI matter.",
          projects: ["Customer Support Chat", "NexMarket", "This portfolio"],
          level: "Learning",
          status: "Deepening",
        },
        {
          name: "Java",
          summary: "Object-oriented foundations and backend thinking.",
          application:
            "Academic and foundational work in programming concepts and software structure.",
          projects: ["Coursework and experiments"],
          level: "Foundational",
          status: "Building foundations",
        },
        {
          name: "C++",
          summary: "Low-level thinking and performance-oriented fundamentals.",
          application:
            "Used to strengthen understanding of memory, algorithms, and program structure.",
          projects: ["Coursework and experiments"],
          level: "Foundational",
          status: "Building foundations",
        },
        {
          name: "SQL",
          summary: "The language of structured data and relational thinking.",
          application:
            "Used for querying, modelling, and understanding the data layer behind applications.",
          projects: ["NexMarket", "Customer Support Chat", "Database experiments"],
          level: "Working knowledge",
          status: "Actively used",
        },
      ],
    },
    {
      id: "frontend",
      name: "Frontend",
      accent: "cyan",
      description:
        "Interfaces built around clarity, motion, and the small details that make software feel considered.",
      skills: [
        {
          name: "React",
          summary: "Component-driven interfaces with a focus on interaction and state.",
          application:
            "The primary UI layer for portfolio work, dashboards, and product concepts.",
          projects: ["This portfolio", "NexMarket", "Syntrix Hub"],
          level: "Working knowledge",
          status: "Actively used",
        },
        {
          name: "React Native",
          summary: "Mobile interfaces that share a mental model with the web.",
          application:
            "Used for Expo-based mobile concepts and real-time support experiences.",
          projects: ["Customer Support Chat", "NexMarket"],
          level: "Learning",
          status: "Actively building",
        },
        {
          name: "HTML",
          summary: "Semantic structure and accessible foundations.",
          application:
            "The base layer for every interface, with attention to hierarchy and meaning.",
          projects: ["All web projects"],
          level: "Working knowledge",
          status: "Applied daily",
        },
        {
          name: "CSS",
          summary: "Layout, rhythm, and responsive visual systems.",
          application:
            "Used to build design systems, layouts, and the visual language of this site.",
          projects: ["This portfolio", "NexMarket"],
          level: "Working knowledge",
          status: "Actively used",
        },
      ],
    },
    {
      id: "backend",
      name: "Backend",
      accent: "emerald",
      description:
        "The invisible architecture that makes products reliable, connected, and useful.",
      skills: [
        {
          name: "Node.js",
          summary: "Server-side JavaScript for APIs and application logic.",
          application:
            "Used for API routes, server actions, and lightweight backend services.",
          projects: ["Customer Support Chat", "This portfolio"],
          level: "Working knowledge",
          status: "Actively used",
        },
        {
          name: "API design",
          summary: "Clear contracts between clients, services, and data.",
          application:
            "Practical REST and server-action patterns for connecting interfaces to backend workflows.",
          projects: ["Customer Support Chat", "NexMarket"],
          level: "Learning",
          status: "Deepening",
        },
        {
          name: "Authentication",
          summary: "Secure access patterns and session handling.",
          application:
            "Supabase Auth patterns for admin access and authenticated product experiences.",
          projects: ["This portfolio admin", "Customer Support Chat"],
          level: "Learning",
          status: "Deepening",
        },
        {
          name: "Backend architecture",
          summary: "Structuring systems so they remain understandable as they grow.",
          application:
            "A focus on boundaries, server/client separation, and maintainable data flows.",
          projects: ["Customer Support Chat", "NexMarket", "Offixen"],
          level: "Learning",
          status: "Ongoing",
        },
      ],
    },
    {
      id: "databases",
      name: "Databases",
      accent: "accent",
      description:
        "Structured data, relational thinking, and the practical work of keeping information coherent.",
      skills: [
        {
          name: "PostgreSQL",
          summary: "A relational foundation for durable, queryable application data.",
          application:
            "Used for structured product data, auth relationships, and content models.",
          projects: ["NexMarket", "Customer Support Chat", "This portfolio"],
          level: "Working knowledge",
          status: "Actively used",
        },
        {
          name: "Supabase",
          summary: "Postgres-backed backend services with auth and realtime primitives.",
          application:
            "Used for authentication, content storage, realtime messaging, and admin workflows.",
          projects: ["This portfolio", "Customer Support Chat", "NexMarket"],
          level: "Working knowledge",
          status: "Actively used",
        },
        {
          name: "SQLite",
          summary: "A compact relational database for local and embedded use cases.",
          application:
            "Used for small local datasets, prototyping, and understanding relational constraints.",
          projects: ["Local experiments"],
          level: "Foundational",
          status: "Exploring",
        },
      ],
    },
    {
      id: "ai",
      name: "Artificial Intelligence",
      accent: "emerald",
      description:
        "A practical interest in AI systems, local models, and the infrastructure around them.",
      skills: [
        {
          name: "AI agents",
          summary: "Systems that can plan, call tools, and operate within boundaries.",
          application:
            "Explored as a way to support design and organisational workflows with structured assistance.",
          projects: ["Offixen", "Syntrix Hub", "Vyrax"],
          level: "Exploring",
          status: "Actively learning",
        },
        {
          name: "LLMs",
          summary: "Language models as components in larger systems, not standalone magic.",
          application:
            "Used for retrieval, drafting, and reasoning support where outputs can be checked against verified content.",
          projects: ["This portfolio assistant", "Offixen", "Vyrax"],
          level: "Working knowledge",
          status: "Deepening",
        },
        {
          name: "Local AI deployment",
          summary: "Running models locally for privacy, control, and experimentation.",
          application:
            "A focus on local-first AI stacks and the trade-offs between capability, latency, and hardware.",
          projects: ["Offixen", "Local AI lab"],
          level: "Learning",
          status: "Actively exploring",
        },
        {
          name: "AI automation",
          summary: "Connecting models to real workflows and tool use.",
          application:
            "Practical automation patterns for repetitive technical and organisational tasks.",
          projects: ["Offixen", "Research notes"],
          level: "Exploring",
          status: "Exploring",
        },
        {
          name: "Prompt engineering",
          summary: "Designing instructions and context for reliable model behaviour.",
          application:
            "Used to shape assistant behaviour, retrieval quality, and structured outputs.",
          projects: ["This portfolio assistant", "Offixen"],
          level: "Working knowledge",
          status: "Practising",
        },
      ],
    },
    {
      id: "blockchain",
      name: "Blockchain",
      accent: "cyan",
      description:
        "Distributed systems explored through use cases where trust and verification genuinely matter.",
      skills: [
        {
          name: "Solidity",
          summary: "Smart contract development for Ethereum-based systems.",
          application:
            "Used to explore transparent voting, verification, and on-chain state design.",
          projects: ["VoteChain"],
          level: "Foundational",
          status: "Learning",
        },
        {
          name: "Ethereum",
          summary: "The ecosystem context for smart contracts and Web3 applications.",
          application:
            "Studied alongside contract design to understand deployment, wallets, and transaction flow.",
          projects: ["VoteChain"],
          level: "Foundational",
          status: "Exploring",
        },
        {
          name: "Smart contracts",
          summary: "Programmable rules with explicit constraints and trade-offs.",
          application:
            "Explored as a way to reason about trust, transparency, and tamper-evident records.",
          projects: ["VoteChain", "BlockMed"],
          level: "Foundational",
          status: "Learning",
        },
        {
          name: "Web3",
          summary: "The interface layer between users, wallets, and on-chain systems.",
          application:
            "A focus on making blockchain concepts understandable and usable beyond the technical core.",
          projects: ["VoteChain", "BlockMed"],
          level: "Foundational",
          status: "Exploring",
        },
      ],
    },
    {
      id: "networking",
      name: "Networking",
      accent: "accent",
      description:
        "The physical and logical connections that make distributed software possible.",
      skills: [
        {
          name: "Computer networking",
          summary: "Protocols, addressing, and the movement of data between systems.",
          application:
            "Academic and practical foundations for understanding how applications communicate.",
          projects: ["Coursework and infrastructure notes"],
          level: "Foundational",
          status: "Building foundations",
        },
        {
          name: "Cisco technologies",
          summary: "Enterprise networking concepts and device-level fundamentals.",
          application:
            "Used to build a practical understanding of network configuration and topology.",
          projects: ["Networking labs"],
          level: "Foundational",
          status: "Learning",
        },
        {
          name: "Networking fundamentals",
          summary: "The base layer for debugging distributed systems.",
          application:
            "A grounding in how requests, addresses, and routes shape application behaviour.",
          projects: ["Backend and infrastructure projects"],
          level: "Working knowledge",
          status: "Applying",
        },
      ],
    },
    {
      id: "tools",
      name: "Developer Tools",
      accent: "emerald",
      description:
        "The environment that makes building, iterating, and collaborating sustainable.",
      skills: [
        {
          name: "Git",
          summary: "Version control and a history of decisions.",
          application:
            "Used for every project to track changes, experiment safely, and document progress.",
          projects: ["All projects"],
          level: "Working knowledge",
          status: "Applied daily",
        },
        {
          name: "GitHub",
          summary: "The collaboration layer for code and project history.",
          application:
            "Used for repositories, issues, and the public record of work in progress.",
          projects: ["All projects"],
          level: "Working knowledge",
          status: "Applied daily",
        },
        {
          name: "VS Code",
          summary: "The primary editor and extension environment.",
          application:
            "The daily workspace for frontend, backend, and infrastructure work.",
          projects: ["All projects"],
          level: "Working knowledge",
          status: "Applied daily",
        },
        {
          name: "Antigravity",
          summary: "An AI-assisted development environment in the toolkit.",
          application:
            "Explored for accelerating implementation, debugging, and technical exploration.",
          projects: ["This portfolio", "Prototyping"],
          level: "Exploring",
          status: "Exploring",
        },
        {
          name: "Ollama",
          summary: "Local model runtime for private AI experimentation.",
          application:
            "Used to run and compare local models for AI infrastructure research.",
          projects: ["Local AI lab", "Offixen"],
          level: "Learning",
          status: "Actively exploring",
        },
      ],
    },
  ],
  projects: [
    {
      slug: "syntrix-hub",
      name: "Syntrix Hub",
      category: "AI × Design",
      tagline: "AI-assisted architectural and structural design platform",
      description:
        "A concept for an AI-assisted workspace that helps designers explore architectural and structural ideas earlier, with constraints made visible instead of hidden.",
      status: "Concept",
      year: "Ongoing",
      cover: "syntrix",
      accent: "accent",
      technologies: ["Python", "AI agents", "TypeScript", "3D visualization"],
      problem:
        "Architectural and structural design involves a large number of interdependent decisions. Early exploration is often slowed by the need to translate an idea into constraints, geometry, and validation.",
      solution:
        "Syntrix Hub explores an interface where AI agents assist with option generation, constraint checking, and explanation. The emphasis is on a transparent collaboration between designer intent and computational support.",
      architecture: [
        "Client workspace for design intent and review",
        "AI orchestration layer for structured agent tasks",
        "Design knowledge layer for constraints and references",
        "Visualization layer for spatial understanding",
      ],
      process: [
        "Map the decisions a designer makes early in a project",
        "Prototype a focused workspace rather than a full CAD replacement",
        "Explore how agents can propose options and explain trade-offs",
        "Validate against small design scenarios before scaling",
      ],
      screenshots: [],
      lessons: [
        "AI should assist judgement, not replace it.",
        "Clear constraints make AI output more useful and more trustworthy.",
      ],
      roadmap: [
        "Build a focused interactive prototype",
        "Add constraint validation and explanation views",
        "Publish a case study with honest limitations",
      ],
      featured: true,
    },
    {
      slug: "votechain",
      name: "VoteChain",
      category: "Blockchain",
      tagline: "Blockchain-based voting system",
      description:
        "A concept for transparent, verifiable voting that explores how blockchain can support trust without pretending to solve every problem in an election.",
      status: "Concept",
      year: "Ongoing",
      cover: "votechain",
      accent: "cyan",
      technologies: ["Solidity", "Ethereum", "Web3", "TypeScript"],
      problem:
        "Voting systems need to balance accessibility, privacy, verifiability, and resistance to tampering. Blockchain is often proposed as a solution without a clear model of what it actually guarantees.",
      solution:
        "VoteChain explores a narrow, verifiable voting workflow: eligibility checks, a transparent record, and a user interface that explains the trust model rather than hiding it.",
      architecture: [
        "Smart contracts for voting rules and record keeping",
        "Wallet and identity layer for participant interaction",
        "Frontend dashboard for participation and verification",
        "Off-chain documentation for assumptions and limitations",
      ],
      process: [
        "Define the trust boundaries before writing contracts",
        "Prototype a small election scenario",
        "Test privacy, accessibility, and failure modes",
        "Document what blockchain does and does not provide",
      ],
      screenshots: [],
      lessons: [
        "The hardest part is the governance model, not the contract.",
        "A clear explanation of limitations is part of the product.",
      ],
      roadmap: [
        "Refine the voting model and privacy approach",
        "Build a minimal verifiable demo",
        "Publish the trust model and limitations",
      ],
      featured: true,
    },
    {
      slug: "offixen",
      name: "Offixen",
      category: "AI × Productivity",
      tagline: "On-premises AI framework concept for organizational productivity",
      description:
        "A concept for local-first AI infrastructure that helps organizations use language models without sending every workflow to a third-party cloud.",
      status: "Concept",
      year: "Ongoing",
      cover: "offixen",
      accent: "emerald",
      technologies: ["Local AI", "LLMs", "Supabase", "Next.js"],
      problem:
        "Organizations want AI-assisted workflows, but many tools trade privacy, control, and deployment flexibility for convenience.",
      solution:
        "Offixen explores a modular framework for local or self-hosted AI: document retrieval, workflow automation, and an interface that makes model behaviour inspectable.",
      architecture: [
        "Local model runtime and orchestration",
        "Document retrieval and permission-aware context",
        "Workflow layer for repeatable tasks",
        "Admin interface for configuration and audit",
      ],
      process: [
        "Identify workflows where local AI is a realistic fit",
        "Prototype retrieval and automation in a controlled environment",
        "Evaluate privacy, latency, and maintenance trade-offs",
        "Refine the framework around practical constraints",
      ],
      screenshots: [],
      lessons: [
        "Local-first AI is an infrastructure problem as much as a model problem.",
        "Trust requires visibility into what the system retrieved and did.",
      ],
      roadmap: [
        "Define a small set of high-value workflows",
        "Build a local prototype with retrieval",
        "Document deployment and privacy boundaries",
      ],
      featured: true,
    },
    {
      slug: "nexmarket",
      name: "NexMarket",
      category: "Marketplace",
      tagline: "Campus peer-to-peer marketplace",
      description:
        "A concept for a campus marketplace that makes it easier for students to trade, discover, and connect around the things they need.",
      status: "Concept",
      year: "Ongoing",
      cover: "nexmarket",
      accent: "accent",
      technologies: ["React Native", "Expo", "Supabase", "PostgreSQL"],
      problem:
        "Campus exchange often happens through scattered chats and informal groups. Discovery, trust, and repeat use are difficult to coordinate.",
      solution:
        "NexMarket explores a mobile-first marketplace with structured listings, search, messaging, and a clear identity layer for campus users.",
      architecture: [
        "Expo mobile client for listings and messaging",
        "Supabase database for listings, users, and conversations",
        "Search and discovery layer",
        "Trust and moderation workflow",
      ],
      process: [
        "Map how students currently find and exchange items",
        "Prototype listing and discovery flows",
        "Test messaging and trust signals",
        "Iterate on a minimal, useful mobile experience",
      ],
      screenshots: [],
      lessons: [
        "Marketplaces live or die on trust and liquidity.",
        "The interface must make the next action obvious.",
      ],
      roadmap: [
        "Build a focused mobile prototype",
        "Add search, messaging, and profile trust signals",
        "Test with a small campus community",
      ],
      featured: false,
    },
    {
      slug: "blockmed",
      name: "BlockMed",
      category: "HealthTech",
      tagline: "Healthcare technology concept",
      description:
        "A concept exploring how distributed records and clear permissions could support healthcare data workflows — with privacy and clinical judgement treated as first-class constraints.",
      status: "Concept",
      year: "Ongoing",
      cover: "blockmed",
      accent: "emerald",
      technologies: ["Blockchain", "Supabase", "TypeScript"],
      problem:
        "Healthcare data is sensitive, fragmented, and governed by strict rules. Blockchain is often proposed as a record layer without a realistic model of consent, access, or clinical use.",
      solution:
        "BlockMed explores a consent-aware record and access concept that makes permissions explicit and keeps clinical decisions with qualified humans.",
      architecture: [
        "Permission and consent model",
        "Record metadata and verification layer",
        "Access-controlled interface",
        "Audit and review workflow",
      ],
      process: [
        "Define privacy and consent requirements first",
        "Prototype a narrow record workflow",
        "Test access rules and audit visibility",
        "Document clinical and regulatory limitations",
      ],
      screenshots: [],
      lessons: [
        "In healthcare, the model of consent matters more than the ledger.",
        "A concept must be honest about what it cannot replace.",
      ],
      roadmap: [
        "Refine the consent and access model",
        "Build a minimal demonstration",
        "Publish limitations and responsible-use notes",
      ],
      featured: false,
    },
    {
      slug: "vyrax",
      name: "Vyrax",
      category: "AI × Architecture",
      tagline: "AI-assisted architectural intelligence concept",
      description:
        "A concept for an architectural intelligence layer that helps explore references, spatial relationships, and design decisions with AI assistance.",
      status: "Concept",
      year: "Ongoing",
      cover: "vyrax",
      accent: "violet",
      technologies: ["Python", "LLMs", "3D visualization"],
      problem:
        "Architectural exploration requires moving between references, constraints, and spatial intuition. The process is rich but hard to capture in a simple tool.",
      solution:
        "Vyrax explores a research-oriented interface for collecting references, asking structured questions, and connecting insights to spatial design decisions.",
      architecture: [
        "Reference and knowledge layer",
        "AI-assisted exploration interface",
        "Spatial visualization component",
        "Review and annotation workflow",
      ],
      process: [
        "Study how designers collect and use references",
        "Prototype a structured exploration flow",
        "Test AI suggestions against design intent",
        "Refine the concept around real constraints",
      ],
      screenshots: [],
      lessons: [
        "Good architectural AI needs context, not just generation.",
        "The interface should support judgement, not replace it.",
      ],
      roadmap: [
        "Build a reference exploration prototype",
        "Connect insights to a spatial view",
        "Publish a concept study",
      ],
      featured: false,
    },
    {
      slug: "customer-support-chat",
      name: "Customer Support Chat",
      category: "Product",
      tagline: "Real-time customer-support messaging application",
      description:
        "A real-time support messaging concept built with Expo, React Native, and Supabase, focused on clear conversations, fast context, and a calm mobile experience.",
      status: "In development",
      year: "Current",
      cover: "support",
      accent: "cyan",
      technologies: ["Expo", "React Native", "Supabase", "TypeScript"],
      problem:
        "Support conversations often lose context across channels, and mobile users need a fast, reliable way to get help without friction.",
      solution:
        "The project explores a mobile-first support chat with real-time messaging, conversation state, and a structured view of the customer's context.",
      architecture: [
        "Expo mobile client with React Native",
        "Supabase authentication and database",
        "Realtime messaging layer",
        "Conversation and context model",
      ],
      process: [
        "Design the core conversation flow",
        "Implement authentication and messaging primitives",
        "Handle loading, failure, and offline states",
        "Refine the mobile interaction model",
      ],
      screenshots: [],
      lessons: [
        "Real-time products are mostly about state and recovery.",
        "A calm interface is a functional requirement in support contexts.",
      ],
      roadmap: [
        "Complete core messaging flows",
        "Add conversation context and notifications",
        "Test with real support scenarios",
      ],
      featured: true,
    },
  ],
  research: [
    {
      slug: "local-llms",
      title: "Local LLMs as a personal AI stack",
      category: "Artificial Intelligence",
      summary:
        "What changes when language models run locally instead of in a hosted API? A research note on privacy, latency, hardware, and the practical shape of a personal AI stack.",
      status: "Ongoing",
      tags: ["Local AI", "LLMs", "Ollama"],
      updated: "2026-11-18",
      body: `## The question
Local models move the boundary of AI infrastructure closer to the user. The interesting question is not whether they can match the largest hosted models, but what becomes possible when inference, data, and control sit in the same place.

## Constraints first
Hardware, context length, and latency shape the experience more than a benchmark table suggests. A local stack is a set of trade-offs: privacy and control against memory, speed, and maintenance.

## Practical directions
- Use local models for tasks where data sensitivity or offline use matters.
- Treat retrieval and context design as first-class parts of the system.
- Measure real workflows rather than optimising for a single demo.

## Open questions
How do we build a local AI stack that is understandable to non-specialists? What does a good failure mode look like when the model is unavailable or wrong?`,
    },
    {
      slug: "ai-infrastructure",
      title: "AI infrastructure is mostly plumbing",
      category: "AI Infrastructure",
      summary:
        "The model is only one part of an AI system. Retrieval, permissions, observability, and failure handling often determine whether the system is useful.",
      status: "Exploring",
      tags: ["AI infrastructure", "Retrieval", "Systems"],
      updated: "2026-11-12",
      body: `## The model is not the product
A language model is a component. Around it sit retrieval, permissions, scheduling, logging, and user interfaces. The quality of those layers determines whether the AI feature feels coherent.

## What to instrument
- Which context was retrieved?
- Which tools were available?
- What did the system do, and why?
- How does the user correct or override it?

## Design principle
Make the system inspectable. If a user cannot understand why an answer was produced, trust becomes fragile.`,
    },
    {
      slug: "agentic-systems",
      title: "Agentic systems need clear boundaries",
      category: "Agentic Systems",
      summary:
        "Agents are useful when their scope, tools, and stopping conditions are explicit. This note explores the design constraints behind agentic workflows.",
      status: "Ongoing",
      tags: ["AI agents", "Tool use", "Workflow"],
      updated: "2026-11-08",
      body: `## Agents as constrained collaborators
An agent is most useful when its job is narrow and its permissions are explicit. Broad autonomy is not automatically better; it is often harder to debug and explain.

## Three boundaries
1. **Scope** — what decision is the agent allowed to make?
2. **Tools** — what can it access, and what can it change?
3. **Stopping conditions** — how does the workflow end or escalate?

## The design goal
Build agents that can be reviewed, corrected, and trusted within a defined workflow.`,
    },
    {
      slug: "organizational-ai",
      title: "Organizational AI needs a workflow, not a chatbot",
      category: "Organizational AI",
      summary:
        "A chatbot is a surface, not a system. Organizational AI becomes useful when it is attached to a real workflow with clear inputs, outputs, and accountability.",
      status: "Exploring",
      tags: ["Organizational AI", "Automation", "Workflow"],
      updated: "2026-11-02",
      body: `## Start with the workflow
The most useful AI feature is often a small, well-defined step inside an existing process: summarising a document, preparing a draft, routing a request, or checking a constraint.

## Make accountability explicit
Who owns the output? What happens when the model is wrong? How is the result reviewed? These questions matter more than the sophistication of the interface.

## A useful test
If you removed the AI layer, would the workflow still be understandable? If not, the problem may be process design rather than intelligence.`,
    },
    {
      slug: "blockchain-applications",
      title: "Blockchain applications: find the right trust problem",
      category: "Blockchain",
      summary:
        "Blockchain is a design choice, not a default. This note explores the trust problems where distributed verification genuinely adds value.",
      status: "Ongoing",
      tags: ["Blockchain", "Smart contracts", "Trust"],
      updated: "2026-10-26",
      body: `## Start with the trust model
A blockchain application should begin with a clear question: what needs to be shared, what needs to be verified, and who is not trusted to verify it alone?

## Where it fits
Blockchain can be useful when multiple parties need a shared record with explicit rules and a transparent history. It is less useful when a single trusted database already solves the problem.

## Where it does not fit
It does not automatically provide privacy, identity, governance, or usability. Those layers must be designed separately.`,
    },
    {
      slug: "backend-architecture",
      title: "Backend architecture: boundaries before frameworks",
      category: "Backend",
      summary:
        "The hardest backend decisions are usually about boundaries and data ownership, not about which framework to choose.",
      status: "Exploring",
      tags: ["Backend", "Architecture", "APIs"],
      updated: "2026-10-19",
      body: `## Frameworks are downstream
A framework is a tool for implementing boundaries, not a substitute for deciding where they belong. The first question is what owns which data and which operations are allowed to change it.

## Practical boundaries
- Separate client state from durable data.
- Make server actions explicit about permissions.
- Keep validation close to the boundary where data enters the system.
- Design for failure before designing for scale.

## A useful habit
Write down the data flow before writing the endpoint. If the flow is confusing on paper, it will be confusing in code.`,
    },
    {
      slug: "database-optimization",
      title: "Database optimization begins with the query",
      category: "Databases",
      summary:
        "Indexes and caching are not the first step. Understanding the query pattern and the shape of the data comes first.",
      status: "Exploring",
      tags: ["PostgreSQL", "Databases", "Performance"],
      updated: "2026-10-12",
      body: `## Measure the pattern
Before adding an index, understand which queries run, how often, and with what selectivity. A fast-looking query on a small dataset can hide a very different story at scale.

## The usual suspects
- Missing or mismatched indexes
- N+1 query patterns
- Unbounded result sets
- Schema choices that make the query awkward

## The habit
Explain the query plan, change one thing, measure again. Optimization is a loop, not a single decision.`,
    },
    {
      slug: "networking-infrastructure",
      title: "Networking infrastructure: the layer between services",
      category: "Networking",
      summary:
        "Requests do not fail in the abstract. They fail at addresses, ports, routes, and boundaries — and those are the first things to inspect.",
      status: "Exploring",
      tags: ["Networking", "Infrastructure", "Cisco"],
      updated: "2026-10-05",
      body: `## Start at the path
When a service is unreachable, the useful first question is not which framework is broken. It is: what is the path, and where does it stop?

## Inspect the layers
- DNS and addressing
- Routing and ports
- Firewalls and access rules
- Application-level timeouts and retries

## Why it matters
Application developers do not need to become network engineers, but they do need enough vocabulary to reason about the boundary between their code and the systems around it.`,
    },
  ],
  ventures: [
    {
      name: "Local-first AI studio",
      status: "Idea",
      summary:
        "A small studio concept for building private, deployable AI workflows for organizations that need control over their data and infrastructure.",
      tags: ["AI", "Infrastructure", "Services"],
    },
    {
      name: "Campus commerce layer",
      status: "Concept",
      summary:
        "An exploration of the infrastructure behind campus marketplaces: trust, discovery, messaging, and repeat use.",
      tags: ["Marketplace", "Mobile", "Community"],
    },
    {
      name: "Design intelligence toolkit",
      status: "Experiment",
      summary:
        "A research-oriented toolkit for connecting references, constraints, and spatial decisions in early design exploration.",
      tags: ["AI", "Design", "3D"],
    },
  ],
  beyond: {
    intro:
      "The person behind the technical work is still being documented. This section is intentionally editorial: interests, questions, and ways of thinking rather than a list of invented hobbies.",
    pillars: [
      {
        title: "Learning in public",
        description:
          "Notes, experiments, and half-finished ideas are part of the process. The goal is to make learning visible, not to pretend it is finished.",
        note: "Process over polish",
      },
      {
        title: "Interface craft",
        description:
          "A fascination with how software feels — spacing, motion, hierarchy, and the small decisions that make an interface calm.",
        note: "Details matter",
      },
      {
        title: "Systems curiosity",
        description:
          "A preference for connecting the layers: interface, backend, data, network, and the people who use the result.",
        note: "See the whole",
      },
      {
        title: "Ideas worth keeping",
        description:
          "A place for books, essays, and questions that change how a problem is approached. Specific favourites can be added in the admin studio.",
        note: "Stay curious",
      },
    ],
    gallery: [],
  },
  learning: {
    intro:
      "A living map of what is being learned, what has been explored, and what is next. No invented percentages — just the shape of the journey.",
    groups: [
      {
        title: "Currently learning",
        description: "Active areas of study and practice.",
        items: [
          "Local LLM deployment and AI infrastructure",
          "React Native and Supabase for mobile products",
          "Smart contract fundamentals with Solidity",
          "Advanced networking and infrastructure basics",
        ],
      },
      {
        title: "Recently explored",
        description: "Topics that have moved from idea to experiment.",
        items: [
          "AI agents and tool-using workflows",
          "Blockchain voting and verification concepts",
          "Realtime messaging with Supabase",
          "PostgreSQL data modelling",
        ],
      },
      {
        title: "Technologies to master",
        description: "The next layer of depth, not a finish line.",
        items: [
          "TypeScript architecture",
          "Backend and API design",
          "AI evaluation and observability",
          "Systems and network fundamentals",
        ],
      },
      {
        title: "Learning milestones",
        description: "Foundations that are now part of the toolkit.",
        items: [
          "Python and JavaScript foundations",
          "Git and GitHub workflows",
          "React component thinking",
          "Relational databases and SQL",
        ],
      },
    ],
  },
  posts: [
    {
      slug: "local-llms-as-a-personal-ai-stack",
      title: "Local LLMs as a personal AI stack",
      excerpt:
        "A research note on what changes when language models run locally, and why the infrastructure around the model matters more than the model name.",
      category: "AI",
      date: "2026-11-18",
      readingTime: "5 min",
      body: `Local models move the boundary of AI infrastructure closer to the user. The interesting question is not whether they can match the largest hosted models, but what becomes possible when inference, data, and control sit in the same place.

## Constraints first

Hardware, context length, and latency shape the experience more than a benchmark table suggests. A local stack is a set of trade-offs: privacy and control against memory, speed, and maintenance.

## The practical stack

A useful local setup starts with a clear workflow. What should the model do? What data is it allowed to see? What happens when it is unavailable? These questions matter more than the model's parameter count.

## Open questions

How do we make a local AI stack understandable to non-specialists? What does a good failure mode look like when the model is unavailable or wrong? These are the questions that make the work interesting.`,
    },
    {
      slug: "designing-a-blockchain-voting-prototype",
      title: "Designing a blockchain voting prototype",
      excerpt:
        "Constraints before code: a field note on the trust model behind VoteChain and why the hardest part is governance, not the smart contract.",
      category: "Blockchain",
      date: "2026-11-08",
      readingTime: "6 min",
      body: `A voting system is a set of promises. It promises eligibility, privacy, verifiability, and a result that people can trust. Blockchain can support some of those promises, but it cannot make the others disappear.

## Start with the trust model

Before writing a contract, write down the assumptions: who is eligible, what is public, what must remain private, and who can change the rules. The contract is an implementation of those assumptions.

## The interface is part of the trust model

If users cannot understand what was recorded or how to verify it, the system is not trustworthy. The interface needs to explain the model, not hide it behind technical language.

## What blockchain does not solve

It does not automatically provide identity, privacy, governance, or accessibility. Those layers must be designed separately and tested against real constraints.`,
    },
    {
      slug: "notes-on-react-native-and-supabase",
      title: "Notes on React Native and Supabase",
      excerpt:
        "Practical observations from building a real-time mobile concept: auth, messaging, failure states, and the details that make a mobile product feel calm.",
      category: "Mobile",
      date: "2026-10-30",
      readingTime: "4 min",
      body: `Real-time mobile products are mostly about state. The network will fail, the user will switch apps, and the conversation will need to recover without losing context.

## Authentication first

Supabase makes it practical to connect a mobile client to auth and data quickly. The useful work is in the details: session handling, refresh behaviour, and clear error states.

## Messaging is a state machine

A message has a lifecycle: composing, sending, sent, delivered, read, failed. The interface needs to make that lifecycle visible without turning the screen into a diagnostic tool.

## Calm is a feature

Support contexts are stressful enough. A calm interface is not decoration; it is a functional requirement.`,
    },
    {
      slug: "backend-boundaries-before-frameworks",
      title: "Backend boundaries before frameworks",
      excerpt:
        "A short note on why the hardest backend decisions are about ownership and boundaries, not about choosing the latest framework.",
      category: "Backend",
      date: "2026-10-19",
      readingTime: "4 min",
      body: `A framework is a tool for implementing boundaries, not a substitute for deciding where they belong. The first question is what owns which data and which operations are allowed to change it.

## Make permissions explicit

Every server action should be able to answer: who is allowed to do this, and what data are they allowed to touch? If the answer is implicit, the system will eventually become difficult to change.

## Design for failure

Timeouts, retries, duplicate submissions, and partial failures are not edge cases. They are part of the design. A backend that only works in the happy path is not finished.

## Write the flow down

If the data flow is confusing on paper, it will be confusing in code. The discipline of writing it down is a cheap form of architecture.`,
    },
  ],
  contact: {
    title: "Let's build something considered.",
    description:
      "For collaborations, project conversations, research exchanges, or a thoughtful hello. The form is private, validated, and protected against basic spam.",
    email: "hello@abdussamad.example",
    formNote:
      "This is a placeholder contact address. Replace it in the admin studio before publishing.",
    collaboration:
      "Open to conversations about AI, software engineering, emerging technology, and ideas that deserve a careful build.",
    inquiry:
      "If you have a project in mind, include a short description of the problem, the people it is for, and the constraints you are working within.",
  },
};