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
    "Software Engineer at Oracle",
    "AWS Solutions Architect",
    "Certified Kubernetes Administrator",
    "Terraform Associate Certified",
    "Cloud & DevOps Specialist",
    "Gen AI Engineer",
    "CS50W Certified"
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

  oracle: {
    company: "Oracle",
    role: "Software Engineer",
    period: "Feb 2026 / Present",
    color: "#c74634",
    gradient: "linear-gradient(135deg,#c74634,#ff6b4a,#c74634)",
    tagline: "Where I innovate.",
    desc: "Enterprise AI for global banking. Log analytics, AIOps, computer vision and incident intelligence across 10+ production environments.",
    points: [
      "Architected AI-powered log analytics and incident intelligence platform across 10+ production banking environments, achieving 1-3 minute detection SLA on air-gapped infrastructure with locally hosted LLMs. Improved incident response by 75%.",
      "Designed an air-gapped AIOps platform integrating LLM-assisted query optimization, RAG-based knowledge management and automated root-cause analysis, achieving 49-68% query cost reduction on benchmark workloads.",
      "Designed event-driven queue-based backend processing ~6M transactions per cycle and built a CNN-based OCR pipeline achieving 95%+ document extraction accuracy.",
      "Engineered automated database health intelligence across 100+ RAC instances and 80+ databases, with AWR-driven performance analytics tracking 6 KPIs across 16 time intervals.",
      "Built OCI-based incident intelligence platform ingesting 5,000+ incidents across 13 APIs, training ML models to predict customer impact across 200+ strategic enterprise accounts with 15-minute engagement SLA."
    ]
  },

  accenture: {
    company: "Accenture",
    role: "Associate Software Engineer",
    period: "Feb 2024 / Feb 2026",
    color: "#a100ff",
    gradient: "linear-gradient(135deg,#a100ff,#c850ff,#a100ff)",
    tagline: "Where I built.",
    desc: "ERP platforms, Gen AI apps, and cloud infrastructure serving thousands. Every deploy mattered.",
    points: [
      "Supported 2,500+ users with 300+ concurrent sessions by optimizing backend ERP services using Python and AWS RDS, maintaining >99.5% uptime. Built event-driven data pipelines using SQS, Lambda, and ETL workflows for zero-downtime migration. Automated CI/CD and infrastructure with Terraform and Kubernetes.",
      "Developed an enterprise RAG-based knowledge retrieval system using LangChain and LLM APIs for 2,500+ engineers. Diagnosed and resolved critical production incidents across distributed microservices, earning the ACE Award for improving system stability."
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
