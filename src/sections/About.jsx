import { FaBriefcase, FaBullseye } from 'react-icons/fa';
import profile from '../assets/profile.jpg';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import GlowCard from '../components/GlowCard';

export default function About({ data }) {
  const { about, experience } = data;

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          id="about-title"
          title="About me"
          subtitle="A designer-minded developer who cares about details."
        />

        <div className="row gy-5 align-items-start">
          <div className="col-lg-4">
            <Reveal className="about__photo">
              <img src={profile} alt={`${data.name}, front end developer`} width="900" height="1200" loading="lazy" decoding="async" />
            </Reveal>
          </div>

          <div className="col-lg-8">
            <Reveal delay={80}>
              {about.paragraphs.map((text) => (
                <p key={text} className="about__text">
                  {text}
                </p>
              ))}
            </Reveal>

            <Reveal delay={120}>
              <GlowCard className="about__goal">
                <span className="icon-badge" aria-hidden="true">
                  <FaBullseye />
                </span>
                <div>
                  <h3 className="about__goal-title">Career goal</h3>
                  <p className="about__goal-text">{about.goal}</p>
                </div>
              </GlowCard>
            </Reveal>

            <Reveal delay={160}>
              <dl className="about__facts">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="about__fact">
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        {/* Work experience */}
        <div className="row gy-4 mt-1">
          <div className="col-lg-8">
            {experience.map((job) => (
              <Reveal key={job.role}>
                <GlowCard className="experience">
                  <div className="experience__head">
                    <span className="icon-badge" aria-hidden="true">
                      <FaBriefcase />
                    </span>
                    <div>
                      <h3 className="experience__role">{job.role}</h3>
                      <p className="experience__company">
                        {job.company}
                        {job.period && <span className="experience__period"> &middot; {job.period}</span>}
                      </p>
                    </div>
                  </div>
                  <ul className="experience__list">
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </GlowCard>
              </Reveal>
            ))}
          </div>

          <div className="col-lg-4">
            <Reveal delay={100}>
              <GlowCard className="interests">
                <h3 className="interests__title">Outside of work</h3>
                <ul className="chip-list">
                  {about.interests.map((interest) => (
                    <li key={interest} className="chip">
                      {interest}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
