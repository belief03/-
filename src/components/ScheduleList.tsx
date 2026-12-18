import type { ScheduleItem } from "@/data/types";

export function ScheduleList({ items }: { items: ScheduleItem[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.id}>
          <time>{item.timeLabel}</time>
          <div>
            <h3>{item.title}</h3>
            {item.detail ? <p>{item.detail}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
