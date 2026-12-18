import type { Portrait } from "@/data/types";
import { MediaSlot } from "./MediaSlot";

export function ProfileCard({ person }: { person: Portrait }) {
  return (
    <article className="card">
      <MediaSlot image={person.image} label={person.name} />
      <div className="card-body">
        <p className="role">{person.role}</p>
        <h3>{person.name}</h3>
        {person.placeholder ? <p className="badge">調整中</p> : null}
        {person.summary ? <p>{person.summary}</p> : null}
      </div>
    </article>
  );
}
