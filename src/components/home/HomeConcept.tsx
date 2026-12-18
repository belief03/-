import { conceptLead, conceptPoints } from "@/data/concept";
import { Section } from "@/components/Section";

export function HomeConcept() {
  return (
    <Section
      id="concept"
      index="02"
      eyebrow="Concept"
      title="奏でる人、つくる人、訪れる人。"
      lede={conceptLead}
      action={{ href: "/about", label: "考え方を読む" }}
    >
      <div className="good-grid">
        {conceptPoints.map((point) => (
          <article className="good-card" key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
