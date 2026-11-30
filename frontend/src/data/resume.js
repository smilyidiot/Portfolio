/** @format */

export const profile = {
 name: "Vinayak Rachha",
 title: "Python Developer · Backend · SQL · MongoDB · Full Stack · AWS",
 location: "Mumbai, India",
 email: "vinayakrachha@gmail.com",
 linkedin: "https://www.linkedin.com/in/r-vinayaka/",
 github: "https://github.com/smilyidiot",
 summary:
  "I'm a Python backend engineer with around 4 years of experience. At current company, I single-handedly built an AI analytics platform consisting of Python APIs over a PostgreSQL warehouse, an LLM agent on AWS Bedrock, and the full deployment on AWS. Before that, at Banyan Cloud, I built Python microservices and data pipelines for a multi-cloud security product, using PostgreSQL, MongoDB and AWS.",
};

export const skills = [
 {
  group: "Languages",
  items: ["Python", "SQL", "MongoDB", "JavaScript", "React.js"],
 },
 {
  group: "Agentic AI / LLM",
  items: ["AWS Bedrock", "Vector databases (ChromaDB)"],
 },
 {
  group: "Cloud & DevOps",
  items: ["AWS", "Docker", "Git", "CI/CD (Jenkins, GitHub Actions)"],
 },
 {
  group: "Tools & Practices",
  items: ["PyTest", "Unit testing", "SonarQube", "Agile/Scrum", "Jira"],
 },
];

export const experience = [
 {
  role: "Senior Software Development Engineer",
  company: "Gamyam InfoTech LLP",
  location: "Hyderabad, Telangana, India",
  period: "Feb 2026 – Present",
  points: [
   "Built a production conversational AI agent (natural-language-to-SQL) in Python on AWS Bedrock (Claude): an agentic tool-use loop that calls execute-SQL and semantic-search tools with multi-step reasoning, grounded in RAG over a 3M+ vector store (Chroma), streaming responses to a React dashboard over Server-Sent Events (SSE).",
   "Engineered the agent’s orchestration and context layer: a deterministic semantic router short-circuits known questions to a verified query-template cache and falls back to the LLM agent, with schema-grounded prompts, per-session history, tool-result shaping, and Bedrock prompt caching of the ~21k-token context to cut token cost and throttling.",
   "Implemented authentication and tenant isolation (Microsoft Entra ID SSO) on a multi-tenant schema with secure defaults, and deployed the containerized Flask/Gunicorn service on AWS (EC2, RDS, Docker) behind an Nginx reverse proxy for TLS and SSE passthrough.",
   "Built the data platform and production hardening behind it: a PostgreSQL warehouse (SQL and materialized views) with resilient incremental ETL (delta reconciliation, rate-limit handling, resumable backfills), plus structured logging, per-query telemetry (SQL, latency, row counts), and a pytest suite covering the agent tools and chat flows.",
  ],
 },
 {
  role: "Software Development Engineer",
  company: "Banyan Cloud",
  location: "Hyderabad, Telangana, India",
  period: "Feb 2023 – Feb 2026",
  points: [
   "Engineered REST API microservices (sync and async) for a multi-cloud CSPM/DSPM security platform across AWS, GCP, OCI and Azure, deployed on Kubernetes via Jenkins CI/CD.",
   "Built an end to end cloud log and data pipeline: collected logs via provider SDKs and CLIs using multi-threading and multi-processing, persisted them to PostgreSQL and MongoDB, computed metrics with Pandas and NumPy, orchestrated on Apache Airflow, and built multiple dashboard features in a React UI through contract-defined APIs.",
   "Drove security and quality with IaC guardrails and policy checks, NVD vulnerability detection, SonarQube gates, code reviews, and automated testing in Agile (Scrum, Jira).",
  ],
 },
];

export const education = [
 {
  degree: "B.E.",
  school: "University of Mumbai",
  period: "Aug 2016 – Nov 2020",
 },
];

// A light background note — the pre-software, mechanical-engineering chapter.
export const background =
 "Before moving into software, I started out my career in mechanical engineering, where I worked as a Service Engineer and interned with Indian Railways and Rashtriya Chemicals & Fertilizers Limited during my graduation breaks.";

export const languages = {
 note: "Read, write & speak",
 items: ["English", "Hindi", "Telugu", "Marathi"],
};

export const hobbies = [
 { label: "Bike riding", icon: "🏍️" },
 { label: "Video gaming", icon: "🎮" },
 { label: "Watching anime", icon: "📺" },
];

export const projects = [
 {
  name: "Salary Management System",
  stack: "React.js & Python",
  demo: "https://salary-management-o1y8.onrender.com/",
  points: [
   "Designed to simplify and streamline employee salary management and payroll-related operations.",
   "It provides a centralized platform to manage employee salary records, organize payroll information, and make salary administration more efficient and accessible.",
  ],
 },
 {
  name: "SIP & Investment Calculator",
  stack: "Python & React",
  demo: "https://smilyidiot.github.io/SIP_calculator/",
  points: [
   "Full-stack SIP and lump-sum investment calculator: a REST API computes compounding projections (total invested, estimated returns, future value) consumed by a React 18 (hooks) + Vite single-page app.",
   "Year-by-year breakdown and a hand-built SVG growth chart with light/dark themes, plus a client-side fallback so the UI works offline; backend math covered by pytest.",
  ],
 },
];
