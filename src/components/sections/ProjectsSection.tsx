import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Reveal } from "@/components/layout/Reveal";
import { projects } from "@/data/portfolio";

// =============================================================================
// PROJECTS SECTION COMPONENT
// =============================================================================
// Displays your featured and all projects.
// The first project is shown as the large featured card.
// Project data, descriptions, tags, and links are defined in `src/data/portfolio.ts`.
// =============================================================================
// The featured card plus one row of two
const INITIAL_COUNT = 3;

// "https://github.com/Justsnav/KalaSetu" -> "Justsnav/KalaSetu"
const repoName = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?github\.com\//, "").replace(/\/$/, "");

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const reduce = useReducedMotion();

  // Shows the first few projects initially, expands to all when "Show all projects" is clicked
  const displayedProjects = showAll ? projects : projects.slice(0, INITIAL_COUNT);

  // A last card with no neighbour spans the row instead of leaving a gap
  const isLoneLast = (i: number) => i > 0 && i === displayedProjects.length - 1 && i % 2 === 1;

  return (
    <Reveal id="projects" title="Selected projects" index="04">
      <p className="section-lede">
        A few things I’ve been making, starting with the one I’m most proud of.
      </p>

      <div className="projects">
        {displayedProjects.map((project, i) => (
          <motion.article
            className={`project ${project.accent}${i === 0 ? " project-featured" : ""}${isLoneLast(i) ? " project-wide" : ""}`}
            key={project.name}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % INITIAL_COUNT) * 0.08 }}
          >
            <div className="project-image">
              <div className="project-window">
                <div className="project-window-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                {project.image ? (
                  <img src={project.image} alt={`${project.name} preview`} loading="lazy" />
                ) : (
                  <ul className="project-flow">
                    {(project.flow ?? [project.name]).map((step) => (
                      <li key={step}>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="project-info">
              <div>
                {i === 0 && <p className="eyebrow">Featured project</p>}
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>

              <div className="project-bottom">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <small key={tag}>{tag}</small>
                  ))}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      title="View source code on GitHub"
                      className="project-link"
                    >
                      <Github size={13} /> {repoName(project.github)} <ArrowUpRight size={12} />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      title="Open live demo"
                      className="project-link demo"
                    >
                      <ExternalLink size={13} /> Live demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {projects.length > INITIAL_COUNT && (
        <button className="show-more" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show less" : "Show all projects"}
        </button>
      )}
    </Reveal>
  );
}
