/**
 * Single source of truth for all portfolio content.
 * NOTE: links marked TODO are placeholders — replace with real URLs.
 */

export const profile = {
  name: "Muhammad Adnan",
  initials: "MA",
  roles: ["Software Engineer", "AI Developer", "Full-Stack Flutter Developer"],
  badge: "Software Engineer • AI Developer",
  headline: ["Building Intelligent Software", "That Solves Real Problems."],
  intro:
    "Software Engineer and AI Developer focused on building AI-powered applications, RAG systems, intelligent agents, mobile applications, and modern full-stack solutions.",
  availability: "Available for opportunities",
  email: "muhammadadnan5456@gmail.com",
  phone: "+92 317 5959854",
  greeting: "Hi, I am Muhammad Adnan",
  github: "https://github.com/EngrMuhammadAdnan",
  githubHandle: "github.com/EngrMuhammadAdnan",
  linkedin: "https://www.linkedin.com/in/it-muhammad-adnan/",
  linkedinHandle: "linkedin.com/in/it-muhammad-adnan",
  cv: "https://drive.google.com/file/d/1faoRvDsuSLPFtdVm5Y_vYhlU1_dFZPNn/view?usp=sharing",
  location: "Peshawar, Pakistan",
};

export const about = {
  paragraphs: [
    "I'm a Software Engineer and AI Developer building practical software — from AI-powered applications and retrieval systems to cross-platform mobile apps and full-stack solutions.",
    "My work spans Generative AI and RAG pipelines with LangChain, LangGraph, LLMs, embeddings and vector databases, alongside Flutter and Android mobile development, REST APIs, Firebase and SQL databases.",
    "I care about clean architecture, readable code and software that actually solves a problem for the person using it.",
  ],
  focus: [
    {
      title: "AI & Software Engineering",
      description:
        "Designing and building AI-powered applications on top of LLM APIs with solid engineering fundamentals.",
    },
    {
      title: "RAG & Agentic AI",
      description:
        "Retrieval-augmented generation, embeddings, vector search and agent workflows with LangChain and LangGraph.",
    },
    {
      title: "Mobile & Full-Stack Development",
      description:
        "Flutter and Android applications backed by REST APIs, Firebase and SQL databases.",
    },
  ],
};

export type SkillGroup = { category: string; icon: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    category: "AI / Generative AI",
    icon: "Brain",
    skills: [
      "LLMs",
      "RAG",
      "LangChain",
      "LangGraph",
      "AI Agents",
      "Embeddings",
      "Vector Databases",
      "Prompt Engineering",
    ],
  },
  {
    category: "Programming",
    icon: "Code2",
    skills: ["Python", "C++", "Dart", "PHP", "JavaScript", "SQL", "HTML5", "CSS"],
  },
  {
    category: "Mobile Development",
    icon: "Smartphone",
    skills: ["Flutter", "Android", "Kotlin", "Jetpack Compose", "Firebase"],
  },
  {
    category: "Web / Backend",
    icon: "Server",
    skills: ["REST APIs", "API Integration", "Full-Stack Development", "PHP"],
  },
  {
    category: "Databases",
    icon: "Database",
    skills: ["MySQL", "SQLite", "Firebase"],
  },
  {
    category: "Tools",
    icon: "Wrench",
    skills: ["Docker", "Git", "GitHub", "VS Code", "Android Studio"],
  },
];

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  highlights: string[];
  problem: string;
  solution: string;
  approach: string;
  featured?: boolean;
  // TODO: replace placeholders with real repository / demo links
  github?: string;
  demo?: string;
  accent: "primary" | "accent";
};

