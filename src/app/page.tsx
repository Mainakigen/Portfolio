"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Database, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Data Engineer & Analyst
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Building robust, scalable data pipelines and transforming data into actionable business insights.
            Specialized in Python, Mage.ai, BigQuery, and Looker Studio for end-to-end data solutions.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/projects">
              <Button size="lg" className="w-full sm:w-auto">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2">
            <div className="rounded-lg border p-6">
              <Database className="mx-auto h-12 w-12 text-primary" />
              <h2 className="mt-4 text-xl font-semibold">Data Engineering</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Designing and implementing robust, scalable data pipelines that handle large volumes of data with reliability and efficiency.
              </p>
            </div>
            <div className="rounded-lg border p-6">
              <BarChart3 className="mx-auto h-12 w-12 text-primary" />
              <h2 className="mt-4 text-xl font-semibold">Data Analysis</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Extracting actionable insights from complex datasets to drive strategic business decisions and measurable growth.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}