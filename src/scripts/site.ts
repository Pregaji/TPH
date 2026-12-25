// Menu, theme, video, forms, service dates. Everything degrades gracefully.
const $$ = (s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<HTMLElement>(s));
const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch {} },
};

// mobile menu
const menuBtn = document.querySelector<HTMLButtonElement>("[data-menu]");
const drawer = document.getElementById("drawer");
menuBtn?.addEventListener("click", () => {
  const open = drawer!.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
drawer?.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) drawer.classList.remove("open"); });

// theme toggle
$$("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => {
  const root = document.getElementById("tph")!;
  const dark = root.classList.toggle("dark");
  document.body.classList.toggle("is-dark", dark);
  store.set("tph-theme", dark ? "dark" : "light");
}));

// YouTube: load the player only when someone presses play (privacy + speed)
$$("[data-yt]").forEach((el) => el.addEventListener("click", () => {
  const id = el.dataset.yt!;
  const live = el.dataset.live === "1";
  const src = live
    ? `https://www.youtube-nocookie.com/embed/live_stream?channel=${id}&autoplay=1`
    : `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  const f = document.createElement("iframe");
  f.src = src; f.title = el.getAttribute("aria-label") || "Video";
  f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
  f.allowFullscreen = true;
  const box = document.createElement("div");
  box.className = "video"; box.appendChild(f);
  el.replaceWith(box);
}));

// share buttons
$$("[data-share]").forEach((b) => b.addEventListener("click", async () => {
  const data = { title: document.title, url: location.href };
  try {
    if (navigator.share) await navigator.share(data);
    else { await navigator.clipboard.writeText(location.href); b.textContent = "Link copied"; }
  } catch {}
}));

// forms (prayer, ask) post to the form service set in Site settings
$$("form[data-form]").forEach((form) => {
  const f = form as HTMLFormElement;
  const status = f.querySelector<HTMLElement>(".fstatus");
  f.addEventListener("submit", async (e) => {
    const endpoint = f.dataset.endpoint;
    if (f.dataset.form === "newsletter") {
      if (!endpoint) { e.preventDefault(); show("The newsletter is not connected yet. Please check back soon.", false); }
      return; // newsletter posts normally to the email service (opens its confirmation page)
    }
    e.preventDefault();
    if (!endpoint) { show("This form is not connected yet. Please check back soon.", false); return; }
    const btn = f.querySelector<HTMLButtonElement>("button[type=submit]");
    btn && (btn.disabled = true);
    try {
      const r = await fetch(endpoint, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      f.reset(); show(f.dataset.ok || "Thank you. It has been sent.", true);
    } catch { show("Sorry, it did not send. Please try again in a moment.", false); }
    btn && (btn.disabled = false);
  });
  function show(msg: string, ok: boolean) {
    if (!status) return alert(msg);
    status.textContent = msg; status.className = "fstatus " + (ok ? "ok" : "err");
  }
});

// next Saturday / Sunday dates and calendar files
function nextDay(dow: number, hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const now = new Date(); const d = new Date(now);
  d.setHours(h || 0, m || 0, 0, 0);
  let add = (dow - now.getDay() + 7) % 7;
  if (add === 0 && now.getTime() > d.getTime() + 2 * 3600e3) add = 7;
  d.setDate(d.getDate() + add);
  return d;
}
const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(document.documentElement.lang === "es" ? "es-ES" : "en-GB", o);
$$("[data-next]").forEach((el) => {
  const [dow, time, style] = el.dataset.next!.split("|");
  const d = nextDay(Number(dow), time);
  el.textContent = style === "short" ? fmt(d, { day: "numeric", month: "long" }) : fmt(d, { day: "numeric", month: "long", year: "numeric" });
});
$$("[data-ics]").forEach((a) => {
  const [dow, start, end, title] = a.dataset.ics!.split("|");
  const s = nextDay(Number(dow), start); const e = nextDay(Number(dow), end || start);
  if (e <= s) e.setTime(s.getTime() + 90 * 60e3);
  const pad = (n: number) => String(n).padStart(2, "0");
  const z = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const day = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"][Number(dow)];
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//The Prepared House//EN", "BEGIN:VEVENT",
    `UID:tph-${dow}@thepreparedhouse.es`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
    `DTSTART;TZID=Europe/Madrid:${z(s)}`, `DTEND;TZID=Europe/Madrid:${z(e)}`,
    `RRULE:FREQ=WEEKLY;BYDAY=${day}`, `SUMMARY:${title}`, `URL:${location.origin}/live/`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  a.setAttribute("href", "data:text/calendar;charset=utf-8," + encodeURIComponent(ics));
  a.setAttribute("download", "the-prepared-house.ics");
});
