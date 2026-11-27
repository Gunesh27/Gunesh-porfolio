import SectionHeading from '../components/SectionHeading';
import GlowCard from '../components/GlowCard';
import Reveal from '../components/Reveal';
import useInView from '../hooks/useInView';

/** One skill card. The progress bar fills once the card is visible. */
function SkillCard({ skill, index }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const { Icon, name, level, color } = skill;

  return (
    <GlowCard
      ref={ref}
      className={`skill-card ${inView ? 'is-visible' : ''}`}
      style={{ '--skill-color': color, '--skill-delay': `${index * 70}ms` }}
    >
      <div className="skill-card__top">
        <span className="skill-card__icon" aria-hidden="true">
          <Icon />
        </span>
        <span className="skill-card__level">{level}%</span>
      </div>
      <h3 className="skill-card__name">{name}</h3>
      <div
        className="skill-card__track"
        role="progressbar"
        aria-label={`${name} proficiency`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={level}
      >
        <div className="skill-card__fill" style={{ '--level': `${level}%` }} />
      </div>
    </GlowCard>
  );
}

export default function Skills({ data }) {
  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          title="Skills"
          subtitle="The tools I use to design, build and ship responsive interfaces."
        />

        <div className="row g-4">
          {data.skills.map((skill, index) => (
            <div key={skill.name} className="col-6 col-md-4 col-xl-3">
              <SkillCard skill={skill} index={index} />
            </div>
          ))}
        </div>

        <Reveal className="soft-skills">
          <h3 className="soft-skills__title">How I work</h3>
          <ul className="chip-list">
            {data.softSkills.map((skill) => (
              <li key={skill} className="chip chip--accent">
                {skill}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
