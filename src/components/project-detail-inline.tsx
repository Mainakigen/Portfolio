"use client";

import { motion } from "framer-motion";
import { X, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Project } from "@/data/projects";
import { ProjectGallery } from "@/components/project-gallery";

interface ProjectDetailInlineProps {
  project: Project;
  onClose?: () => void;
  standalone?: boolean;
}

export function ProjectDetailInline({ project, onClose, standalone = false }: ProjectDetailInlineProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
        {project.images && project.images.length > 0 && (
          <div className="p-6 pb-0">
            <ProjectGallery images={project.images} title={project.title} />
          </div>
        )}
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-2xl">{project.title}</CardTitle>
              <p className="text-muted-foreground mt-2 text-base leading-relaxed">
                {project.description}
              </p>
            </div>
            {!standalone && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="ml-4 shrink-0"
                aria-label="Close details"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2 pt-3">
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
              <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                Key Features
              </h4>
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.architecture && (
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                Architecture
              </h4>
              <div className="rounded-lg border bg-muted/50 p-4">
                <p className="text-sm leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            </div>
          )}

          {project.metrics && project.metrics.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                Key Metrics & Impact
              </h4>
              <div className="grid gap-3 sm:grid-cols-3">
                {project.metrics.map((metric, index) => (
                  <div
                    key={index}
                    className="rounded-lg border bg-card p-4 text-center shadow-sm"
                  >
                    <p className="text-sm font-medium leading-snug">{metric}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-4 border-t">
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
  );
}
