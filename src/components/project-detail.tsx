"use client";

import { motion } from "framer-motion";
import { X, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Project } from "@/data/projects";
import { ProjectGallery } from "@/components/project-gallery";

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto"
      >
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4 z-10"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </Button>

        <Card>
          {project.images && project.images.length > 0 && (
            <div className="p-6 pb-0">
              <ProjectGallery images={project.images} title={project.title} />
            </div>
          )}
          <CardHeader>
            <CardTitle className="text-2xl">{project.title}</CardTitle>
            <CardDescription className="text-base">{project.description}</CardDescription>
            <div className="flex flex-wrap gap-2 pt-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant={tag === "Pending" ? "outline" : "default"}>
                  {tag}
                </Badge>
              ))}
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {project.features && project.features.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                  Key Features
                </h4>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  {project.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.architecture && (
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                  Architecture
                </h4>
                <div className="rounded-lg border bg-muted p-4">
                  <p className="text-sm text-center text-muted-foreground">
                    {project.architecture}
                  </p>
                </div>
              </div>
            )}

            {project.metrics && project.metrics.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                  Key Metrics & Impact
                </h4>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  {project.metrics.map((metric, index) => (
                    <li key={index}>{metric}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex gap-4 pt-4">
              {project.githubUrl && (
                <Button asChild>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    View Code
                  </a>
                </Button>
              )}
              {project.demoUrl && (
                <Button variant="outline" asChild>
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Dashboard
                  </a>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}