import SectionHeading from "@/components/shared/SectionHeading";
import { projects } from "@/data/projects";

import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24"
    >
      <div className="section-container">

        <SectionHeading
          title="Featured Projects"
          subtitle="Projects that showcase my learning journey and technical skills."
        />

        <div
          className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
          "
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}