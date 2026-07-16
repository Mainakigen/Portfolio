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
  images?: string[];
}

export const projects: Project[] = [
  {
    id: "phc-performance-dashboard",
    title: "PHC Performance Dashboard",
    description: "End-to-end analytics solution ingesting field-collected data from the ONA Platform via API, transformed and loaded into a ClickHouse warehouse with Mage AI Python blocks, then visualized through interactive Superset dashboards built on SQL queries.",
    tags: ["Data Engineering", "Data Analysis", "Mage AI", "ClickHouse", "Superset", "Python", "SQL", "REST API"],
    features: [
      "Collected field data directly from the ONA Platform and sourced it through its REST API",
      "Built ingestion, transformation, and export logic in Mage AI using Python blocks",
      "Loaded cleaned, analytics-ready data into a ClickHouse warehouse for fast querying",
      "Designed executive and operational dashboards in Apache Superset using hand-written SQL queries"
    ],
    architecture: "Field data captured in the ONA Platform is pulled via REST API and orchestrated in Mage AI, where Python blocks handle transformation and export into ClickHouse. Superset connects to ClickHouse to serve interactive dashboards powered by SQL queries.",
    metrics: [
      "Unified field data into a single analytics warehouse",
      "Interactive Superset dashboards for program performance monitoring",
      "Near real-time visibility into collected indicators"
    ],
    githubUrl: "https://github.com/Mainakigen/PHC_Pipeline",
    images: [
      "/projects/phc-featurepage.png",
      "/projects/phc-hr-screen.png",
      "/projects/phc-commodities-screen.png"
    ]
  },
  {
    id: "zoho-meta-financial-marketing-pipeline",
    title: "Zoho & Meta Financial-Marketing Data Pipeline",
    description: "An end-to-end, serverless data pipeline that unifies financial and marketing data by integrating invoice and contact records from Zoho Books with campaign performance data from Meta Ads (Facebook). Built entirely on Google Cloud, the solution sources, transforms, and loads data using Cloud Run functions and centralizes it in BigQuery, where it powers interactive Looker Studio dashboards that connect ad spend to revenue and customer acquisition.",
    tags: ["Data Engineering", "ETL/ELT", "Google Cloud Run", "Cloud Functions", "BigQuery", "Looker Studio", "Zoho Books API", "Meta Ads API", "Python", "Serverless"],
    features: [
      "Project Overview: Designed a unified analytics pipeline that bridges the gap between finance and marketing by consolidating billing, customer, and campaign data into a single source of truth for cross-functional reporting.",
      "Data Sourcing: Extracted invoice and contact data from Zoho Books via its REST API, including line-item-level transactions, customer profiles, and payment status, alongside marketing performance data (impressions, clicks, spend, conversions, and CPM/CPC) from the Meta Ads (Facebook) Graph API.",
      "Architecture & ETL: Orchestrated all data sourcing and transformation logic through serverless Google Cloud Run functions, eliminating infrastructure management while enabling event-driven, autoscaled ingestion and idempotent incremental loads.",
      "Transformation: Standardized, cleansed, and joined finance and marketing datasets in Python — normalizing currencies, reconciling customer IDs across systems, and modeling fact and dimension tables for analytics-ready consumption.",
      "Data Warehousing: Loaded processed datasets into BigQuery using partitioned and clustered tables for cost-efficient, high-performance querying and centralized, governed storage across the organization.",
      "Data Visualization: Built interactive Looker Studio dashboards (Marketing Performance, Customers, and Sales) that link ad spend to invoiced revenue, customer acquisition cost, and sales trends to drive actionable business insights.",
      "Technical Assets: Transformation scripts are version-controlled in a dedicated GitHub repository, with the dashboard screenshots embedded below to showcase the delivered analytics experience."
    ],
    architecture: "Zoho Books and Meta Ads are pulled via their REST APIs by serverless Google Cloud Run functions that handle extraction, transformation, and incremental loading. Processed datasets are written into partitioned, clustered BigQuery tables, which Looker Studio queries to serve interactive dashboards unifying financial and marketing performance.",
    metrics: [
      "Unified finance and marketing data into a single BigQuery warehouse",
      "Interactive Looker Studio dashboards linking ad spend to revenue",
      "Fully serverless, autoscaled pipeline with zero infrastructure to manage"
    ],
    githubUrl: "https://github.com/Mainakigen/zoho-meta-financial-marketing-pipeline",
    images: [
      "/projects/zoho-meta-marketing.png",
      "/projects/zoho-meta-customers.png",
      "/projects/zoho-meta-sales.png"
    ]
  }
];
