// All portfolio content lives here so it can be updated without touching layout.
export const profile = {
  name: "Ranadheer Renjarla",
  role: "Data Analyst | Business Intelligence",
  email: "renjarlaranadheer@gmail.com",
  phone: "+91 9346148709",
  linkedin: "https://www.linkedin.com/in/renjarlaranadheer/",
  github: "https://github.com/renjarlaranadheer-sketch",
  githubHandle: "renjarlaranadheer-sketch",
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
  context: string;
  tools: string[];
  summary: string;
  challenge: string;
  data: string;
  decisions: string[];
  results: string[];
  note?: string;
  learned: string;
};

export const projects: Project[] = [
  {
    id: "ecommerce",
    title: "E-Commerce Sales Analytics",
    tag: "SQL · Python · Power BI",
    context: "Independent project",
    tools: ["SQL", "Python", "Power BI"],
    summary: "Turned 10,000+ raw transactions into a Power BI dashboard that shows where revenue comes from and when it peaks.",
    challenge: "Raw transaction records don't answer business questions on their own. The goal was to show which products, regions and time periods drive revenue, and how customers buy.",
    data: "10,000+ e-commerce transactions.",
    decisions: [
      "Used SQL to aggregate and query transactions for revenue trends and regional breakdowns.",
      "Used Python to explore customer purchasing patterns beyond simple totals.",
      "Chose Power BI for an interactive dashboard so viewers can filter by region and product instead of reading static tables.",
      "Organised the dashboard around three views: sales KPIs, regional performance and product profitability.",
    ],
    results: [
      "An interactive Power BI dashboard covering sales KPIs, regional performance and product profitability.",
      "Identified top-performing products and peak sales periods.",
      "Insights a business could use to plan stock and promotions around its best products and busiest periods.",
    ],
    learned: "Doing the full workflow myself, from SQL queries to Python analysis to a finished dashboard, and keeping the findings tied to a business question.",
  },
  {
    id: "churn",
    title: "Customer Segmentation & Churn Analysis",
    tag: "Python · Pandas",
    context: "Saiket Systems internship · Aug–Sep 2025",
    tools: ["Python", "Pandas"],
    summary: "Found the customer traits linked to churn in a telecom dataset and showed which segments are most at risk of leaving.",
    challenge: "Telecom companies lose revenue when customers leave. The task was to find which customers are most likely to churn and why, starting from a dataset with missing values and inconsistent formats.",
    data: "Telecom customer dataset including tenure, contract type and monthly charges.",
    decisions: [
      "Cleaned the data first: handled missing values and standardized feature formats so the analysis wouldn't be skewed.",
      "Focused the analysis on tenure, contract type and monthly charges as likely churn drivers.",
      "Used pie charts for segment share and clustered bar charts to compare churn across groups, so high-risk segments stand out at a glance.",
    ],
    results: [
      "Identified tenure, contract type and monthly charges as key churn drivers.",
      "Visual segmentation that highlights high-risk churn groups.",
      "Retention insights to support targeted customer engagement.",
    ],
    note: "The resume states a projected 12–18% churn reduction. This is an estimate, not a measured or independently validated result.",
    learned: "Careful data preparation shapes everything after it, and simple, clear charts make findings easy for non-technical teams to act on.",
  },
  {
    id: "safety",
    title: "Online Child Predator & Cyber Harassment Identification",
    tag: "Text analysis",
    context: "Academic project",
    tools: ["Text analysis", "Social media data"],
    summary: "Designed an automated concept to flag predatory or harassing behaviour aimed at children on social media.",
    challenge: "Moderation on social platforms is often reactive: harm is dealt with after it is reported. The project explored moving toward proactive identification of predatory or harassing behaviour targeting children.",
    data: "User-generated text such as chats, comments and posts from social platforms (Facebook, Instagram, Twitter) and online forums.",
    decisions: [
      "Framed the system as automated detection to support proactive moderation rather than replace human judgement.",
      "Worked with user-generated text, since chats, comments and posts are where harmful behaviour shows up.",
      "Kept the work at concept and academic level, handling sensitive content responsibly.",
    ],
    results: [
      "A designed system concept for automated detection of predatory or harassing behaviour.",
      "An analysis approach for text from several social platforms and forums.",
    ],
    note: "Academic project. Not deployed, and no accuracy or real-world outcomes are claimed.",
    learned: "How to approach a sensitive, high-stakes problem with data while thinking about ethics and privacy from the start.",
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
