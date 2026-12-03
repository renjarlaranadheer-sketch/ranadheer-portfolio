// All portfolio content lives here so it can be updated without touching layout.
export const profile = {
  name: "Ranadheer Renjarla",
  role: "Data Analyst | Business Intelligence",
  email: "renjarlaranadheer@gmail.com",
  phone: "+91 9346148709",
  linkedin: "https://www.linkedin.com/in/renjarlaranadheer/",
  location: "Open to roles in India & Dubai / UAE",
};

export const skillGroups = [
  { title: "Programming & Analysis", items: ["Python", "SQL", "Pandas", "NumPy"] },
  { title: "BI & Visualization", items: ["Power BI", "Tableau", "Matplotlib", "Seaborn"] },
  { title: "Spreadsheets & Databases", items: ["Microsoft Excel", "MySQL", "PostgreSQL"] },
  { title: "Tools & Platforms", items: ["Jupyter Notebooks", "Kaggle Notebooks", "GitHub"] },
  {
    title: "Analytics Methods",
    items: ["Data cleaning", "Data preparation", "Exploratory data analysis", "Customer segmentation", "Churn analysis", "KPI reporting", "Dashboard development"],
  },
];

export const experience = {
  company: "Saiket Systems",
  title: "Internship — Customer Segmentation Visualization & Churn Analysis",
  period: "Aug 2025 – Sep 2025",
  tools: ["Python", "Pandas"],
  points: [
    "Loaded, cleaned and prepared a telecom customer dataset; handled missing values and standardized feature formats.",
    "Performed exploratory data analysis to identify churn drivers such as tenure, contract type and monthly charges.",
    "Visualized customer segments with pie charts and clustered bar charts to highlight high-risk churn groups.",
    "Developed retention insights intended to support targeted customer engagement (projected 12–18% churn reduction, an estimate — not a measured result).",
  ],
};

export type Project = {
  id: string;
  title: string;
  tag: string;
  tools: string[];
  summary: string;
  steps: { label: string; text: string }[];
};

export const projects: Project[] = [
  {
    id: "ecommerce",
    title: "E-Commerce Sales Analytics",
    tag: "SQL · Python · Power BI",
    tools: ["SQL", "Python", "Power BI"],
    summary: "Analysed 10,000+ e-commerce transactions to uncover revenue trends, purchasing patterns, top products and peak sales periods.",
    steps: [
      { label: "Business question", text: "Which products, regions and time periods drive revenue, and how do customers buy?" },
      { label: "Dataset & scope", text: "10,000+ e-commerce transactions." },
      { label: "Analysis", text: "Used SQL and Python to identify revenue trends and customer purchasing patterns." },
      { label: "Dashboard", text: "Built an interactive Power BI dashboard covering sales KPIs, regional performance and product profitability." },
      { label: "Key findings", text: "Surfaced top-performing products and peak sales periods to help businesses plan." },
    ],
  },
  {
    id: "churn",
    title: "Customer Segmentation & Churn Analysis",
    tag: "Python · Pandas · Saiket Systems",
    tools: ["Python", "Pandas"],
    summary: "Explored a telecom customer dataset to understand what drives churn and which customer segments are most at risk.",
    steps: [
      { label: "Business question", text: "Which customers are most likely to churn, and why?" },
      { label: "Data preparation", text: "Handled missing values and standardized feature formats on a telecom customer dataset." },
      { label: "Exploration", text: "EDA on churn-related factors including tenure, contract type and monthly charges." },
      { label: "Visualization", text: "Segmented customers with pie charts and clustered bar charts to highlight high-risk groups." },
      { label: "Outcome", text: "Retention insights for targeted engagement. Projected impact of 12–18% is an estimate, not independently validated." },
    ],
  },
  {
    id: "safety",
    title: "Online Child Predator & Cyber Harassment Identification",
    tag: "Academic project",
    tools: ["Text analysis", "Python"],
    summary: "Designed an automated concept to identify predatory or harassing behaviour targeting children in social-media environments.",
    steps: [
      { label: "Problem", text: "Moderation is often reactive; the goal was to move toward proactive identification of harmful behaviour." },
      { label: "Approach", text: "Analysed user-generated text — chats, comments and posts — from social platforms and online forums." },
      { label: "Learning", text: "Responsible handling of sensitive text data and framing detection as a support tool for human moderators." },
    ],
  },
];

export const certifications = [
  { name: "Essentials of Data Visualization using Excel", issuer: "Acacia University", year: "2025" },
  { name: "Basics of Microsoft Power BI", issuer: "Cambridge International Qualifications", year: "2025" },
  { name: "Excel Bootcamp", issuer: "Let's Upgrade", year: "2024" },
];

export const simulations = [
  {
    name: "Deloitte Australia — Data Analytics Job Simulation",
    meta: "Forage · June 2025",
    points: ["Data analysis and forensic technology simulation.", "Created a data dashboard in Tableau.", "Used Excel to classify data and draw business conclusions."],
  },
  {
    name: "Tata Group — Data Analytics Job Simulation",
    meta: "Forage · June 2025",
    points: [
      "EDA with GenAI tools to assess data quality and risk indicators.",
      "Proposed a no-code predictive modelling framework for customer delinquency risk.",
      "Designed an AI-supported collections strategy with ethical AI and compliance in mind.",
    ],
  },
];

export const education = [
  { degree: "Bachelor's in Computer Science", school: "Malla Reddy Engineering College and Management Sciences (MREM), Hyderabad", period: "2020 – 2024", score: "CGPA 7.01" },
  { degree: "Intermediate — MPC", school: "NRI Junior College", period: "2018 – 2020", score: "89%" },
  { degree: "Secondary School Certificate", school: "Bharath Chandra High School, Perkit", period: "2018", score: "82%" },
];
