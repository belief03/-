import { ProfileCard } from "@/components/ProfileCard";
import { Section } from "@/components/Section";
import { exhibitors } from "@/data/exhibitors";

export function HomeExhibitors() {
  return (
    <Section
      id="exhibitors"
      index="04"
      eyebrow="Exhibitors"
      title="ブースは、別のイベントにしません。"
      lede="食べ物も、店も、体験も、演奏と同じ会場の中にあります。"
      tone="mountain"
      action={{ href: "/exhibitors", label: "出展者一覧" }}
    >
      <div className="card-grid">
        {exhibitors.slice(0, 4).map((person) => (
          <ProfileCard key={person.id} person={person} />
        ))}
      </div>
    </Section>
  );
}
