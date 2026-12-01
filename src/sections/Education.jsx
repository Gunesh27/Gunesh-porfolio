import { FaCertificate, FaGraduationCap, FaTrophy } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlowCard from '../components/GlowCard';
import Reveal from '../components/Reveal';

export default function Education({ data }) {
  return (
    <section id="education" className="section section--alt" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading
          id="education-title"
          title="Education"
          subtitle="Formal studies, courses and the workshops that shaped how I learn."
        />

        <ol className="timeline">
          {data.education.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 100} className="timeline__item">
              <span className="timeline__period">{item.period}</span>
              <span className="timeline__marker" aria-hidden="true">
                {index === 0 ? <FaCertificate /> : <FaGraduationCap />}
              </span>
              <GlowCard className="timeline__card">
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__place">{item.place}</p>
                <p className="timeline__detail">{item.detail}</p>
              </GlowCard>
            </Reveal>
          ))}
        </ol>

        <h3 className="subheading">Workshops and hackathons</h3>
        <div className="row g-4">
          {data.achievements.map((item, index) => (
            <Reveal key={item.title} delay={index * 90} className="col-md-4">
              <GlowCard className="achievement">
                <span className="icon-badge" aria-hidden="true">
                  <FaTrophy />
                </span>
                <h4 className="achievement__title">{item.title}</h4>
                <p className="achievement__text">{item.detail}</p>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
