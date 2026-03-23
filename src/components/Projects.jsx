import { motion } from "framer-motion";
import { useState } from "react";
import { projects } from "../data/projects";

const primaryProjects = [
  "Ground-Water-Prediction-System",
  "OpportunityHub",
  "whatsapp-ai-assistant-pro",
  "smart-campus-ai",
];

const orderedProjects = [
  ...primaryProjects
    .map((repo) => projects.find((project) => project.repo === repo))
    .filter(Boolean),
  ...projects.filter((project) => !primaryProjects.includes(project.repo)),
];

function Projects() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const visibleProjects = showAllProjects
    ? orderedProjects
    : orderedProjects.slice(0, 4);

  return (
    <section id="projects" className="relative overflow-hidden px-6 py-24 lg:px-8">
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-0 top-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 18, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"
        />
      </div>

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="section-label">Projects</p>
          <h2 className="section-title">
            Applied work across AI, ML systems, backend engineering, and product builds.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
            The first view highlights the most important projects, with the rest
            available on demand.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.repo}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              whileHover={{ y: -10, rotateX: 3, rotateY: -3, scale: 1.01 }}
              className="group relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/80 p-7 backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div
                animate={{ x: ["-120%", "120%"] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  repeatDelay: 1.6,
                  ease: "linear",
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent dark:via-white/10"
              />
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 opacity-90" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.12),_transparent_32%)] opacity-0 transition duration-500 group-hover:opacity-100" />

              <div className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-200">
                    {project.category}
                  </span>
                  <span className="text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                    {project.period}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-medium text-slate-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-600 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-medium text-slate-950 transition duration-300 hover:-translate-y-0.5"
                  >
                    View Repository
                  </a>
                  {project.secondaryUrl && (
                    <a
                      href={project.secondaryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:border-cyan-400/40 hover:bg-white dark:border-white/10 dark:text-white dark:hover:bg-white/10"
                    >
                      {project.secondaryLabel}
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {orderedProjects.length > 4 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllProjects((current) => !current)}
              className="inline-flex items-center rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-medium text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              {showAllProjects ? "Show Less" : "More Projects"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
