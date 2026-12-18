import { ARTISTS_PREVIEW } from "./event";
import type { Portrait } from "./types";

export const artists: Portrait[] = ARTISTS_PREVIEW.map((artist) => ({
  id: artist.id,
  name: artist.name,
  role: artist.role,
  summary: artist.comment,
  image: null,
  placeholder: false,
}));
