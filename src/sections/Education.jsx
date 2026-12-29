
import { motion } from 'framer-motion';
import { GraduationCap, School, Award, ArrowUpRight } from 'lucide-react';

const education = [
  {
    number: '01',
    level: 'UNDERGRADUATE',
    degree: 'Bachelor of Technology',
    stream: 'Information Technology',
    institution: 'Pillai College of Engineering',
    duration: 'August 2023 – Present',
    result: '9.02 / 10',
    icon: <GraduationCap size={22} />,
    current: true,
  },
  {
    number: '02',
    level: 'HIGHER SECONDARY',
    degree: 'Class XII',
    stream: 'CBSE Board',
    institution: 'DAV Public School',
    duration: 'April 2022 – March 2023',
    result: 'CBSE',
    icon: <School size={22} />,
    current: false,
  },
  {
    number: '03',
    level: 'SECONDARY',
    degree: 'Class X',
    stream: 'CBSE Board',
    institution: 'DAV Public School',
    duration: 'April 2020 – March 2021',
    result: 'CBSE',
    icon: <School size={22} />,
    current: false,
  },
];

function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="section-container">

        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>03 / EDUCATION</span>
          <span className="label-line"></span>
          <span>ACADEMIC BACKGROUND</span>
        </motion.div>

        <div className="education-heading">
          <h2>
            Education
          </h2>
        </div>

        <div className="education-timeline">
          {education.map((item, index) => (
            <motion.article
              className={`education-item ${item.current ? 'current-education' : ''}`}
              key={item.number}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="education-marker">
                {item.icon}
              </div>

              <div className="education-content">
                <div className="education-meta">
                  <span>{item.level}</span>
                  <span>{item.duration}</span>
                </div>

                <h3>{item.degree}</h3>
                <p className="education-stream">{item.stream}</p>
                <p className="education-institution">
                  {item.institution}
                </p>

                <div className="education-result">
                  <span>
                    {item.current ? <Award size={15} /> : <ArrowUpRight size={15} />}
                    {item.current ? 'CURRENT CGPA' : 'BOARD'}
                  </span>
                  <strong>{item.result}</strong>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;
