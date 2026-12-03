// ============================================================
//  data.js  -  Single source of truth for all site content
//  Edit THIS file to update text, add blogs, change skills, etc.
// ============================================================

export const BASE = import.meta.env.BASE_URL;

export const D = {
  email: "gnanaganeshgm@gmail.com",
  phone: "+91-8190976506",
  location: "Bengaluru, Karnataka",
  li: "https://www.linkedin.com/in/gnana-ganesh-m/",
  gh: "https://github.com/gnaanmohan2118",
  tw: "https://twitter.com/53agati",
  map: "https://maps.app.goo.gl/DqCpEaK8F9yYFexo7",
  form: "https://formspree.io/f/xjkovypw",

  roles: [
    "I started as a Backend Engineer at Accenture",
    "Now I'm a Software Engineer at Oracle",
    "I build AI systems that work offline",
    "On infrastructure that can't afford to fail",
    "For banks that serve millions",
    "I am Gnana Ganesh"
  ],

  skills: [
    ["Python (OOP, Scripting)", 90],
    ["Django / FastAPI", 85],
    ["AWS (EC2, EKS, Lambda, S3)", 95],
    ["Docker / Kubernetes", 88],
    ["Terraform / Ansible", 95],
    ["CI/CD (GitHub Actions)", 90],
    ["LangChain / RAG / LLMs", 85],
    ["Nginx / Redis", 80],
    ["Prometheus / Grafana / Splunk", 80],
    ["SQL / NoSQL", 88],
    ["Shell / Linux", 90],
    ["Microservices / Event-driven", 85]
  ],

  resume: "https://github.com/gnaanmohan2118/Portfolio/blob/main/Gnana_Ganesh_Resume.pdf",

  oracle: {
    company: "Oracle",
    role: "Software Engineer",
    period: "Feb 2026 / Present",
    color: "#c74634",
    gradient: "linear-gradient(135deg,#c74634,#ff6b4a,#c74634)",
    tagline: "Where AI meets air gaps.",
    desc: "Enterprise banking. Air-gapped networks. No cloud APIs, no internet, no shortcuts. Every model runs locally, every pipeline survives on its own. This is where I build AI systems that actually work.",
    points: [
      "The detection engine. Built an incident intelligence platform across 10+ banking environments. A hybrid classification pipeline with a 24-rule correlation engine that catches anomalies in 1-3 minutes on CPU-only, air-gapped infrastructure with locally hosted LLMs. Cut incident response time by 75%.",
      "The query whisperer. Designed an AIOps platform that watches database performance and optimizes queries using LLM-assisted analysis. Deterministic SQL optimization paired with iterative LLM refinement. 49-68% query cost reduction on benchmarks.",
      "The document brain. Built an event-driven backend handling ~6M transactions per cycle, paired with a CNN-based OCR pipeline that reads unstructured banking documents at 95%+ accuracy.",
      "The health pulse. Automated health monitoring across 100+ RAC instances and 80+ databases. Daily digests, AWR-driven analytics tracking 6 KPIs across 16 time intervals, flagging anything that drifts more than 10% from baseline.",
      "The crystal ball. Ingested 5,000+ incidents across 13 APIs, trained ML models to predict customer impact across 200+ enterprise accounts. A risk-scoring dashboard supporting a 15-minute engagement SLA."
    ]
  },

  accenture: {
    company: "Accenture",
    role: "Associate Software Engineer",
    period: "Feb 2024 / Feb 2026",
    color: "#a100ff",
    gradient: "linear-gradient(135deg,#a100ff,#c850ff,#a100ff)",
    tagline: "Where I built.",
    desc: "My first production systems. ERP platforms serving thousands, GenAI apps before everyone was building them, and cloud migrations where zero-downtime was the only option.",
    points: [
      "The backbone. Owned backend ERP services for 2,500+ users and 300+ concurrent sessions. Built event-driven pipelines with SQS, Lambda, and ETL workflows to migrate legacy systems without a single second of downtime. Automated the entire CI/CD and infrastructure layer with Terraform and Kubernetes.",
      "The knowledge engine. Built an enterprise RAG system with LangChain for 2,500+ engineers before RAG was a buzzword. Diagnosed critical production incidents across distributed microservices. Earned the ACE Award for keeping systems stable when things broke."
    ]
  },

  // -------------------------------------------------------
  //  PASSIONS  -  Edit or add items here for Life of GMG
  // -------------------------------------------------------
  passions: [
    { emoji: "", title: "Bike Rides & Road Trips", desc: "Mountain passes to coastal roads. Therapy, freedom, and adventure.", tags: ["All-India Tour", "Solo Rides"], color: "#ff6b35" },
    { emoji: "", title: "Photography", desc: "Landscapes, street scenes, and the quiet beauty in everyday moments.", tags: ["Landscapes", "Street", "Travel"], color: "#0071e3" },
    { emoji: "", title: "Travel & Exploration", desc: "New places, new cultures, new perspectives.", tags: ["India Explorer", "Adventure"], color: "#30d158" }
  ],

  // -------------------------------------------------------
  //  BLOGS  -  Add new posts here for My Thoughts page
  //  Just add a new object to this array:
  //  { tag: "Category", title: "Title", excerpt: "Short desc.", color: "#hex" }
  // -------------------------------------------------------
  blogs: [
    { tag: "Society", title: "On Being Open-Minded in a Closed World", excerpt: "Why questioning norms is not rebellion. It is responsibility.", color: "#5856d6" },
    { tag: "Tech & Life", title: "What DevOps Taught Me About Life", excerpt: "Iteration, resilience, and continuous improvement are life skills.", color: "#0071e3" },
    { tag: "Travel", title: "1,000 Kilometres on Two Wheels", excerpt: "Breakdowns, sunsets, and everything in between.", color: "#30d158" }
  ]
};

// -------------------------------------------------------
//  SKILL CATEGORIES  -  For the sticky scroll skills section
// -------------------------------------------------------
export const CATS = [
  { name: "Core Languages & Databases", pct: 80, color: "#0071e3", techs: ["Python (OOP, scripting)", "SQL, NoSQL", "Shell scripting"] },
  { name: "Backend & Systems", pct: 85, color: "#5856d6", techs: ["FastAPI", "Django", "REST APIs", "WebSockets", "Microservices", "Redis", "Event-driven systems"] },
  { name: "Generative AI & ML", pct: 85, color: "#30d158", techs: ["LangChain", "LangGraph", "RAG / LLMs (Llama, Ollama)", "Vector search", "Prompt engineering", "PyTorch", "Hugging Face"] },
  { name: "Cloud & Infrastructure", pct: 95, color: "#ff9500", techs: ["AWS (EC2, EKS, Lambda, S3, RDS)", "Azure", "OCI", "Terraform", "Kubernetes", "Docker"] },
  { name: "DevOps & CI/CD", pct: 90, color: "#ff453a", techs: ["GitHub Actions", "CI/CD pipelines", "SonarQube", "Containerization", "Infrastructure as Code"] },
  { name: "Observability & Systems", pct: 85, color: "#5ac8fa", techs: ["Prometheus", "Grafana", "Splunk", "Nginx", "Redis", "Linux"] }
];