export const projects: Project[] = [
  {
    id: "wilert",
    name: "WiLert",
    tagline: "Infrastructure-less Alerts Communication System",
    description:
      "An offline communication application enabling device-to-device messaging without traditional internet infrastructure.",
    tech: ["Kotlin", "Jetpack Compose", "Android", "Wi-Fi Direct"],
    highlights: [
      "Offline communication",
      "Wi-Fi Direct",
      "Device-to-device messaging",
      "Android",
      "Kotlin",
      "Jetpack Compose",
    ],
    problem:
      "In emergencies or remote areas, cellular networks and internet access are often unavailable — exactly when reliable alerting matters most.",
    solution:
      "WiLert connects nearby Android devices directly over Wi-Fi Direct, so alerts and messages travel device-to-device with no router, SIM or internet connection required.",
    approach:
      "Built natively in Kotlin with a Jetpack Compose UI, using Android's Wi-Fi Direct APIs for peer discovery, connection handling and message transport, with state-driven UI for connection status.",
    featured: true,
    github: "https://github.com/EngrMuhammadAdnan/wilert",
    accent: "primary",
  },
  {
    id: "multi-pdf-rag",
    name: "Multi-PDF RAG Document Intelligence System",
    tagline: "Context-aware answers across many documents",
    description:
      "An AI-powered RAG application that allows users to upload multiple PDFs and ask context-aware questions using semantic retrieval and LLMs.",
    tech: ["Python", "LangChain", "LangGraph", "LLMs", "Embeddings", "Vector Database"],
    highlights: [
      "Multiple PDF upload",
      "Document processing",
      "Embeddings",
      "Vector database",
      "Semantic search",
      "Context-aware answers",
      "LLM integration",
    ],
    problem:
      "Reading through long PDF collections to find one specific answer is slow, and plain LLM chat has no access to those private documents.",
    solution:
      "Documents are parsed, chunked and embedded into a vector database; user questions are matched semantically and the retrieved context is passed to an LLM to produce grounded answers.",
    approach:
      "Python pipeline orchestrated with LangChain and LangGraph: document loaders, text splitting, embedding generation, vector similarity retrieval and a stateful question-answering graph.",
    github: "https://github.com/EngrMuhammadAdnan",
    accent: "primary",
  },
  {
    id: "tn-solar",
    name: "TN Solar System",
    tagline: "AI-Powered Inventory Management",
    description:
      "A business management application for invoices, products, pricing, inventory tracking, and AI-powered sales recommendations.",
    tech: ["Flutter", "Dart", "AI", "Database", "Invoicing"],
    highlights: [
      "Invoice management",
      "Product management",
      "Inventory tracking",
      "Pricing",
      "AI recommendations",
      "Stock insights",
    ],
    problem:
      "Small solar businesses track products, pricing and invoices manually, which makes stock levels and sales trends hard to see.",
    solution:
      "A single Flutter application for products, pricing, invoicing and inventory, with AI-assisted sales recommendations and stock insights on top of the recorded data.",
    approach:
      "Cross-platform Flutter app with a structured local/remote data layer, reusable invoice components and an AI recommendation layer driven by sales and stock records.",
    github: "https://github.com/EngrMuhammadAdnan",
    accent: "accent",
  },
  {
    id: "qr-inventory",
    name: "QR Inventory & Bluetooth Invoice App",
    tagline: "Scan, track, print",
    description:
      "A mobile inventory management application with QR/barcode scanning, product management, local storage, and Bluetooth invoice printing.",
    tech: ["Flutter", "Dart", "QR/Barcode", "Bluetooth", "Local Storage"],
    highlights: [
      "QR scanning",
      "Barcode scanning",
      "Inventory",
      "Local storage",
      "Bluetooth printing",
    ],
    problem:
      "Counter staff need fast product lookup and a printed receipt without depending on a desktop POS or a stable internet connection.",
    solution:
      "Products are scanned via QR/barcode, stored locally on the device, and invoices are printed directly to a Bluetooth thermal printer.",
    approach:
      "Flutter app combining camera-based scanning, an offline-first local database and Bluetooth printer integration with a compact, one-handed UI.",
    github: "https://github.com/EngrMuhammadAdnan",
    accent: "accent",
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "ITSAWK IT Training & Software Company",
    role: "Software Engineer Intern",
    period: "2023 – 2024",
    points: [
      "Developed software projects using C++",
      "Applied object-oriented programming",
      "Debugged and optimized projects",
      "Worked with software development workflows",
      "Testing and troubleshooting",
    ],
  },
  {
    company: "Code Alpha",
    role: "Freelance Software Developer",
    period: "2023",
    points: [
      "Developed software and web-based solutions",
      "Developed Solar System project",
      "Built outsourcing company website",
      "Developed Social Media Marketing website",
      "Worked across different technologies",
    ],
  },
  {
    company: "Independent / Client Projects",
    role: "Software & Mobile Developer",
    period: "2022 – 2025",
    points: [
      "Built mobile and AI applications for clients",
      "Delivered Flutter and Android solutions end to end",
      "Worked directly with clients on requirements and iterations",
    ],
  },
];

export const education = [
  {
    institution: "CECOS University of IT & Emerging Science, Peshawar",
    qualification: "Bachelor of Science in Software Engineering",
    period: "2022 – 2026",
    result: "",
  },
  {
    institution: "BISE Kohat",
    qualification: "FSc Pre-Engineering",
    period: "",
    result: "91%",
  },
  {
    institution: "BISE Kohat",
    qualification: "Matriculation",
    period: "",
    result: "86%",
  },
];

export const certifications = [
  {
    title: "Generative AI: Enhance your Data Analytics Career",
    issuer: "IBM",
    wordmark: "IBM",
  },
  {
    title: "Technical Support Fundamentals",
    issuer: "Google",
    logo: "https://cdn.simpleicons.org/google/4285F4",
  },
  {
    title: "DevOps on AWS",
    issuer: "AWS",
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@13/icons/amazonwebservices.svg",
    monochrome: true,
  },
];

export const achievement = {
  title: "3rd Position — Final Year Design Project",
  detail: "CECOS University Open House 2026",
};

export const services = [
  {
    title: "AI Application Development",
    icon: "Sparkles",
    items: [
      "RAG applications",
      "LLM integration",
      "AI agents",
      "Vector databases",
      "AI-powered automation",
    ],
  },
  {
    title: "Mobile App Development",
    icon: "Smartphone",
    items: ["Flutter", "Android", "Kotlin", "Jetpack Compose"],
  },
  {
    title: "Full-Stack Development",
    icon: "Layers",
    items: ["REST APIs", "Databases", "Firebase", "Backend integration"],
  },
  {
    title: "AI Integration",
    icon: "Plug",
    items: ["LLM APIs", "Prompt engineering", "Embeddings", "Semantic search"],
  },
];

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];
