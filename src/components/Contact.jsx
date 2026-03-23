import { motion } from "framer-motion";

const contacts = [
  {
    label: "Email",
    value: "byrikarthik7@gmail.com",
    href: "mailto:byrikarthik7@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/karthik-byri",
    href: "https://www.linkedin.com/in/karthik-byri/",
  },
  {
    label: "GitHub",
    value: "github.com/ByriKarthik",
    href: "https://github.com/ByriKarthik",
  },
  {
    label: "Phone",
    value: "+91 90639 47898",
    href: "tel:+919063947898",
  },
];

function Contact() {
  return (
    <section id="contact" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="section-label">Contact</p>
          <h2 className="section-title">Let&apos;s build something useful.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
            I&apos;m interested in machine learning, backend engineering, and
            software roles where thoughtful execution matters.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {contacts.map((contact, index) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className="block rounded-2xl border border-slate-200/80 bg-white/80 p-5 transition duration-300 hover:border-cyan-300/30 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                {contact.label}
              </p>
              <p className="mt-2 text-slate-950 dark:text-white">{contact.value}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
