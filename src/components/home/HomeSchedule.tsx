import { ScheduleList } from "@/components/ScheduleList";
import { Section } from "@/components/Section";
import { schedule } from "@/data/schedule";

export function HomeSchedule() {
  return (
    <Section
      id="schedule"
      index="05"
      eyebrow="Schedule"
      title="タイムスケジュール"
      action={{ href: "/schedule", label: "一日の流れ" }}
    >
      <ScheduleList items={schedule} />
    </Section>
  );
}
