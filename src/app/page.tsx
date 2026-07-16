"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Database,
  BarChart3,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  Code,
  Layers,
  Table,
  LineChart,
  Cloud,
  PenTool,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { ProjectDetailInline } from "@/components/project-detail-inline";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";

const skills = [
  {
    category: "Data Engineering & Pipelines",
    icon: Layers,
    items: [
      "ETL/ELT design",
      "Batch & near-real-time pipelines",
      "Workflow orchestration",
      "Pipeline monitoring & reliability",
    ],
  },
  {
    category: "SQL (Advanced)",
    icon: Database,
    items: [
      "Complex joins & CTEs",
      "Window functions",
      "Performance tuning",
      "Analytical queries",
    ],
  },
  {
    category: "Python",
    icon: Code,
    items: [
      "Data processing",
      "Automation",
      "API integrations",
      "PySpark fundamentals",
    ],
  },
  {
    category: "Data Modeling",
    icon: Table,
    items: [
      "Star & snowflake schemas",
      "Fact & dimension tables",
      "Analytics-ready datasets",
    ],
  },
  {
    category: "Analytics Engineering",
    icon: LineChart,
    items: [
      "dbt Core / dbt Cloud",
      "Models, tests, scheduling",
      "Data validation & reconciliation",
    ],
  },
  {
    category: "Data Platforms & Tools",
    icon: Cloud,
    items: [
      "BigQuery",
      "ClickHouse",
      "PostgreSQL",
      "Mage AI",
      "Cloud Functions",
      "REST APIs",
    ],
  },
  {
    category: "Visualization & Analytics",
    icon: BarChart3,
    items: [
      "Power BI",
      "Superset",
      "Looker",
      "Metabase",
    ],
  },
  {
    category: "Spreadsheet Mastery",
    icon: PenTool,
    items: [
      "Advanced Excel (Pivot Tables, Power Query, VBA)",
      "Google Sheets (advanced formulas, QUERY, App Script)",
    ],
  },
];

