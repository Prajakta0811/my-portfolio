
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    number: '01',
    name: 'ExpenseLens',
    category: 'PERSONAL PROJECT',
    status: 'COMPLETED',
    description:
      'An expense tracking application designed to simplify personal finance management.',
    technologies: ['Next.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma'],
  },
  {
    number: '02',
    name: 'FlickSync',
    category: 'PERSONAL PROJECT',
    status: 'IN PROGRESS',
    description:
      'A collaborative movie discovery platform where friends vote until everyone finds a movie match.',
    technologies: ['React', 'TMDB API', 'Firebase'],
  },
  {
    number: '03',
    name: 'Nexora',
    category: 'INTERNSHIP PROJECT',
    status: 'IN PROGRESS',
    description:
      'A professional networking platform connecting students, graduates and professionals.',
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
    ],
  },
];

const otherProjects = [
  {
    name: 'CollegeHub',
    description:
      'A platform for discovering IT and Management colleges across India.',
  },
  {
    name: 'ClosetGenius',
    description:
      'A project focused on simplifying outfit planning and wardrobe management.',
  },
  {
    name: 'Adopet',
    description:
      'A platform designed to connect animals in need with potential adopters.',
  },
];

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-container">

        <div className="section-label">
          <span>05 / SELECTED WORK</span>
          <span className="label-line"></span>
          <span>PROJECTS</span>
        </div>

        <div className="projects-heading">
        <h2>
            Projects.
        </h2>
        </div>

        {/* HIGHLIGHTED PROJECTS */}

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <span className="project-number">
                {project.number}
              </span>

              <div className="project-main">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span
                    className={
                      project.status === 'COMPLETED'
                        ? 'project-status status-completed'
                        : 'project-status status-progress'
                    }
                  >
                    {project.status}
                  </span>
                </div>

                <h3>{project.name}<span>.</span></h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <ArrowUpRight
                className="project-arrow"
                size={20}
              />
            </motion.article>
          ))}
        </div>

        {/* ADDITIONAL PROJECTS */}

        <div className="other-projects">
          <div className="other-projects-heading">
            <span className="other-projects-label">
              MORE WORK
            </span>
            <h3>Other Projects.</h3>
          </div>

          <div className="other-projects-list">
            {otherProjects.map((project, index) => (
              <motion.div
                className="other-project-item"
                key={project.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <span className="other-project-number">
                  0{index + 4}
                </span>

                <div className="other-project-content">
                  <h4>{project.name}</h4>
                  <p>{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;
