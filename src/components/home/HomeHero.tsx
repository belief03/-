import Image from "next/image";
import heroImage from "@/images/hero.png";
import { site } from "@/data/site";

export function HomeHero() {
  return (
    <section className="hero" aria-labelledby="top-title">
      <h1 id="top-title" className="visually-hidden">
        {site.tagline}
      </h1>
      <Image
        src={heroImage}
        alt={`${site.name}のメインビジュアル。${site.dateLabel}、${site.venue.name}。`}
        priority
        sizes="100vw"
        className="hero-photo"
      />
    </section>
  );
}
