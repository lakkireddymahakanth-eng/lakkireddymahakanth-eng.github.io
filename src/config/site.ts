export const site = {
  name: "Mahakanth Sai Reddy Lakkireddy",
  brand: "Lakkireddy",
  title: "Data Science Master’s Student · AI & Data Engineering",
  description:
    "Data Science master’s student building practical AI, retrieval, and data systems.",
  url: "https://lakkireddymahakanth-eng.github.io",
  github: "https://github.com/lakkireddymahakanth-eng",
  email: "lakkireddymahakanth@gmail.com",
  linkedin: "https://www.linkedin.com/in/mahakanth-sai-reddy-lakkireddy-90875b227/",
  location: "Berlin, Germany",
  cv: "",
  portrait: "/images/profile-placeholder.svg",
  hero: {
    eyebrow: "AI ENGINEERING · DATA ENGINEERING",
    firstLine: "I build the data",
    accent: "behind",
    lastLine: "intelligent systems.",
    description:
      "I’m a Data Science master’s student building practical AI, retrieval, and data systems, with a focus on making their behavior useful and understandable.",
    focusLabel: "WHAT I’M EXPLORING",
    statusLabel: "BUILDING",
  },
  focusAreas: [
    {
      title: "Agentic systems",
      description: "Tool use, evaluation, and guardrails for real workflows.",
    },
    {
      title: "Reliable data products",
      description: "Data pipelines and models that make AI systems useful.",
    },
  ],
  proofPoints: [
    { title: "Multi-agent systems", description: "Supplier risk analysis and orchestration", project: "railwise" },
    { title: "Sandboxed AI", description: "Code generation with hidden-test feedback", project: "autodev" },
    { title: "Responsible data", description: "Safety, fairness, and geospatial analysis", project: "online-safety" },
  ],
  skills: [
    { name: "AI agents & tool use", evidence: "Railwise", project: "railwise" },
    { name: "RL environments", evidence: "autodev", project: "autodev" },
    { name: "RAG systems", evidence: "Patient RAG", project: "patient-rag" },
    { name: "Responsible AI", evidence: "Fairness study", project: "fairness" },
    { name: "Data analysis", evidence: "Online safety", project: "online-safety" },
  ],
  about: {
    eyebrow: "A LITTLE ABOUT ME",
    headline: "Building practical AI from data to decision.",
    metaDescription: "Berlin-based Data Science master’s student building local AI assistants, retrieval systems, and data products.",
    introduction:
      "I’m based in Berlin, where I’m studying Data Science at IU International University of Applied Sciences. My work combines that academic foundation with hands-on projects in AI, machine learning, retrieval, and data engineering.",
    biography: [
      "My current studies run from 2025 to 2027 and include Machine Learning, Deep Learning, Data Engineering, Cloud Platforms, Statistical Modeling, and NLP. I also have professional experience listed with Trench Group in Berlin.",
      "In MediRAG, I’ve explored a local patient-assistance system that brings together medical-document OCR, retrieval grounded in patient context, and a locally hosted language model. The project has grown to include voice interaction, appointment scheduling, reminders, and an experimental emergency workflow.",
      "I’m interested in making AI systems useful and understandable: connecting reliable data to model behavior, measuring outcomes, and being clear about limitations. My additional work spans agentic AI, data analytics, data labeling, and quantitative research simulations.",
    ],
    portraitAlt: "Abstract illustration in place of a personal portrait.",
    pillars: [
      {
        number: "01",
        title: "Build with evidence",
        description:
          "I aim to pair working software with tests and measured results, and to label open questions honestly.",
        detail: "Evaluation before big claims",
      },
      {
        number: "02",
        title: "Connect the whole system",
        description:
          "I look at how data enters a product, how a model or agent uses it, and how the result reaches a person.",
        detail: "Data · models · product",
      },
      {
        number: "03",
        title: "Design for failure",
        description:
          "Guardrails, clear limitations, and a useful fallback matter as much as the happy path.",
        detail: "Safety and reliability",
      },
    ],
    interests: ["AI agents", "Retrieval systems", "Applied machine learning", "Data engineering", "Responsible AI"],
    location: "Berlin, Germany",
    experience: [
      {
        organization: "Trench Group",
        location: "Berlin, Germany",
        description: "Professional experience listed on LinkedIn.",
      },
    ],
    education: [
      {
        institution: "IU International University of Applied Sciences",
        program: "Master’s studies in Data Science",
        dates: "2025–2027 · In progress",
        coursework: ["Machine Learning", "Deep Learning", "Data Engineering", "Cloud Platforms", "Statistical Modeling", "NLP"],
      },
    ],
    certifications: [
      { name: "Agentic AI Certified Foundations Associate", issuer: "Oracle", date: "September 2026" },
      { name: "BCG — GenAI Job Simulation", issuer: "Forage", date: "February 2026" },
      { name: "Tata — GenAI Powered Data Analytics Job Simulation", issuer: "Forage", date: "February 2026" },
      { name: "BCG — Data Science Job Simulation", issuer: "Forage", date: "January 2026" },
      { name: "Deloitte Australia — Data Analytics Job Simulation", issuer: "Forage", date: "January 2026" },
      { name: "Forage Academy — Data Labeling Job Simulation", issuer: "Forage", date: "January 2026" },
      { name: "J.P. Morgan — Quantitative Research Job Simulation", issuer: "Forage", date: "January 2026" },
    ],
  },
  contact: {
    eyebrow: "LET’S CONNECT",
    headline: "Have an interesting problem?",
    description: "I’m always glad to talk about AI, data, and useful software.",
    emailSubject: "Hello from your portfolio",
  },
};

export const tracks = [
  { id: "ai", label: "AI engineering" },
  { id: "data", label: "Data engineering" },
  { id: "ml", label: "Machine learning" },
  { id: "fullstack", label: "Full stack" },
  { id: "responsible-ai", label: "Responsible AI" },
] as const;

export function isConfigured(value: string): boolean {
  return value.trim().length > 0 && !value.trim().startsWith("TODO:");
}

export function emailHref(email: string): string {
  return `mailto:${email.trim()}?subject=${encodeURIComponent(site.contact.emailSubject)}`;
}
