import { FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa';

export default function Footer({ data }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__text">
          &copy; {new Date().getFullYear()} {data.name}. Built with React and Bootstrap.
        </p>
        <ul className="social-list">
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
    </footer>
  );
}
