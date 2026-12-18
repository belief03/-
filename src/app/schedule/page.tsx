import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { EVENT_INFO, SCHEDULE_HIGHLIGHTS } from "@/data/event";

export const metadata: Metadata = {
  title: "プログラム",
  description: `${EVENT_INFO.title}の一日のプログラム。${EVENT_INFO.date}、時刻は予定です。`,
};

export default function SchedulePage() {
  return (
    <>
      <PageHeader
        eyebrow="Timetable"
        title="プログラム"
        lede="歌、ギター、ブース。屋内で過ごす一日です。時刻は予定です。"
        crumb="プログラム"
      />
      <div className="page-wrap">
        <ol className="day-flow">
          {SCHEDULE_HIGHLIGHTS.map((item) => (
            <li key={`${item.time}-${item.title}`}>
              <time className="time-badge" dateTime={item.time}>
                {item.time}
              </time>
              <div className="day-flow-body">
                <div className="day-flow-top">
                  <span className="stage-tag">{item.stage}</span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
