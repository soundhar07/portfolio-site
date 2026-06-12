export const personal = {
  name: "Soundhar Krishnamoorthy",
  firstName: "Soundhar",
  lastName: "Krishnamoorthy",
  email: "soundharkrishnamoorthy@gmail.com",
  github: "https://github.com/soundhar07",
  linkedin: "https://www.linkedin.com/in/soundhar-krishnamoorthy-090674198",
  resumePdf: "/resume.pdf",
  headline: "Building production AI systems — agentic workflows, RAG pipelines, and MCP servers",
  workRights: " Available immediately",
  taglines: [
    "Multi-agent orchestration with LangGraph",
    "Production RAG with real-time citations",
    "FastMCP server design and tool routing",
    "2.5 yrs enterprise SWE → Agentic AI specialist",
  ],
};

export const about = {
  summary: [
    "Dynamic AI Engineer combining full-stack development industry experience with a strong academic foundation in software engineering and Artificial Intelligence. Equipped with an AWS AI Practitioner certification, I bring hands-on expertise building agentic workflows, RAG pipelines, and MCP servers.",
    "An adaptable, fast-learning and collaborative professional driven to apply sound software design and cloud-native infrastructure to solve real-world business challenges and deliver scalable, high-impact AI solutions.",
  ],
  recommendations: [
    {
      quote:
        "Quick learner who adapts fast to new technologies… initiative-taking mindset… people can rely on when challenges arise.",
      author: "Pallavi Hoge",
      title: "Data Scientist @ Fractal | Ex-Senior SWE @ LTIMindtree",
    },
    {
      quote:
        "Contributed extensively in scalable REST APIs, Vue.js frontend, database design… ownership, technical clarity, ability to collaboratively solve challenges under pressure.",
      author: "Sandeep VY",
      title: "SDE2 @ M2P Fintech | Ex-Senior SWE @ LTIMindtree",
    },
  ],
};

export const projects = [
  {
    id: "shopzy",
    title: "Shopzy",
    subtitle: "Australian Supermarket Shopping Agent",
    category: "Agentic AI · Python",
    gradient: "shopzy",
    problem:
      "Finding the best supermarket deals across 5 Australian retailers via natural language queries.",
    bullets: [
      "Built a conversational AI shopping agent using LangGraph that helps users find the best deals across Coles, Woolworths, Aldi, Priceline, and Chemist Warehouse through natural language queries.",
      "Implemented a three-tier long-term memory system (user profile, shopping list, instructions) using LangGraph InMemoryStore and Trustcall, persisting preferences across sessions.",
      "Built a custom MCP server using FastMCP exposing live supermarket price search, with a two-mode strategy (broad/brand-specific) and automatic fallback — agent autonomously routes tool calls through 5 specialised nodes.",
    ],
    metrics: ["User profiling", "Persistent memory", "LangSmith traced"],
    stack: ["LangGraph", "LangChain", "MCP", "Google Gemini", "FastMCP", "Pydantic", "LangSmith"],
    github: "https://github.com/soundhar07/shopzy-ai-agent",
  },
  {
    id: "seek",
    title: "Generative AI for Job Ad Enrichment",
    subtitle: "SEEK Australia × UNSW",
    category: "NLP · LLM Research",
    gradient: "seek",
    problem:
      "Extracting structured fields from unstructured SEEK job advertisements at production scale.",
    bullets: [
      "Built an information extraction pipeline processing unstructured SEEK job ads into structured JSON across six fields: salary, work arrangement, seniority, contact details, key skills, and work type.",
      "Engineered a Claude Haiku + LangChain system achieving 84% salary accuracy and 18 ads/sec at $0.003 per 1K tokens — the highest accuracy-to-cost ratio across all evaluated models.",
      "Fine-tuned Meta LLaMA-3-8B-Instruct using QLoRA (rank 64, fp16, 3 epochs) on 5,913 Claude-annotated job ads with grammar-constrained decoding via llama.cpp to enforce strict JSON schema adherence.",
    ],
    metrics: ["84% accuracy", "18 ads/sec", "$0.003/1K tokens", "5,913 training ads"],
    stack: ["LangChain", "Claude Haiku", "LLaMA-3-8B", "QLoRA", "DistilBERT", "HuggingFace", "Pydantic"],
    github: "https://github.com/soundhar07/seek-job-ad-group-project",
  },
  {
    id: "aws-advisor",
    title: "AWS Advisor",
    subtitle: "Serverless RAG Chatbot",
    category: "Serverless · RAG",
    gradient: "aws",
    problem:
      "Giving users cited answers from their own uploaded documents via a fully serverless AWS backend.",
    bullets: [
      "Built a serverless RAG chatbot that ingests user-uploaded documents, generates vector embeddings via Titan Embed v2, and delivers cited answers using Claude 3 Sonnet with top-10 vector search.",
      "Architected an event-driven ingestion pipeline (EventBridge → SQS → Lambda) with automatic retry, dead-letter queue, and DynamoDB status tracking through each processing stage.",
      "Implemented dual-response logic: primary retrieval via Bedrock RetrieveAndGenerate with automatic fallback to direct model invocation, plus citation resolution mapping vector URIs to readable filenames.",
    ],
    metrics: ["Top-10 vector search", "Event-driven + DLQ", "Cited answers"],
    stack: [
      "Amazon Bedrock",
      "Claude 3 Sonnet",
      "Titan Embed v2",
      "S3 Vectors",
      "Lambda",
      "DynamoDB",
      "EventBridge",
      "SQS",
      "CloudFront",
    ],
    github: null,
  },
];

