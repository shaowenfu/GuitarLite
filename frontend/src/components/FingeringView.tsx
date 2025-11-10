import type { FingeringPattern } from "../data/songs";

type FingeringViewProps = {
  pattern: FingeringPattern;
};

function FingeringView({ pattern }: FingeringViewProps) {
  return (
    <section className="fingering-card" aria-labelledby="fingering-heading">
      <h3 id="fingering-heading">{pattern.name}</h3>
      <p className="muted">{pattern.description}</p>
      <img src={pattern.svg} alt={`${pattern.name} 示意`} loading="lazy" />
      <p className="muted">{pattern.tips}</p>
    </section>
  );
}

export default FingeringView;
