import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden px-6 pb-24 pt-20 lg:px-8 lg:pb-28 lg:pt-24"
    >
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -18, 0], y: [0, 14, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"
        />
      </div>

      <motion.div
        animate={{ opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-x-0 top-24 -z-10 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
      />
      <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="mb-5 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-700 dark:text-cyan-200">
            Computer Science Student focused on practical AI and scalable systems
          </p>

          <h1 className="text-5xl font-semibold leading-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 bg-clip-text text-transparent">
              Karthik Byri
            </span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
            Computer Science Student | Software Development, Backend Systems and
            AI
          </p>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
            I build intelligent applications and scalable backend systems using
            modern software technologies, data, and AI to solve real-world
            problems.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3 text-sm font-medium text-slate-950 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_35px_rgba(34,211,238,0.25)]"
            >
              View Projects
            </a>
            <a
              href="/Karthik-Byri-Resume.pdf"
              download
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/70 px-7 py-3 text-sm font-medium text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-300/30 dark:hover:bg-white/10"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 to-blue-500/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/75 p-8 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <div className="grid gap-4 text-sm text-slate-700 dark:text-slate-300">
              <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-5 dark:border-white/10 dark:bg-slate-900/80">
                <p className="text-slate-500 dark:text-slate-400">Focus Areas</p>
                <p className="mt-2 text-lg font-medium text-slate-950 dark:text-white">
                  Software Systems, Backend APIs, Intelligent Applications
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-5 dark:border-white/10 dark:bg-slate-900/70">
                  <p className="text-slate-500 dark:text-slate-400">Primary Stack</p>
                  <p className="mt-2 font-medium text-slate-950 dark:text-white">
                    Python, Django, Flask, Scikit-learn
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-5 dark:border-white/10 dark:bg-slate-900/70">
                  <p className="text-slate-500 dark:text-slate-400">Current Training</p>
                  <p className="mt-2 font-medium text-slate-950 dark:text-white">
                    B.Tech CSE at Lovely Professional University
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-5 text-cyan-800 dark:text-cyan-100">
                Designing software that turns data, automation, and structured
                workflows into maintainable products.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
