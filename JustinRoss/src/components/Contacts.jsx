import { motion } from 'motion/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faFacebook } from '@fortawesome/free-brands-svg-icons'

const contacts = [
  { label: 'Email', text: 'justinross.estacio@cvsu.edu.ph', href: 'mailto:justinross.estacio@cvsu.edu.ph', icon: faEnvelope, external: false },
  { label: 'GitHub', text: 'Saturo569', href: 'https://github.com/Saturo569', icon: faGithub, external: true },
  { label: 'Facebook', text: 'Justin Ross Estacio', href: 'https://www.facebook.com/tintincannotsleep', icon: faFacebook, external: true },
]

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

export default function Contacts() {
  return (
    <section className="contact" id="contact">
      <h1 className="section-title">Contact Me</h1>

      <motion.p
        className="contact-text"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Open projects or just say hello
      </motion.p>

      <motion.div
        className="contact-list"
        variants={list}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        {contacts.map((c) => (
          <motion.a
            key={c.label}
            className="contact-link"
            href={c.href}
            variants={item}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            {...(c.external && { target: '_blank', rel: 'noopener noreferrer' })}
          >
            <FontAwesomeIcon icon={c.icon} />
            <span>
              <small>{c.label}</small>
              {c.text}
            </span>
          </motion.a>
        ))}
      </motion.div>
      
      <p className="footer-note"> <p>Being brillant is not enough, you still need to work hard</p> - Justin Ross</p>
    </section>
  )
}