const experiences = [
  {
    role: "Data Engineer",
    company: "STATSSPEAK",
    location: "Nairobi, Kenya",
    period: "Jan 2023 – Present",
    type: "Full-time",
    highlights: [
      "Designed, built, and maintained automated data pipelines using SQL, Python, and Mage AI, processing 2M+ records monthly with 99.9% pipeline reliability.",
      "Integrated data from ERP, CRM, Google Sheets, and operational systems into centralized analytics warehouses to support business reporting.",
      "Developed analytics-ready data models (fact tables, dimensions, and marts) aligned to finance, operations, and leadership KPIs.",
      "Implemented data quality checks, validations, and reconciliation logic, reducing reporting errors and increasing stakeholder trust.",
      "Monitored pipeline health, resolved data breaks and latency issues, and optimized transformation performance.",
      "Automated refresh schedules for dashboards and recurring operational reports, significantly reducing manual spreadsheet workflows.",
      "Partnered with non-technical stakeholders to define KPIs, reporting logic, and performance indicators from transactional data.",
      "Developed and maintained executive and operational dashboards using Power BI and Superset, ensuring a single source of truth for leadership reporting.",
    ],
  },
  {
    role: "Data Engineering & Analytics Consultant",
    company: "NYUMBANI GREENS",
    location: "Nairobi, Kenya",
    period: "Jan 2023 – Present",
    type: "Consultancy",
    highlights: [
      "Designed end-to-end ELT pipelines integrating CRM, operational, and distribution data from multiple sources into centralized data warehouses.",
      "Built and optimized transformation layers to support reporting and near-real-time operational monitoring.",
      "Implemented automated data validation checks and reconciliations, improving data completeness and trust by 40%.",
      "Developed Python scripts and SQL transformations to extract, clean, and model data for analytics and forecasting use cases.",
      "Collaborated closely with business stakeholders and senior technical staff to translate requirements into scalable data solutions.",
      "Built interactive Looker Studio dashboards for operations and finance teams, and supported exploratory analysis.",
      "Documented workflows, transformation logic, and standards to support maintainability and audit readiness.",
    ],
  },
  {
    role: "Data Analyst & Engineer",
    company: "FREELANCE",
    location: "Remote",
    period: "2022 – 2023",
    type: "Contract",
    highlights: [
      "Developed analytics and visualization solutions for NGOs and SMEs, reducing manual reporting workload by 70% and improving timeliness of insights.",
      "Cleaned, validated, and analyzed complex, multi-source datasets, improving data usability and decision confidence for program and operational teams.",
      "Designed standardized indicators and dashboards adopted by 5+ organizations for routine monitoring and performance reporting.",
      "Built and deployed dashboards using Power BI, Superset, and Looker Studio to support monitoring, donor reporting, and management reviews.",
      "Cleaned and transformed raw datasets using Excel and Google Sheets advanced formulas before integrating into BI tools.",
      "Provided direct technical support to end users, resolving data quality and dashboard issues and reducing turnaround time for fixes by 50%.",
    ],
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="min-h-screen bg-background">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <AnimatePresence mode="wait">
        {activeTab === "about" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="container mx-auto px-4 py-16 sm:py-24"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-3xl text-center"
            >
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Turning Raw Data Into Strategic Business Advantage
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Data Engineer based in Nairobi, Kenya, with 3+ years of experience designing, automating, and maintaining reliable data pipelines and analytics-ready data models for operational and business reporting.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" className="w-full sm:w-auto" onClick={() => setActiveTab("projects")}>
                  View Projects
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto" onClick={() => setActiveTab("contact")}>
                  Get In Touch
                </Button>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" asChild>
                    <a href="https://github.com/Mainakigen" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <Github className="h-5 w-5" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon" asChild>
                    <a href="https://www.linkedin.com/in/titus-maina" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </div>

              <div className="mt-16 grid gap-8 sm:grid-cols-2">
                <div className="rounded-lg border p-6 text-left">
                  <Database className="mx-auto h-12 w-12 text-primary" />
                  <h2 className="mt-4 text-xl font-semibold">Data Engineering</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Designing and implementing robust, scalable data pipelines that handle large volumes of data with reliability and efficiency. Expert in SQL, Python, Mage AI, and cloud platforms.
                  </p>
                </div>
                <div className="rounded-lg border p-6 text-left">
                  <BarChart3 className="mx-auto h-12 w-12 text-primary" />
                  <h2 className="mt-4 text-xl font-semibold">Data Analysis & BI</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Extracting actionable insights from complex datasets to drive strategic business decisions. Specialized in Power BI, Looker Studio, and everything in between.
                  </p>
                </div>
              </div>

              <div className="mt-20 text-left">
                <h2 className="text-2xl font-bold mb-4">About Me</h2>
                <p className="text-muted-foreground leading-relaxed">
                  I&quot;m Titus Maina, a Data Engineer based in Nairobi, Kenya, specializing in designing and automating end-to-end data pipelines that deliver business-ready analytics. Over the past three years, I&quot;ve helped organizations move beyond manual, spreadsheet-based reporting and toward scalable, reliable data ecosystems.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  My approach sits at the intersection of engineering and business value — I don&quot;t just move data; I build models that teams actually trust. From ERP integrations and workflow orchestration with Mage AI to governance-ready documentation and executive dashboards in Power BI, I bring both technical depth and stakeholder alignment to every engagement.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Whether you&quot;re an ERP-heavy enterprise needing 99.9% pipeline reliability or a growing organization seeking near-real-time operational monitoring, I deliver solutions that reduce reporting errors, cut manual workload, and provide a single source of truth for decision-making.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}

        {activeTab === "skills" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="container mx-auto px-4 py-16 sm:py-24"
          >
            <div className="mx-auto max-w-5xl">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-2 text-center">
                Technical Skills
              </h1>
              <p className="text-muted-foreground mb-12 text-center">
                A comprehensive toolkit built over 3+ years across data engineering, analytics, and visualization disciplines.
              </p>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {skills.map((group) => (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-lg border p-6"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <group.icon className="h-6 w-6 text-primary" />
                      <h3 className="text-lg font-semibold">{group.category}</h3>
                    </div>
                    <ul className="space-y-2">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="text-sm text-muted-foreground flex items-center gap-2"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "resume" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="container mx-auto px-4 py-16 sm:py-24"
          >
            <div className="mx-auto max-w-4xl">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-2 text-center">
                Professional Background
              </h1>
              <p className="text-muted-foreground mb-12 text-center">
                A track record of transforming how organizations collect, validate, and act on their data.
              </p>

              <div className="space-y-10">
                {experiences.map((exp) => (
                  <div key={exp.role} className="rounded-lg border p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-semibold">{exp.role}</h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                          {exp.period}
                        </span>
                        <p className="text-xs text-muted-foreground mt-1">{exp.type}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-12 grid gap-6 sm:grid-cols-2">
                <div className="rounded-lg border p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    <h3 className="text-lg font-semibold">Education</h3>
                  </div>
                  <p className="font-medium">BSc Applied Statistics with Computing</p>
                  <p className="text-sm text-muted-foreground">University of Eldoret, Kenya</p>
                  <p className="text-sm text-primary">2017 – 2022</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Chairperson, University of Eldoret Mathematics Organization
                  </p>
                </div>

                <div className="rounded-lg border p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Award className="h-6 w-6 text-primary" />
                    <h3 className="text-lg font-semibold">Certifications & Training</h3>
                  </div>
                  <p className="font-medium">Data Analysis Specializations</p>
                  <p className="text-sm text-muted-foreground">DataCamp & Coursera — Python, SQL, Data Visualisation</p>
                  <p className="font-medium mt-3">SPSS, STATA & R Certifications</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "projects" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="container mx-auto px-4 py-16"
          >
            <div className="mx-auto max-w-5xl">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-2 text-center">
                Featured Projects
              </h1>
              <p className="text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
                A selection of end-to-end analytics solutions, presented in sequence. Click any screenshot to view it full screen.
              </p>

              <div className="mt-8 space-y-12">
                {projects.map((project) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProjectDetailInline project={project} standalone />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "contact" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="container mx-auto px-4 py-16 sm:py-24"
          >
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Let&quot;s Work Together
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                I&quot;m always open to discussing new data engineering opportunities, analytics projects, or how I can help your team build more trustworthy data infrastructure.
              </p>

              <div className="mt-12 flex flex-col items-center justify-center gap-6">
                <a
                  href="mailto:mainatitus2000@gmail.com"
                  className="inline-flex items-center gap-3 rounded-lg border px-6 py-3 hover:border-primary hover:text-primary transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  <span className="font-medium">mainatitus2000@gmail.com</span>
                </a>
                <a
                  href="tel:+254723345205"
                  className="inline-flex items-center gap-3 rounded-lg border px-6 py-3 hover:border-primary hover:text-primary transition-colors"
                >
                  <Phone className="h-5 w-5" />
                  <span className="font-medium">+254 723 345 205</span>
                </a>
              </div>

              <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" asChild>
                  <a href="mailto:mainatitus2000@gmail.com">
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="https://www.linkedin.com/in/titus-maina" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="mr-2 h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="https://github.com/Mainakigen" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              </div>

              <div className="mt-12 rounded-lg border p-6 inline-flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5" />
                <span>Nairobi, Kenya</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
