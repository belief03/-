import { ProfileCard } from "@/components/ProfileCard";
import { Section } from "@/components/Section";
import { artists } from "@/data/artists";

export function HomeArtists() {
  return (
    <Section
      id="artists"
      index="03"
      eyebrow="Artists"
      title="聴く人が、この祭りの真ん中です。"
      action={{ href: "/artists", label: "出演者一覧" }}
    >
      <div className="card-grid">
        {artists.slice(0, 4).map((person) => (
          <ProfileCard key={person.id} person={person} />
        ))}
      </div>
    </Section>
  );
}
