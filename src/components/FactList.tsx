import type { ReactNode } from "react";

export function FactList({
  items,
}: {
  items: { term: string; detail: ReactNode }[];
}) {
  return (
    <dl className="facts">
      {items.map((item) => (
        <div key={item.term}>
          <dt>{item.term}</dt>
          <dd>{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
