"use client";

import { useState } from "react";
import { EXHIBITORS_PREVIEW } from "@/data/event";

const filters = ["すべて", "FOOD", "CRAFT", "MARKET"] as const;

function categoryClass(category: string) {
  if (category === "FOOD") return "cat-badge cat-food";
  if (category === "CRAFT") return "cat-badge cat-craft";
  return "cat-badge cat-market";
}

export function ExhibitorFilter() {
  const [current, setCurrent] = useState<(typeof filters)[number]>("すべて");
  const items = EXHIBITORS_PREVIEW.filter(
    (booth) => current === "すべて" || booth.category === current,
  );

  return (
    <>
      <div className="filter-row" role="group" aria-label="出展カテゴリ">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={filter === current ? "filter-chip is-active" : "filter-chip"}
            aria-pressed={filter === current}
            onClick={() => setCurrent(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <ul className="preview-grid exhibitors-grid">
        {items.map((booth) => (
          <li key={booth.id}>
            <article className="preview-card">
              <div className="preview-body">
                <p className={categoryClass(booth.category)}>{booth.category}</p>
                <h3>{booth.name}</h3>
                <p>{booth.description}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
