import { motion } from 'motion/react'
import step1 from '../assets/DOOMROSS.png'
import step2 from '../assets/DOOMROSS.png'
import step3 from '../assets/DOOMROSS.png'

const steps = [
  {
    img: step1,
    title: 'Planning and Pattern',
    text: 'Short description of how I planned and cut the base of the mask.',
    alt: 'Pattern and base of the Dr Doom mask',
  },
  {
    img: step2,
    title: 'Building the Shape',
    text: 'Short description of how I built up the shape and details.',
    alt: 'Dr Doom mask being built',
  },
  {
    img: step3,
    title: 'Paint and Finish',
    text: 'Short description of how I painted and finished the mask.',
    alt: 'Finished Dr Doom mask',
  },
]

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2 } },
}

const card = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Mask() {
  return (
    <section className="projects" id="projects">
      <h1>Projects</h1>

      <p className="project-intro">
        How I made my Dr Doom mask, step by step.
      </p>

      <motion.div
        className="project-grid"
        variants={grid}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {steps.map((step, i) => (
          <motion.article
            key={step.title}
            className="project-card"
            variants={card}
            whileHover={{ y: -6 }}
          >
            <div className="project-frame">
              <img
                src={step.img}
                alt={step.alt}
                width="640"
                height="480"
                loading="lazy"
              />
            </div>

            <span className="project-step">STEP 0{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}