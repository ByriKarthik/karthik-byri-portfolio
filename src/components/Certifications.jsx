import { motion } from "framer-motion";

const training = {
  title: "From Data to Decisions: Data Science Training",
  provider: "Lovely Professional University",
  period: "Jun 2025 - Jul 2025",
  description:
    "Worked on structured datasets covering data cleaning, preprocessing, SQL querying, exploratory analysis, and model evaluation across regression, classification, and clustering workflows.",
  tech: [
    "SQL",
    "Data Preprocessing",
    "EDA",
    "Feature Engineering",
    "Regression",
    "Classification",
    "Clustering",
  ],
  link: "https://files.lpu.in/umsweb/skilldevcourse/SkillDevelopmentCertificates/12319604_846_20_08_2025.pdf?_gl=1*1bnlr1i*_gcl_au*NjEyNTI3MzI2LjE3NjUyNjA3Mzc.*_ga*MTY4NTkxMDA0Ni4xNzE2NjUzNjU4*_ga_WKLQCVXZ47*czE3NjUyNjA3MzYkbzIxJGcxJHQxNzY1MjYwODIxJGozNiRsMCRoMA..",
};

const certifications = [
  {
    title: "Master Generative AI & Generative AI tools (ChatGPT & more)",
    provider: "Udemy",
    period: "Aug 2025",
    link: "https://springboard.udemy.com/certificate/UC-a6a16f4a-761a-48f2-9561-e6c62a461eaf/",
  },
  {
    title: "Build Generative AI Apps and Solutions with No-Code Tools",
    provider: "Udemy",
    period: "Aug 2025",
    link: "https://springboard.udemy.com/certificate/UC-75031d47-4c44-4c1d-b87a-1ea017317d0a/",
  },
  {
    title: "Introduction to Hardware and Operating System",
    provider: "Coursera",
    period: "Sept 2024",
    link: "https://www.coursera.org/account/accomplishments/verify/6376O6LVD5XY?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
  },
  {
    title: "Computer Communications",
    provider: "Coursera",
    period: "Aug 2024",
    link: "https://www.coursera.org/account/accomplishments/specialization/IYUFBC74NSN4?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=s12n",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="section-label">Certifications</p>
          <h2 className="section-title">Training that supports applied engineering.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Coursework and training focused on data science fundamentals,
            systems understanding, and practical generative AI tooling.
          </p>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-12 rounded-[2rem] border border-cyan-400/20 bg-cyan-400/10 p-8"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-200">
                Summer Training
              </p>
              <h3 className="mt-3 text-2xl font-medium text-slate-950 dark:text-white">
                {training.title}
              </h3>
              <p className="mt-2 text-cyan-800 dark:text-cyan-100">
                {training.provider} | {training.period}
              </p>
              <p className="mt-4 leading-7 text-cyan-900/90 dark:text-cyan-50/90">
                {training.description}
              </p>
            </div>
            <a
              href={training.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-fit items-center rounded-full border border-white/20 bg-white/20 px-5 py-2.5 text-sm font-medium text-slate-900 transition hover:bg-white/30 dark:text-white dark:hover:bg-white/15"
            >
              View Certificate
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {training.tech.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/20 bg-white/20 px-3 py-1 text-xs uppercase tracking-[0.18em] text-cyan-900 dark:border-white/10 dark:bg-slate-950/25 dark:text-cyan-50"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.article>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {certifications.map((certificate, index) => (
            <motion.article
              key={certificate.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                {certificate.provider}
              </p>
              <h3 className="mt-3 text-xl font-medium text-slate-950 dark:text-white">
                {certificate.title}
              </h3>
              <p className="mt-3 text-slate-600 dark:text-slate-400">{certificate.period}</p>
              <a
                href={certificate.link}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:border-cyan-400/40 hover:bg-white dark:border-white/10 dark:text-white dark:hover:border-cyan-300/30 dark:hover:bg-white/10"
              >
                Open Credential
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