export const experience = [
  {
    company: "LTIMindtree (formerly L&T Infotech)",
    location: "Chennai, India · Hybrid",
    period: "July 2021 – Dec 2023",
    roles: [
      { title: "Senior Software Engineer", period: "Oct 2021 – Dec 2023" },
      { title: "Graduate Engineer Trainee", period: "July 2021 – Oct 2021" },
    ],
    bullets: [
      { text: "Engineered a full-stack AIOps assessment platform using Java, Spring Boot, and Vue.js (Quasar), reducing consulting turnaround time by", metric: "70%", rest: " while managing end-to-end Agile feature delivery via Azure DevOps." },
      { text: "Architected scalable RESTful APIs and normalised database schemas following SOLID principles, implementing strategic SQL indexing to achieve", metric: "sub-200ms", rest: " response latency under high-concurrency workloads." },
      { text: "Developed interactive data storytelling dashboards using Apache ECharts, translating complex assessment metrics into responsive visual heatmaps to accelerate executive decision-making.", metric: null, rest: "" },
      { text: "Hardened system security by implementing granular Role-Based Access Control (RBAC), integrating Keycloak with Azure AD for organisational SSO and stateless JWT authentication via Spring Security.", metric: null, rest: "" },
      { text: "Accelerated the testing lifecycle by", metric: "80%", rest: " by writing Python scripts for automated mock data generation, and built robust unit test suites using JUnit and Mockito to reduce production defects by 30%." },
      { text: "Streamlined production deployment onto on-premises Linux servers by containerising application components with Docker and configuring Nginx reverse proxies.", metric: null, rest: "" },
    ],
    stack: ["Java", "Spring Boot", "Vue.js (Quasar)", "PostgreSQL", "Docker", "Nginx", "Keycloak", "Azure DevOps"],
  },
];

export const skillTiers = [
  {
    tier: "Expert",
    subtitle: "Production & multi-year experience",
    items: ["Python", "Java", "Spring Boot", "FastAPI", "PostgreSQL", "Docker", "Git","React", "Vue.js"],
  },
  {
    tier: "Proficient",
    subtitle: "Applied across multiple projects",
    items: ["AWS Bedrock", "Lambda", "DynamoDB", "S3", "EventBridge", "Pydantic", "LangGraph", "LangChain", "MCP", "RAG pipelines", "Prompt Engineering", "Vector Databases",  "CI/CD", "Azure DevOps"],
  },
  {
    tier: "Familiar",
    subtitle: "Research & academic exposure",
    items: ["PyTorch", "Scikit-learn", "HuggingFace", "QLoRA", "Strands", "AWS Agentcore", "TypeScript", "Pandas", "NumPy", "Matplotlib", "Jupyter Notebooks", "PowerBI"],
  },
];

export const education = [
  {
    degree: "Master of Information Technology — AI Specialisation",
    institution: "The University of New South Wales, Sydney",
    period: "Feb 2024 – Jan 2026",
    grade: "WAM: Distinction (76)",
    coursework: [
      "NLP",
      "Deep Learning & Neural Networks",
      "Computer Vision",
      "Big Data Management",
      "Extended AI",
      "Extended Cybersecurity",
      "DSA",
      "Algorithm Design",
      "Computer Networks",
      "Database Systems",
      "Data Services Engineering",
    ],
  },
  {
    degree: "Bachelor of Engineering — Computer Science",
    institution: "Anna University, Madras Institute of Technology Campus, Chennai",
    period: "Aug 2017 – Apr 2021",
    grade: null,
    coursework: [],
  },
];

export const achievements = [
  {
    title: "Hackathon Finalist",
    icon: "Trophy",
    accent: "violet",
    description: "Led Team \"Bytebenders\" as Captain to a Top 10 finish out of 300+ teams at the Global Solvathon Hackathon 2023, LTIMindtree.",
  },
  {
    title: "Batch Topper",
    icon: "Star",
    accent: "amber",
    description: "Ranked 1st across a cohort of 140+ peers in the LTI Graduate freshers training programme 2021. Recognised in the \"Enabling the Champions\" programme.",
  },
  {
    title: "AWS Certified AI Practitioner",
    icon: "Cloud",
    accent: "sky",
    description: "Amazon Web Services certification validating expertise in AI/ML services, responsible AI, and cloud-native AI application development.",
  },
];
