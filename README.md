# Pakistan Jobs Alert — GitHub Pages Website

Live site: https://hasnainacadmeyspc2022-cpu.github.io/Paakistan-jobs-Alerts/

Static mirror of the Blogger blog **Pakistan Jobs Alert**
(https://pakistanjobsalert7.blogspot.com/) — latest verified government
jobs in Pakistan via NTS, OTS, PPSC, SPSC, STS and FPSC.

## What is on the site

- 132 verified, in-date job posts (checked against official sources on 2026-12-17;
  about 4,420 posts in total), plus the PM Youth Chromebook Scheme entry,
  each with title, department, total posts, testing service, last date and a
  link to the full post on the blog or the official apply portal.
- New on 2026-12-02: PSCA Police Communication Officer (294),
  Health Punjab Cardiac Surgery Units (345), PSCA contract posts (77 seats),
  Health Punjab BERC via NTS (23). New on 2026-12-03: KPPSC (176 posts),
  BERC Senior (26 posts); restored 2026-12-03: ASF (1,036 posts),
  Pakistan Railways (227), PIMS Islamabad (183), NADRA (13 categories).
- New on 2026-12-05: FBR Customs Balochistan Quota (57), ECP Khyber Pakhtunkhwa (53),
  Deputy Commissioner Sukkur (53), Revenue Department Makran (45), BFSA Quetta (47),
  MoST PM&E Cell (29); removed expired: Rescue 1122 Punjab (310),
  Pakistan Railways (227), Finance Division Debt Management Office (2).
- New on 2026-12-06: Daanish Schools teachers (104), CDA Capital Rescue (54),
  PKLI Filter Clinics (35), DC Mardan (21), CEASDC (18), District Council
  Panjgur (20); removed expired: Dolphin Force (790), ASF (1,036), NADRA
  (13 categories), PAA Director HR (1), BFSA Quetta (47), KSEW DGM (2),
  Daanish Schools MD (1).
- New on 2026-12-13 (catch-up sweep, 62 jobs added): University of Sargodha
  teaching (142), NSICT&R Lahore (125), BPSC Advertisement No. 10/2026 (102),
  COMSATS University (71), Punjab Kisan Bank (67), SPSC Advertisement
  No. 09/2026 (62), SPSC Assistant Engineers Advertisement No. 10/2026 (39),
  BASIP (34), PHSA via ETEA (32), PECTAA Lahore (30), SICHN centres in Sindh,
  NICVD Karachi (6); removed 40 expired entries (deadlines 7–13 Dec 2026,
  incl. PPSC Advertisement No. 13/2026 (225), PIMS Islamabad (183),
  BPSC Advertisement No. 05/2026 (150), Supreme Court 32-post ad).
- New on 2026-12-14: Bank of Punjab Relationship Officer (multiple posts),
  Minority Affairs Sindh Junior Clerk (6), SICHN Karachi centre posts.
- New on 2026-12-15: 22 Sindh-eligible jobs (government + private), incl. Sindh PHED
  Research Assistant (17), PHED Sanghar (13), SICHN Sujawal, IBA Karachi (2),
  First Women Bank (4), NBP officers, Ayub College of Dentistry (39), Army Technical
  Cadet Course, Legal Aid Society (7), Meezan Bank and MSF Karachi. 11 jobs that
  closed 14 Dec removed; ECP Sindh 51 last date corrected to 17 Dec 2026.
- 2026-12-17: 23 jobs that closed 15-16 Dec removed (incl. STS Agriculture Field
  Assistant 635, FDE Visiting Faculty 464, PSCA 294). No new jobs added today.
- New on 2026-12-17 (District Sanghar, 230 seats, original ad images on site):
  Irrigation Thar Division 74, DHO Sanghar 48, Provincial Highways Sanghar 47,
  Highways Division Sanghar 43, Civil Hospital Sanghar 13, Agriculture Extension 5.
- Search box and category filters (All / NTS / OTS / PPSC / SPSC / STS / FPSC).
  The FPSC filter now shows the FPSC 230-post advertisement (deadline 14 Dec 2026).
  Two posts (CM Punjab consultants, Daanish Schools MD) have no testing
  service, so they appear under "All" only.
- "Days left" badge on every card, computed from the last date.
- About and Contact sections, linking back to the blog.

## Files

- `index.html` — page structure (header, search/filters, job list, About/Contact)
- `style.css` — green Pakistani jobs styling, mobile-friendly
- `script.js` — job data + search/filter rendering

## How daily updates are added

1. Publish the new job on the Blogger blog first (official source only,
   deadline after today).
2. Add one entry to the `JOBS` array at the top of `script.js`
   (title, org, posts, service, location, deadline as `YYYY-MM-DD`,
   and the blog post URL). Keep the array sorted by deadline.
3. Remove entries whose last date has passed.
4. Commit and push — GitHub Pages updates automatically within a minute or two.

## Ads

No ad code is on the site yet. There are three clearly-marked empty ad slots
in `index.html` (`<!-- AD SLOT: ... -->` comments: top banner, in-feed
banner, footer banner). When an ad network is chosen, paste its code there.

## Deployment

GitHub Pages, served from the `main` branch of this repo
(Settings → Pages → Deploy from a branch → `main` / `/ (root)`).
