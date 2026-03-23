import { motion } from "framer-motion";

const highlights = [
  {
    title: "Machine Learning",
    logo: "https://skillicons.dev/icons?i=tensorflow",
    description:
      "Building predictive models, structured pipelines, and useful decision-support systems from real-world data.",
  },
  {
    title: "Backend Development",
    logo: "https://skillicons.dev/icons?i=django",
    description:
      "Designing dependable services and APIs with Django and Flask, backed by clear database design and business logic.",
  },
  {
    title: "Data Driven Applications",
    logo: "https://cdn.simpleicons.org/postgresql/4169E1",
    description:
      "Turning raw information into applications for analytics, automation, ranking, and operational visibility.",
  },
];

function About() {
  return (
    <section id="about" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="section-label">About</p>
          <h2 className="section-title">Building software with practical intelligence.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
            I am a Computer Science and Engineering student interested in
            building scalable software systems and intelligent applications. My
            work focuses on backend development, data-driven applications, and
            machine learning systems that solve real-world problems.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {highlights.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className="rounded-3xl border border-slate-200/70 bg-white/75 p-6 backdrop-blur-xl transition duration-300 hover:border-cyan-300/30 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
            >
              <motion.div
                whileHover={{ rotate: 8, scale: 1.05 }}
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-[0_12px_30px_rgba(148,163,184,0.18)] dark:bg-slate-900 dark:shadow-[0_12px_30px_rgba(2,6,23,0.35)]"
              >
                <img
                  src={item.logo}
                  alt={`${item.title} logo`}
                  className="h-9 w-9 object-contain"
                  loading="lazy"
                />
              </motion.div>
              <h3 className="text-xl font-medium text-slate-950 dark:text-white">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
