import { SCHEDULE_HIGHLIGHTS } from "./event";
import type { ScheduleItem } from "./types";

export const schedule: ScheduleItem[] = SCHEDULE_HIGHLIGHTS.map((item) => ({
  id: `${item.time}-${item.title}`,
  timeLabel: item.time,
  title: item.title,
  detail: `${item.stage}／${item.detail}`,
  placeholder: false,
}));
