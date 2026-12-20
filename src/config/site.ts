export const site = {
  name: "Mahakanth Sai Reddy Lakkireddy",
  brand: "Lakkireddy",
  title: "AI Engineer & Data Engineer · Berlin",
  description:
    "AI Intern at Trench Group with ~2 years of industry data engineering (PySpark, Azure Databricks, Snowflake, Airflow). I build data pipelines and the AI systems that run on them.",
  url: "https://lakkireddymahakanth-eng.github.io",
  github: "https://github.com/lakkireddymahakanth-eng",
  email: "lakkireddymahakanth@gmail.com",
  linkedin: "https://www.linkedin.com/in/mahakanth-sai-reddy-lakkireddy-90875b227/",
  location: "Berlin, Germany",
  cv: "",
  portrait: "/images/profile-placeholder.svg",
  hero: {
    eyebrow: "AI ENGINEER · DATA ENGINEER · BERLIN",
    firstLine: "I build the data",
    accent: "behind",
    lastLine: "intelligent systems.",
    description:
      "AI Intern at Trench Group in Berlin, with nearly two years of industry data engineering behind me: PySpark on Azure Databricks, Snowflake + dbt and Airflow. I build reliable pipelines and the AI on top of them (agents, RAG, text-to-SQL), with tests and evaluations instead of claims.",
    focusLabel: "RIGHT NOW",
    statusLabel: "OPEN TO ROLES",
  },
  focusAreas: [
    {
      title: "AI Intern · Trench Group",
      description: "Multi-agent system automating RFQ to quotation across Salesforce, SAP ERP and Databricks.",
    },
    {
      title: "MSc Data Science · IU Berlin",
      description: "Machine learning, deep learning, NLP, data engineering, cloud.",
    },
    {
      title: "Claude FDE learning path · Anthropic",
      href: "/certifications/",
      description: "Completed all of the courses in Anthropic's Claude Forward Deployed Engineer path.",
    },
  ],
  // /certifications page. Source: LinkedIn "Licenses & certifications" (Dec 2026).
  // Leave issued/credentialId as "" when unknown; empty values are not rendered.
  anthropicAcademy: {
    eyebrow: "ANTHROPIC · CLAUDE FDE LEARNING PATH",
    headline: "Completed all of Anthropic's Claude FDE courses.",
    description:
      "A Forward Deployed Engineer sits with a customer and turns Claude into a working system on their data and tools. I completed all of the courses in Anthropic's Claude FDE learning path: agentic coding with Claude Code, connecting Claude to real systems with the Model Context Protocol, and the AI Fluency foundations for deploying it responsibly.",
    note: "Anthropic issues the FDE certification itself only to employees of its partner companies. I took the full course path independently, and each course completion can be verified on LinkedIn.",
    pathUrl: "https://anthropic-partners.skilljar.com/path/claude-fde",
    verifyUrl: "https://www.linkedin.com/in/mahakanth-sai-reddy-lakkireddy-90875b227/details/certifications/",
    groups: [
      {
        area: "Build",
        role: "Ship agentic workflows",
        courses: [
          {
            name: "Claude Code in action",
            issuer: "Anthropic",
            issued: "",
            credentialId: "7e19a401b628c5059812586f7e241532",
            covers: "Using Claude Code as an agentic coding tool inside a real development workflow: context, tools, and reviewing what the agent changes.",
          },
        ],
      },
      {
        area: "Integrate",
        role: "Connect Claude to customer systems",
        courses: [
          {
            name: "Introduction to Model Context Protocol",
            issuer: "Anthropic",
            issued: "Dec 2026",
            credentialId: "7c1d2d6ac325db618a3dc0bf31c0858b",
            covers: "Building MCP servers and clients that expose tools, resources and prompts to Claude.",
          },
          {
            name: "Model Context Protocol: Advanced topics",
            issuer: "Anthropic",
            issued: "Dec 2026",
            credentialId: "7609f5033dc3547ae0b581149d264a28",
            covers: "Production MCP patterns beyond the basics, for integrations that hold up outside a demo.",
          },
        ],
      },
      {
        area: "Advise",
        role: "Deploy AI responsibly",
        courses: [
          {
            name: "AI Fluency: Framework and foundations",
            issuer: "Anthropic",
            issued: "Dec 2026",
            credentialId: "ad3181bded3eded6764810856e82ad28",
            covers: "A framework for working with AI effectively, efficiently, ethically and safely, and for teaching others to do the same.",
          },
          {
            name: "AI capabilities and limitations",
            issuer: "Anthropic",
            issued: "Dec 2026",
            credentialId: "6bcfe9a6f693aeb53d1c6acf1e6e303f",
            covers: "What current models do reliably and where they fail, so a deployment is scoped honestly from day one.",
          },
          {
            name: "Claude 101",
            issuer: "Anthropic via LinkedIn Learning",
            issued: "Oct 2026",
            credentialId: "",
            covers: "Core Claude usage: prompting, projects and everyday workflows.",
          },
        ],
      },
    ],
  },
  proofPoints: [
    { title: "~2 yrs data engineering", description: "PySpark, Databricks, Snowflake, dbt, Airflow", href: "/experience/" },
    { title: "Text-to-SQL agent", description: "Guarded, read-only SQL over a star schema", href: "/projects/ask-the-data-agent/" },
    { title: "Lakehouse pipeline", description: "Dagster + dbt + DuckDB, bronze → gold", href: "/projects/dsa-lakehouse-pipeline/" },
  ],
  skills: [
    { name: "Batch data pipelines (Dagster, dbt, DuckDB)", evidence: "DSA lakehouse", project: "dsa-lakehouse-pipeline" },
    { name: "Streaming (Redpanda, ClickHouse, Grafana)", evidence: "Wiki edits stream", project: "wiki-edits-streaming" },
    { name: "LLM agents & text-to-SQL", evidence: "Ask the Data", project: "ask-the-data-agent" },
    { name: "LLM fine-tuning (QLoRA)", evidence: "Text-to-SQL QLoRA", project: "text2sql-qlora" },
    { name: "RAG systems", evidence: "MediRAG", project: "patient-rag" },
    { name: "RL environments & sandboxing", evidence: "autodev", project: "autodev" },
    { name: "Multi-agent systems", evidence: "Railwise", project: "railwise" },
    { name: "ML with imbalanced data", evidence: "Fraud detector", project: "fraud-detector" },
    { name: "Responsible AI", evidence: "Fairness study", project: "fairness" },
  ],
  about: {
    eyebrow: "ABOUT ME",
    headline: "Data engineer by trade, AI engineer by focus.",
    metaDescription:
      "AI Intern at Trench Group, former Data Associate (PySpark, Azure Databricks, Snowflake, Airflow), MSc Data Science student in Berlin.",
    introduction:
      "I’m an AI Intern at Trench Group in Berlin. Before moving to Germany I spent nearly two years as a Data Associate at Infoville Solutions in India, building and running PySpark ETL pipelines on Azure Databricks, Snowflake models with dbt, and Airflow / Azure Data Factory orchestration.",
    biography: [
      "That production data work is the foundation for what I build now: AI systems that are only as good as the data under them. Alongside my internship I’m completing an MSc in Data Science at IU International University of Applied Sciences in Berlin, after a B.Tech from REVA University in Bengaluru.",
      "My recent projects connect the two sides end to end: a lakehouse pipeline over EU Digital Services Act data, a guarded text-to-SQL agent on top of it, a QLoRA fine-tune for the same SQL task, a real-time streaming pipeline, a RAG patient assistant, and an RL environment for coding agents.",
      "I care about making AI systems measurable and safe: data tests before dashboards, evaluations before claims, guardrails and clear limitations before demos.",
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
    interests: ["Data engineering", "AI agents", "Retrieval systems", "Applied machine learning", "Responsible AI"],
    location: "Berlin, Germany",
    // Shown first on /about and /experience. Most recent first.
    experience: [
      {
        role: "AI Intern",
        organization: "Trench Group",
        location: "Berlin, Germany",
        dates: "May 2026 – present",
        current: true,
        summary: "Data engineering on Databricks and an agentic AI system that automates the sales process from RFQ to quotation.",
        highlights: [
          "Built a multi-agent system that automates the work from an incoming request for quotation (RFQ) to the quotation being sent, integrated with Salesforce, SAP ERP and Databricks.",
          "Built the web services that connect SAP to the multi-agent system.",
          "Built enterprise RAG (retrieval-augmented generation) systems: one for financial use and one for the company's own internal knowledge.",
          "Built and maintained the ingestion flow from SAP to Databricks through Theobald.",
          "Restructured the Databricks workspace and updated the product mapping in Databricks.",
        ],
        stack: ["Databricks", "SAP ERP", "Theobald", "Salesforce", "Multi-agent systems", "Enterprise RAG", "Web services"],
      },
      {
        role: "Artificial Intelligence Engineer (part-time)",
        organization: "Impact Circles",
        location: "Berlin, Germany · Remote",
        dates: "Mar 2026 – May 2026",
        current: false,
        summary: "AI agents, MCP integrations and workflow automation on Azure Databricks.",
        highlights: [
          "Built and deployed AI agents for internal team use, enabling automated task handling and improved operational efficiency.",
          "Designed and implemented end-to-end workflow automation using Azure Databricks and Azure services.",
          "Developed MCP (Model Context Protocol) integrations to enhance AI agent capabilities and system interoperability.",
          "Collaborated with the engineering team to optimise data pipelines and AI workflows on Azure infrastructure.",
        ],
        stack: ["AI agents", "MCP", "Azure Databricks", "Azure", "RAG", "Multimodal AI"],
      },
      {
        role: "Data Associate",
        organization: "Infoville Solutions India Pvt Ltd",
        location: "India",
        dates: "Jun 2022 – Apr 2024",
        current: false,
        summary: "Data engineering for enterprise clients: integration, transformation and reporting on Azure and Snowflake.",
        highlights: [
          "Designed and maintained PySpark ETL pipelines on Azure Databricks, improving data-processing efficiency by 30%.",
          "Orchestrated and automated workflows with Apache Airflow and Azure Data Factory.",
          "Implemented near-real-time ingestion with Azure Event Grid and Snowpipe to reduce reporting latency.",
          "Built and optimised SQL transformations with dbt on Snowflake.",
          "Provisioned infrastructure with Terraform and ARM templates; contributed to Jenkins/GitHub CI/CD that cut deployment time by 20%.",
          "Integrated Parquet, JSON, Avro and CSV sources and supported data governance across multi-environment pipelines.",
        ],
        stack: ["PySpark", "Azure Databricks", "Azure Data Factory", "Airflow", "Snowflake", "dbt", "Terraform", "Jenkins"],
      },
    ],
    education: [
      {
        institution: "IU International University of Applied Sciences",
        program: "MSc Data Science",
        location: "Berlin, Germany",
        dates: "Apr 2025 – Mar 2027 (expected)",
        detail: "",
        coursework: ["Machine Learning", "Deep Learning", "Data Engineering", "Cloud Platforms", "Statistical Modeling", "NLP"],
      },
      {
        institution: "REVA University",
        program: "B.Tech Mechanical Engineering",
        location: "Bengaluru, India",
        dates: "Graduated May 2022",
        detail: "CGPA 8.1 / 10",
        coursework: [] as string[],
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
