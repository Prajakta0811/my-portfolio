
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Mail,
  Code2,
  BriefcaseBusiness,
} from 'lucide-react';

const socials = [
  {
    name: 'GitHub',
    icon: Code2,
    link: 'https://github.com/Prajakta0811',
  },
  {
    name: 'LinkedIn',
    icon: BriefcaseBusiness,
    link: 'https://linkedin.com/in/prajakta-pattanaik-325b64361',
  },
];

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-container">

        <div className="section-label">
          <span>06 / CONTACT</span>
          <div className="section-label-line"></div>
          <span>GET IN TOUCH</span>
        </div>

        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="contact-eyebrow">
        OPEN TO LEARNING & NEW OPPORTUNITIES
        </p>

        <h2>
        Let's <span>Connect.</span>
        </h2>

        <p className="contact-description">
        I'm a final-year IT student eager to learn, build real-world
        projects and begin my journey in the software industry.
        I'm open to internships, entry-level opportunities and
        collaborations where I can grow and contribute.
        </p>

          <a
            href="mailto:ppattanaik234@gmail.com"
            className="contact-email-button"
          >
            <Mail size={18} />
            Get in touch
            <ArrowUpRight size={18} />
          </a>
          <div className="contact-visual">
            <img
              src="/images/contact-sculpture.png"
              alt="Abstract lavender glass sculpture"
            />
          </div>
        </motion.div>

        <div className="contact-bottom">
          <div className="contact-socials">
            {socials.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  key={social.name}
                  aria-label={social.name}
                >
                  <Icon size={17} />
                  {social.name}
                  <ArrowUpRight size={13} />
                </a>
              );
            })}
          </div>

          <p>DESIGNED & BUILT WITH REACT</p>
        </div>

        <footer className="portfolio-footer">
          <span>© 2026 PRAJAKTA PATTANAIK</span>
          <a href="#home">BACK TO TOP ↑</a>
        </footer>

      </div>
    </section>
  );
}

export default Contact;
