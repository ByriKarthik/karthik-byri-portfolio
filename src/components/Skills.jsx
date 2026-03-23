import { motion } from "framer-motion";

const skillGroups = [
  {
    category: "Programming",
    items: [
      { name: "C++", logo: "https://skillicons.dev/icons?i=cpp" },
      { name: "Python", logo: "https://skillicons.dev/icons?i=python" },
      { name: "Java", logo: "https://skillicons.dev/icons?i=java" },
      { name: "SQL", logo: "https://cdn.simpleicons.org/mysql/4479A1" },
    ],
  },
  {
    category: "Backend Development",
    items: [
      { name: "Django", logo: "https://skillicons.dev/icons?i=django" },
      { name: "Flask", logo: "https://skillicons.dev/icons?i=flask" },
      { name: "REST APIs", logo: "https://cdn.simpleicons.org/fastapi/009688" },
    ],
  },
  {
    category: "Machine Learning and AI",
    items: [
      { name: "Scikit-learn", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" },
      { name: "Pandas", logo: "https://cdn.simpleicons.org/pandas/150458" },
      { name: "NumPy", logo: "https://cdn.simpleicons.org/numpy/013243" },
      { name: "Feature Engineering", logo: "https://cdn.simpleicons.org/apacheairflow/017CEE" },
    ],
  },
  {
    category: "Web Development",
    items: [
      { name: "HTML", logo: "https://skillicons.dev/icons?i=html" },
      { name: "CSS", logo: "https://skillicons.dev/icons?i=css" },
      { name: "JavaScript", logo: "https://skillicons.dev/icons?i=javascript" },
      { name: "Bootstrap", logo: "https://skillicons.dev/icons?i=bootstrap" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MySQL", logo: "https://skillicons.dev/icons?i=mysql" },
      { name: "PostgreSQL", logo: "https://skillicons.dev/icons?i=postgres" },
      { name: "Relational Design", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "Joins", logo: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "CRUD Operations", logo: "https://cdn.simpleicons.org/sqlite/003B57" },
    ],
  },
  {
    category: "Tools and Technologies",
    items: [
      { name: "Git", logo: "https://skillicons.dev/icons?i=git" },
      { name: "GitHub", logo: "https://skillicons.dev/icons?i=github" },
      { name: "VS Code", logo: "https://skillicons.dev/icons?i=vscode" },
      { name: "Linux", logo: "https://skillicons.dev/icons?i=linux" },
      { name: "Jupyter Notebook", logo: "https://cdn.simpleicons.org/jupyter/F37626" },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="section-label">Skills</p>
          <h2 className="section-title">Core technologies I use to build and ship software.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
            A clearer snapshot of the stack I work with across programming,
            backend systems, AI, web development, databases, and developer
            tooling.
          </p>
        </motion.div>

        <div className="mt-12 space-y-8">
          {skillGroups.map((group, groupIndex) => (
            <motion.article
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: groupIndex * 0.08 }}
              className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-6 shadow-[0_20px_60px_rgba(148,163,184,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:shadow-[0_20px_60px_rgba(15,23,42,0.35)]"
            >
              <h3 className="text-xl font-medium text-slate-950 dark:text-white">
                {group.category}
              </h3>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {group.items.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.04 }}
                    whileHover={{ y: -6, scale: 1.03 }}
                    className="rounded-3xl border border-slate-200/80 bg-slate-50/90 p-4 text-center transition duration-300 hover:border-cyan-300/40 hover:bg-white dark:border-white/10 dark:bg-slate-950/70 dark:hover:bg-slate-950"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-[0_12px_30px_rgba(148,163,184,0.18)] dark:bg-slate-900 dark:shadow-[0_12px_30px_rgba(2,6,23,0.35)]">
                      <img
                        src={skill.logo}
                        alt={`${skill.name} logo`}
                        className="h-10 w-10 object-contain"
                        loading="lazy"
                      />
                    </div>
                    <p className="mt-4 text-sm font-medium leading-6 text-slate-800 dark:text-slate-200">
                      {skill.name}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
