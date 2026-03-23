import { motion } from "framer-motion";

const timeline = [
  {
    title: "Lovely Professional University",
    subtitle: "B.Tech in Computer Science and Engineering",
    detail: "Phagwara, Punjab | CGPA: 7.8",
    period: "Aug 2023 - Present",
  },
  {
    title: "Narayana Junior College",
    subtitle: "Intermediate",
    detail: "Hyderabad, Telangana | Percentage: 93%",
    period: "Jun 2021 - Apr 2023",
  },
  {
    title: "Sri Sai Public School",
    subtitle: "Matriculation",
    detail: "Hyderabad, Telangana | Percentage: 91%",
    period: "Jun 2020 - Apr 2021",
  },
];

function Education() {
  return (
    <section id="education" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="section-label">Education</p>
          <h2 className="section-title">Academic roadmap with consistent progression.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
            My foundation is built on strong academic performance and continued
            specialization in software, data, and machine learning systems.
          </p>
        </motion.div>

        <div className="mt-12 space-y-8">
          {timeline.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="grid gap-4 md:grid-cols-[140px_32px_1fr]"
            >
              <div className="pt-1 text-sm uppercase tracking-[0.2em] text-slate-500">
                {item.period}
              </div>
              <div className="relative hidden md:block">
                <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-slate-300 dark:bg-white/10" />
                <div className="absolute left-1/2 top-2 h-4 w-4 -translate-x-1/2 rounded-full border border-cyan-300/40 bg-cyan-400/20" />
              </div>
              <article className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
                <h3 className="text-xl font-medium text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-slate-700 dark:text-slate-200">{item.subtitle}</p>
                <p className="mt-3 text-slate-600 dark:text-slate-400">{item.detail}</p>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
