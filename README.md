# The Prepared House — website

Your Claude Design pages, built as an Astro site. It runs on your computer first,
then goes live on Vercel at **thepreparedhouse.es**.

## 1. Run it on your computer

You need Node.js 20 or newer (`node -v` to check).

```bash
cd the-prepared-house
npm install
npm run dev
```

Open http://localhost:4321. The page reloads by itself when you save a file.

`npm run build` makes the finished site in `dist/`; `npm run preview` shows that build.

## 2. Where everything lives

| What | File or folder |
| --- | --- |
| Service times, YouTube, WhatsApp, prayer meeting, bio, beliefs, form addresses | `src/data/site.json` |
| Teachings (one file each) | `src/content/teachings/` |
| The 50 Start Here lessons | `src/content/lessons/lesson-01.md` … `lesson-50.md` |
| Weekly Bible reading (one file per week) | `src/content/readings/` |
| Answered questions | `src/content/answers/` |
| Pages (layout of each page) | `src/pages/` |
| Colours, type, spacing (from the designs) | `src/styles/design.css` (+ small additions in `site.css`) |
| Photos and PDFs | `public/uploads/` (link them as `/uploads/name.pdf`) |
| Copy-and-fill templates | `templates/` |

## 3. Adding content each week

**New teaching:** copy `templates/new-teaching.md` into `src/content/teachings/`,
name it `YYYY-MM-DD-short-title.md` (e.g. `2026-12-27-cts-02-bartimaeus.md`), fill it in.
The YouTube field takes the normal video link. The newest teaching shows on the home page
and in Past services automatically.

**New week of Bible reading:** copy `templates/new-reading.md` into `src/content/readings/`.
The newest week shows on the home page and Bible Reading page.

**Finishing a lesson:** open `src/content/lessons/lesson-02.md`, fill the fields, write the
teaching under the `---`, and set `published: true`. Until then the lesson shows "Coming soon".
Put verse numbers in the passage like `[1] text [2] text`.

**Answered question:** copy `templates/new-answer.md` into `src/content/answers/`.

Then save, check it at localhost, and push to GitHub. Vercel puts it live in about a minute.

Writing rules for the files: keep the `---` lines; put text in "quotes" if it contains a
colon; leave an empty line between paragraphs; `## ` starts a heading.

**Prefer forms to files?** The repo includes `.pages.yml` for Pages CMS (free). Sign in at
app.pagescms.org with GitHub, choose this repo, and you get an editor for teachings, lessons,
readings, answers and settings. Each save goes to GitHub and Vercel publishes it.

## 4. Put it on GitHub

```bash
git init
git add .
git commit -m "The Prepared House website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/the-prepared-house.git
git push -u origin main
```

(Create the empty repository on github.com first, without a README.)

## 5. Deploy on Vercel

1. vercel.com → **Add New… → Project** → import the GitHub repo.
2. Vercel detects **Astro**. Leave the settings as they are (build `npm run build`, output `dist`).
3. **Deploy**. You get a `….vercel.app` address to check everything.

Every `git push` to `main` updates the live site.

## 6. Connect thepreparedhouse.es

1. Buy `thepreparedhouse.es` at a registrar that sells .es (for example DonDominio, Dinahosting
   or Namecheap). You can also buy it inside Vercel (Domains) if .es is offered there.
2. In Vercel: Project → **Settings → Domains** → add `thepreparedhouse.es` and `www.thepreparedhouse.es`.
3. Vercel shows the DNS records to add at your registrar (an A record for the bare domain and a
   CNAME for www), or lets you switch the registrar's nameservers to Vercel. Do one of the two.
4. Wait for the green tick (minutes to a few hours). HTTPS is automatic.

**Email like info@thepreparedhouse.es:** most registrars include free email forwarding to your
Gmail; turn it on in the registrar's panel. ImprovMX (free) is an alternative.
Then put the address in `contact_email` in `site.json`.

## 7. Connect the forms (free)

**Prayer requests and questions:** create a form at formspree.io (free plan), copy its address
(looks like `https://formspree.io/f/abcdwxyz`) into `form_endpoint` in `site.json`.
Submissions arrive in your email. Until this is set, the forms say they are not connected yet.

**Newsletter:** create an account at buttondown.com, then put
`https://buttondown.com/api/emails/embed-subscribe/YOUR-USERNAME` in `newsletter_action`.
Subscribers are tagged `english` or `espanol` (and `lessons` from the Start Here form),
so you can send each group its own email. Another newsletter service works too if it accepts
a plain form post with an `email` field.

## 8. Still to fill in

- Service times in `site.json` (currently Saturday 10:00, Sunday 09:00 — check them)
- `youtube_channel` and `youtube_live_id` (your channel ID starts with `UC`; YouTube Studio →
  Settings → Channel → Advanced shows it). The Live page player uses it.
- Prayer meeting date, time, platform and link
- WhatsApp community link, contact email
- Pastor photo (`public/uploads/…` then `pastor_photo: "/uploads/photo.jpg"`) and the two bio paragraphs
- The eight "Beliefs in brief" statements
- YouTube links for lesson 1 and CTS 01
- The sample Bible reading (week of 30 November) — replace with this week's
- Spanish pages: only the Spanish home page (`/es/`) exists so far

## 9. What happens on its own

- Next Saturday/Sunday dates and "Add to calendar" files are worked out in the visitor's browser.
- Light or dark follows the visitor's phone/computer setting; the moon button switches it.
- Start Here progress ("3 of 50", "Mark lesson done") is saved on the visitor's device.
- YouTube players load only when someone presses play (faster pages, no tracking before then).
