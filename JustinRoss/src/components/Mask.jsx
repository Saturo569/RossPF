import { motion } from 'motion/react'
import phase1 from '../assets/phase 1.jpg'
import phase2 from '../assets/phase 2.jpg'
import phase3 from '../assets/Phase 3.jpg'

const steps = [
  {
    img: phase1,
    title: '1ST Layer: Base',
    text: 'I printed pattern and paste it on folder using glue then assembled using b7000 glue.',
    alt: 'Pattern and base of the Dr Doom mask',
  },
  {
    img: phase2,
    title: '2ND Layer: More detailed',
    text: 'I put epoxy hardener to make it more durable, then I add the 2nd layer pattern to make it more sharp and detailed.',
    alt: 'Dr Doom mask being built',
  },
  {
    img: phase3,
    title: '3RD and Final Layer: Black paint and Silver paint',
    text: 'I painted black first, then sprayed silver paint so it become more Dr Doom mask.',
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
      <h1>DR DOOM'S MASK</h1>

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

            <span className="project-step">PHASE 0{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}