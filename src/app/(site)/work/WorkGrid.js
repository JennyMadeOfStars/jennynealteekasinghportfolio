"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { workFilters, workProjects } from "@/data/site";

export default function WorkGrid() {
  const [filter, setFilter] = useState("All");
  const shown = workProjects.filter(
    (p) => filter === "All" || p.cats.includes(filter)
  );

  return (
    <>
      <div role="group" aria-label="Filter projects" className="filters">
        {workFilters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid" style={{ "--min": "300px", gap: 20 }}>
        {shown.map((p) => (
          <ProjectCard key={p.title} project={p} headingLevel="h2" imageHeight={240} />
        ))}
      </div>
    </>
  );
}
