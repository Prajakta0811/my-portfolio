
import { motion } from 'framer-motion';
import { BriefcaseBusiness, ArrowUpRight } from 'lucide-react';

const experiences = [
  {
    number: '01',
    role: 'Full Stack Intern',
    company: 'Cloud Counselage',
    period: 'December 2026 – Present',
    type: 'INTERNSHIP',
    description:
      'Working on the development of Nexora, a professional networking platform, while building experience in frontend and backend development.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    number: '02',
    role: 'Web Development Intern',
    company: 'Cloud Counselage',
    period: 'May 2026',
    type: 'INTERNSHIP',
    description:
      'Worked on CollegeHub, a college discovery platform designed to help users explore IT and Management colleges across India.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL'],
  },
];

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-container">

        <div className="section-label">
          <span>04 / EXPERIENCE</span>
          <div className="section-label-line"></div>
          <span>CAREER JOURNEY</span>
        </div>

        <div className="experience-heading">
          <h2>
            Where I've <span>Worked.</span>
          </h2>
        </div>

        <div className="experience-list">
          {experiences.map((item, index) => (
            <motion.article
              className="experience-card"
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="experience-number">
                {item.number}
              </div>

              <div className="experience-content">
                <div className="experience-meta">
                  <span>{item.type}</span>
                  <span>{item.period}</span>
                </div>

                <h3>{item.role}</h3>

                <div className="experience-company">
                  <BriefcaseBusiness size={15} />
                  {item.company}
                </div>

                <p>{item.description}</p>

                <div className="experience-technologies">
                  {item.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className="experience-icon">
                <ArrowUpRight size={20} />
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;
