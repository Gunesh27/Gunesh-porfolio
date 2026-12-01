import { useRef } from 'react';
import { FaArrowDown, FaDownload, FaGithub, FaLinkedinIn, FaEnvelope, FaMapMarkerAlt, FaReact, FaJs, FaBootstrap } from 'react-icons/fa';
import profile from '../assets/profile.jpg';
import useTyped from '../hooks/useTyped';
import useMouseParallax from '../hooks/useMouseParallax';

/**
 * Hero: name, title, typed headline, call-to-actions and portrait.
 * The dotted grid behind the content lights up around the mouse pointer,
 * and the portrait and chips move at different depths (parallax).
 */
export default function Hero({ data }) {
  const heroRef = useRef(null);
  useMouseParallax(heroRef);
  const typed = useTyped(data.hero.typedWords);

  return (
    <section id="home" ref={heroRef} className="hero" aria-labelledby="hero-title">
      {/* Background layers */}
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__grid hero__grid--lit" aria-hidden="true" />
      <div className="hero__orb hero__orb--one" aria-hidden="true" />
      <div className="hero__orb hero__orb--two" aria-hidden="true" />

      <div className="container hero__container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-7 order-2 order-lg-1">
            <p className="hero__status">
              <span className="hero__status-dot" aria-hidden="true" />
              {data.hero.status}
            </p>

            <h1 id="hero-title" className="hero__name">
              {data.name}
            </h1>
            <p className="hero__title">{data.title}</p>

            {/* The typed text is decorative; screen readers get the static line. */}
            <p className="hero__typed" aria-hidden="true">
              I build <span className="hero__typed-text">{typed}</span>
              <span className="hero__caret" />
            </p>
            <p className="visually-hidden">I build responsive web apps, clean user interfaces and React.js projects.</p>

            <p className="hero__intro">{data.hero.intro}</p>

            <div className="hero__actions">
              <a href="#projects" className="btn-glow">
                View my projects
              </a>
              <a href="#contact" className="btn-glass">
                Get in touch
              </a>
              <a href={data.resumeUrl} className="hero__resume" download>
                <FaDownload aria-hidden="true" /> Download r&eacute;sum&eacute;
              </a>
            </div>

            <ul className="social-list hero__social">
              <li>
                <a href={data.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                  <FaGithub aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={data.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                  <FaLinkedinIn aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={`mailto:${data.email}`} aria-label="Send an email">
                  <FaEnvelope aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="col-lg-5 order-1 order-lg-2">
            <div className="hero__visual">
              <div className="hero__frame">
                <img
                  src={profile}
                  alt={`Portrait of ${data.name}`}
                  width="900"
                  height="1200"
                  decoding="async"
                />
              </div>

              <span className="hero__chip hero__chip--react" aria-hidden="true">
                <FaReact /> React.js
              </span>
              <span className="hero__chip hero__chip--js" aria-hidden="true">
                <FaJs /> JavaScript
              </span>
              <span className="hero__chip hero__chip--bs" aria-hidden="true">
                <FaBootstrap /> Bootstrap 5
              </span>
              <span className="hero__place" aria-hidden="true">
                <FaMapMarkerAlt /> {data.location}
              </span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to the about section">
        <FaArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}
