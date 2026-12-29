
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Lightbulb, Layers3 } from 'lucide-react';


function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-container">

        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>01 / ABOUT ME</span>
          <span className="label-line"></span>
          <span>GET TO KNOW ME</span>
        </motion.div>

        <div className="about-layout">

          <motion.div
            className="about-heading"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="about-small-heading">A LITTLE INTRODUCTION</p>

            <h2>
              About Me
            </h2>

            <div className="about-decoration">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </motion.div>

          <motion.div
            className="about-description"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="about-lead">
              I'm Prajakta Pattanaik, a final-year
              Information Technology student with an
              interest in software and full-stack development.
            </p>

            <p>
              I have experience developing web applications
              through internships and personal projects,
              working with technologies across frontend,
              backend and databases.
            </p>

            <p>
              Currently exploring new technologies and
              building practical solutions through code.
            </p>

            <a href="#projects" className="about-link">
              EXPLORE MY PROJECTS
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>


      </div>
    </section>
  );
}

export default About;
