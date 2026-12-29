
import { motion } from 'framer-motion';

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  Code2,
  BriefcaseBusiness,
} from 'lucide-react';

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-grid"></div>
      <div className="hero-noise"></div>

      {/* LEFT CONTENT */}

      <div className="hero-content">

        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow-dot"></span>
          IT STUDENT
          <span className="eyebrow-divider">/</span>
          ASPIRING SOFTWARE DEVELOPER
        </motion.div>

        <motion.p
          className="hero-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          HELLO, I'M
        </motion.p>

        <div className="hero-heading">
          <motion.h1
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            PRAJAKTA<span>.</span>
          </motion.h1>
        </div>

        {/* PROFESSIONAL DESCRIPTION */}

        <motion.div
          className="hero-description"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <p>
            WEB & <span>FULL-STACK DEVELOPMENT</span>
          </p>

          <div className="hero-subtext">
            Final-year IT student building web applications
            and exploring full-stack technologies.
          </div>
        </motion.div>

        {/* ACTION BUTTONS */}

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <a href="#projects" className="button-primary">
            EXPLORE MY WORK
            <ArrowRight size={17} />
          </a>

          <a
            href="/resume.pdf"
            download
            className="button-secondary"
          >
            DOWNLOAD RESUME
            <Download size={16} />
          </a>
        </motion.div>

      </div>

      {/* PURPLE ABSTRACT ORB */}

      <motion.div
        className="orb-container"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.3, delay: 0.3 }}
        aria-hidden="true"
      >
        <div className="orb-glow"></div>

        <div className="orb">
          <div className="orb-highlight"></div>
          <div className="orb-ring orb-ring-one"></div>
          <div className="orb-ring orb-ring-two"></div>
        </div>

        <div className="orb-caption">
          SOFTWARE / TECHNOLOGY
        </div>
      </motion.div>

      {/* BOTTOM SOCIAL LINKS — OUTSIDE HERO CONTENT */}

      <motion.div
        className="hero-bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="hero-socials">

          <a
            href="https://github.com/Prajakta0811"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Code2 size={17} />
            <span>GITHUB</span>
            <ArrowUpRight size={12} />
          </a>

          <a
            href="https://linkedin.com/in/prajakta-pattanaik-325b64361"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <BriefcaseBusiness size={17} />
            <span>LINKEDIN</span>
            <ArrowUpRight size={12} />
          </a>

        </div>

        <a href="#about" className="scroll-indicator">
          SCROLL TO EXPLORE
          <ArrowDown size={16} />
        </a>

      </motion.div>

      {/* PAGE INDEX */}

      <div className="hero-index">
        <span>01</span> / 06
      </div>

    </section>
  );
}

export default Hero;
