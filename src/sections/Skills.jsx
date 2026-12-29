
import { motion } from 'framer-motion';
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
  ArrowUpRight,
} from 'lucide-react';

const skillGroups = [
  {
    number: '01',
    title: 'Programming Languages',
    subtitle: 'THE FOUNDATION',
    icon: <Code2 size={21} />,
    skills: ['Python', 'Java', 'JavaScript'],
  },
  {
    number: '02',
    title: 'Frontend Development',
    subtitle: 'THE INTERFACE',
    icon: <Monitor size={21} />,
    skills: ['HTML', 'CSS', 'React', 'Next.js'],
  },
  {
    number: '03',
    title: 'Backend Development',
    subtitle: 'THE LOGIC',
    icon: <Server size={21} />,
    skills: ['Node.js', 'Express.js'],
  },
  {
    number: '04',
    title: 'Database Management',
    subtitle: 'THE DATA',
    icon: <Database size={21} />,
    skills: ['SQL', 'PostgreSQL'],
  },
  {
    number: '05',
    title: 'Tools & Technologies',
    subtitle: 'THE WORKFLOW',
    icon: <Wrench size={21} />,
    skills: ['Git', 'GitHub'],
  },
];

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-container">

        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>02 / TECHNICAL SKILLS</span>
          <span className="label-line"></span>
          <span>MY TOOLKIT</span>
        </motion.div>

        <div className="skills-heading">
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Technologies I
            <br />
            <span>work with.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            A growing collection of languages, frameworks
            and tools that I use to develop digital solutions.
          </motion.p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <motion.div
              className="skill-card"
              key={group.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="skill-card-top">
                <span className="skill-icon">{group.icon}</span>
                <span className="skill-number">{group.number}</span>
              </div>

              <p className="skill-subtitle">{group.subtitle}</p>
              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <div className="skill-card-footer">
                <span>TECHNOLOGY STACK</span>
                <ArrowUpRight size={15} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="skills-note">
          <span className="skills-note-dot"></span>
          Continuously learning. Always building.
        </div>

      </div>
    </section>
  );
}

export default Skills;
