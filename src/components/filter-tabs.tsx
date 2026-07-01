"use client";

import { Button } from "@/components/ui/button";
import { filterTags } from "@/data/projects";

interface FilterTabsProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export function FilterTabs({ activeFilter, onFilterChange }: FilterTabsProps) {
  return (
    <div className="mb-8 flex flex-wrap justify-center gap-2">
      {filterTags.map((tag) => (
        <Button
          key={tag}
          variant={activeFilter === tag ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange(tag)}
          className="min-w-[120px]"
        >
          {tag}
        </Button>
      ))}
    </div>
  );
}