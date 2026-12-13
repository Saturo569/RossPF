import { motion } from "motion/react";

const abilities = [
  { title: "Web Development", skills: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Tools", skills: ["Git", "Github", "Vs Code"] },
];

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const chip = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function Skills() {
  return (
    <>
      <section className="skills" id="skills">
        <h1>My Skills</h1>

        <div className="skills-ni-ross">
          {abilities.map((ability) => (
            <div className="skill-group" key={ability.title}>
              <h3>{ability.title}</h3>

              <motion.div 
              className="skill-list"
              variants={list}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.3 }}
              >
                {ability.skills.map((skill) => 
                    <motion.span 
                    className="skill-chip"
                    key={skill}
                    variants={chip}
                    whileHover={{ y: -4 }}
                    >
                        {skill}
                    </motion.span>         
                )}
              </motion.div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
