import { getCollection } from "astro:content";
export const fmtDate = (d: Date, o: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }, l = "en-GB") =>
  d.toLocaleDateString(l, { ...o, timeZone: "UTC" });
export async function teachings() {
  return (await getCollection("teachings", (t) => !t.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
}
export async function lessons() {
  return (await getCollection("lessons")).sort((a, b) => a.data.number - b.data.number);
}
export async function readings() {
  return (await getCollection("readings")).sort((a, b) => +b.data.week_start - +a.data.week_start);
}
export async function answers() {
  return (await getCollection("answers")).sort((a, b) => +b.data.date - +a.data.date);
}
export const teachingUrl = (id: string) => `/teachings/${id.replace(/^\d{4}-\d{2}-\d{2}-/, "")}/`;
export const lessonUrl = (n: number) => `/lessons/${n}/`;
export const teachingTitle = (t: { episode: string; title: string }) => (t.episode ? `${t.episode} – ${t.title}` : t.title);
