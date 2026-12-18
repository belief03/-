import { EXHIBITORS_PREVIEW } from "./event";
import type { Portrait } from "./types";

export const exhibitors: Portrait[] = EXHIBITORS_PREVIEW.map((booth) => ({
  id: booth.id,
  name: booth.name,
  role: booth.category,
  summary: booth.description,
  image: null,
  placeholder: false,
}));