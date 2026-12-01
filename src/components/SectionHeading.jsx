import Reveal from './Reveal';

/** Shared heading block used at the top of every section. */
export default function SectionHeading({ id, title, subtitle }) {
  return (
    <Reveal className="section-heading">
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </Reveal>
  );
}
