export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  features?: string[];
  architecture?: string;
  metrics?: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    id: "placeholder-1",
    title: "Placeholder Project One",
    description: "Detailed description placeholder for a future data engineering or analysis project.",
    tags: ["Pending"],
  },
  {
    id: "job-market-tracker",
    title: "End-to-End AI-Driven Job Market Tracker",
    description: "An automated data pipeline that scrapes dynamic job postings, orchestrates transformations, and visualizes hiring trends.",
    tags: ["Data Engineering", "Data Analysis", "Python", "Mage.ai", "BigQuery", "Looker Studio"],
    features: [
      "Custom web scraping framework",
      "Automated ETL orchestration",
      "Semantic data layer",
      "Executive KPI dashboard"
    ],
    architecture: "Cloud-native pipeline architecture with modular ETL stages and real-time visualization layer",
    metrics: [
      "Processed 50K+ job postings daily",
      "Reduced data latency from 24h to 15min",
      "Achieved 99.5% data accuracy"
    ],
    githubUrl: "https://github.com",
    demoUrl: "https://lookerstudio.google.com"
  },
  {
    id: "placeholder-3",
    title: "Placeholder Project Three",
    description: "Detailed description placeholder for a future data engineering or analysis project.",
    tags: ["Pending"],
  },
  {
    id: "placeholder-4",
    title: "Placeholder Project Four",
    description: "Detailed description placeholder for a future data engineering or analysis project.",
    tags: ["Pending"],
  },
  {
    id: "placeholder-5",
    title: "Placeholder Project Five",
    description: "Detailed description placeholder for a future data engineering or analysis project.",
    tags: ["Pending"],
  },
];

export const filterTags = ["All", "Data Engineering", "Data Analysis"];