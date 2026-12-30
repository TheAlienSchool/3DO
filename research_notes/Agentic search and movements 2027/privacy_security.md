# Privacy, data security and contact practice for a one-person public-interest site (state as of 30 December 2026)

**How to read these notes**
- Information, not legal advice. **[LAWYER]** marks points that need one.
- **Verification limit:** this session's network blocked direct page fetches (supabase.com, ftc.gov, oag.ca.gov, leg.wa.gov, hklaw.com, whitecase.com, upguard.com all failed). Except for the Supabase documentation (read in full through Supabase's docs connector) and the project's own files, findings come from search-engine extracts of the cited pages. Check any statute wording at the link before quoting it.
- **[BK]** = background knowledge, not confirmed in this session. Kept only in Inferences or Gaps.

## 1. Which laws actually apply at this size

### Takeaway
Almost none of the big US state privacy laws reach a tiny site run by one person with no revenue and no data sales. The realistic duties are: be truthful (the site's own privacy promises are enforceable), post a clear privacy notice, follow email rules, secure what is collected, and treat GDPR/UK GDPR as the drafting standard because visitors are worldwide and pledges may be invited from Europe. The one US law without a size floor that a rest/wellness site could stray into is Washington's My Health My Data Act, and only if it collects health-revealing data.

### Cited Findings

**Quick table**

| Law | Reaches this site? | Why |
|---|---|---|
| CCPA/CPRA | No, on the known facts | Revenue line is $28,488,750 from 1 Jan 2027; also volume/data-sale tests |
| State comprehensive laws (incl. OK, LA from 1 Jan 2027; AL 1 May 2027; VT 1 Jan 2028) | Very unlikely | Consumer-count or revenue thresholds; TX/NE exempt small businesses except for selling sensitive data |
| CalOPPA | Arguably not (law says "commercial" site), but comply anyway | No size threshold; easy to meet |
| COPPA | Not if general audience and no knowing collection from under-13s | Applies to child-directed or actual-knowledge operators |
| CAN-SPAM | Yes for commercial email; follow it for all email | No nonprofit exemption |
| WA My Health My Data Act | Only if health-revealing data is collected | No size exemption, no nonprofit exemption |
| GDPR / UK GDPR | Mere accessibility: no. Inviting EU/UK pledges, venues: plausibly yes | Article 3(2) targeting test |

**California**
- CCPA revenue threshold rises from $26,625,000 to $28,488,750 on 1 January 2027 (CalPrivacy announcement, 8 December 2026) — [Hunton](https://www.hunton.com/privacy-and-cybersecurity-law-blog/calprivacy-announces-2027-inflation-adjustments-to-ccpa-monetary-thresholds-fine-and-penalty-amounts)
- 2027 CCPA fines rise to $2,849 and $8,547 — [Captain Compliance](https://captaincompliance.com/education/ccpa-penalty-amounts-2027-cpi-adjustment-calprivacy/)
- CalOPPA (Bus. & Prof. Code § 22575) covers operators of *commercial* websites or online services that collect personally identifiable information from California consumers; the policy must be conspicuously posted — [FindLaw](https://codes.findlaw.com/ca/business-and-professions-code/bpc-sect-22575/)
- CalOPPA contents include: categories collected and shared, any review process, how material changes are notified, the effective date, whether third parties may collect activity across sites, and how Do Not Track signals are handled (the last where the operator does cross-site tracking) — [Casemine](https://www.casemine.com/act/us/63f5fcbb0c0d07237dae586c), [Justia, 2013 text](https://law.justia.com/codes/california/2013/code-bpc/division-8/chapter-22/section-22575/)
- A homepage link containing the word "privacy" is an accepted way to post it — [Federal Desk Book](https://federaldeskbook.com/states/california/business-and-professions-code/chapter-22.html)

**Other states, 2027 changes**
- Louisiana (SB 386, Act 502) and Oklahoma (SB 546) take effect 1 January 2027; Alabama 1 May 2027 — [Captain Compliance](https://captaincompliance.com/education/oklahoma-louisiana-alabama-privacy-laws-2027-comparison/), [Mirick](https://www.miricklaw.com/ringing-in-2027-louisiana-and-oklahoma-privacy-laws-take-effect-january-1/). Vermont follows 1 January 2028 — [Morgan Lewis](https://www.morganlewis.com/pubs/2026/07/new-us-state-consumer-privacy-laws-what-businesses-should-know)
- Oklahoma: 100,000 consumers, or 25,000 plus more than 50% of gross revenue from selling personal data. Louisiana: over $25 million revenue, or data on 75,000 consumers/households/devices, or half of revenue from selling data — [Wiley](https://www.wiley.law/alert-State-Privacy-Patchwork-Expands-Again-Preparing-for-2027), [Transcend](https://transcend.io/blog/state-privacy-laws-2027), [Morgan Lewis](https://www.morganlewis.com/pubs/2026/07/new-us-state-consumer-privacy-laws-what-businesses-should-know)
- Nonprofits: Morgan Lewis says Alabama, Louisiana and Oklahoma generally exempt them; [American Default](https://americandefault.org/help/laws/topics/consumer-privacy-laws/) says Louisiana has no general nonprofit exemption. **Conflict unresolved.** Alabama's covers only nonprofits with fewer than 100 employees (Morgan Lewis). An individual is not a nonprofit entity in any case.
- Delaware's thresholds drop on 1 January 2027 from 35,000 (or 10,000 plus 20% of revenue from sales) to 10,000 and 5,000. It has only narrow nonprofit exemptions — [American Default](https://americandefault.org/help/laws/topics/consumer-privacy-laws/). This is the lowest-count state in these findings and the one to watch if pledges become large.
- About 24 states now have comprehensive privacy laws — [Transcend](https://transcend.io/blog/state-privacy-laws-2027) (one of several search results; exact page attribution unconfirmed)
- Texas exempts SBA-defined small businesses, but they still may not sell sensitive personal data without consent — [Texas Attorney General](https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/consumer-privacy-rights/texas-data-privacy-and-security-act). Nebraska is the same — [Byte Back](https://www.bytebacklaw.com/2024/04/nebraska-legislature-passes-consumer-data-privacy-bill/)

**Washington My Health My Data Act (MHMDA)**
- "Consumer health data" is personal information linked or reasonably linkable to a consumer that identifies past, present or future physical or mental health status; it also lists biometric data and data identifying someone seeking health care services — [RCW 19.373.010](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373.010)
- A "regulated entity" is a legal entity that conducts business in Washington or produces/provides products or services targeted to Washington consumers, and determines the purpose and means of handling consumer health data — [RCW 19.373.010](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373.010) (wording partly from secondary summaries)
- No nonprofit exemption — [Kirkland](https://www.kirkland.com/publications/kirkland-alert/2023/05/washingtons-my-health-my-data-act). "Small business" status (under 100,000 consumers) changed only the compliance date — [Orrick](https://www.orrick.com/en/Insights/2023/05/6-Things-to-Know-About-Washingtons-My-Health-My-Data-Law)
- If it applies, a *separate* consumer health data privacy policy needs its own homepage link and may not contain extra material — [Washington Attorney General](https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy)

**Children**
- Amended COPPA Rule took effect 23 June 2025; compliance deadline was 22 April 2026, so it is fully in force. It covers operators directed to under-13s or with actual knowledge they collect from them — [Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule), [Davis Polk](https://www.davispolk.com/insights/client-update/ftc-prioritizes-coppa-enforcement-new-compliance-obligations-take-effect), [Finnegan](https://www.finnegan.com/en/insights/articles/coppas-amended-rule-is-now-in-full-effect-what-operators-need-to-know.html)
- COPPA covers commercial sites, not nonprofits outside FTC Act Section 5, though the FTC encourages those nonprofits to post policies and give the same protections — [FTC FAQ, archived copy](https://ago.vermont.gov/wp-content/uploads/2018/02/FTC-Complying-with-COPPA_-Frequently-Asked-Questions.pdf)

**Email (CAN-SPAM)**
- No prior consent required, but commercial email needs accurate headers, an honest subject line, a valid physical postal address and a working opt-out honoured within 10 business days (opt-out must work for at least 30 days) — [Adaptive Security summary of FTC rules](https://www.adaptivesecurity.com/blog/can-spam-act-requirements)
- Penalty cited as up to $53,088 per email for 2026 — [Adaptive Security](https://www.adaptivesecurity.com/blog/email-compliance-penalties). No 2027 figure found.
- Nonprofits are not exempt when promoting products, services or ticketed events; purely informational or fundraising mail generally falls outside, based on primary purpose — [search synthesis incl. AI Tools Bakery](https://aitoolsbakery.com/blog/donor-communication-plan/) (weak source; the reading matches the primary-purpose test)

**GDPR and UK GDPR**
- A site merely being accessible in the EU, or listing an email address, is not enough to show targeting — [EDPB Guidelines 3/2018, quoting Recital 23](https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf). Currency, language and delivery areas are weighed. The test is location in the EU, not nationality.
- If Article 3(2) does apply, a non-EU controller must appoint an EU representative unless processing is occasional, involves no large-scale special-category data, and is unlikely to result in a risk to people — [EDPB Guidelines 3/2018](https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf)
- UK: since 19 June 2026, controllers must have a data-protection complaints process and acknowledge complaints within 30 days (Data (Use and Access) Act 2025, new s.164A DPA 2018). The ICO says there are no exemptions — [Mishcon](https://www.mishcon.com/news/is-your-data-protection-complaints-process-ready-for-19-june-2026), [Michelmores](https://www.michelmores.com/commercial-litigation-insight/ico-guidance-explained-the-new-data-protection-complaints-regime-from-june-2026/), [ICO](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/05/one-month-to-go-what-businesses-need-to-know-to-meet-new-data-law)
- EU reform is **not law yet.** The Council agreed its position on the GDPR/cookie "Digital Omnibus" on 21 October 2026, keeping the current definition of personal data; it awaits Parliament's position. Leaders aim to finish by the end of 2027 — [European Parliament legislative train](https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package), [IAPP](https://iapp.org/news/a/eu-member-states-finalize-digital-omnibus-negotiating-stance), [Lewis Silkin](https://www.lewissilkin.com/insights/2026/11/09/digital-rulebook-simplification-of-eu-data-protection-and-cyber-rules-102o7e4?page=947)
- EU–US Data Privacy Framework remains valid; an appeal (C-703/25 P, Latombe) is pending with no judgment or opinion found — [European MarTech](https://europeanmartech.eu/blog/eu-us-data-privacy-framework-2026-status), [DataGuidance](https://www.dataguidance.com/news/eu-cjeu-admits-microsoft-intervener-appeal-concerning)

**Breach notification**
- Every state has its own law; many count an email address *plus password* as personal information, and typical wording covers any person who owns or maintains such computerized data — [Mintz matrix, January 2026](https://www.mintz.com/sites/default/files/media/documents/2026-01-22/Mintz%20Matrix-State-Data-Breach-Matrix_AS-OF-JAN-22-2026.pdf), [Foley chart](https://foley.com/wp-content/uploads/2023/12/23.45248-Data-Breach-Chart-12.01.23.pdf)

### Inferences
- **Does rest or wellness content trigger MHMDA?** Reading pages about rest, or breathing with a random id, does not on its face identify anyone's health status. Risk appears if the site stores a name or email *with* burnout, sleep, anxiety, grief, disability, "why I need rest" or "practice intentions" text. Safest rule: **never ask why someone needs rest**, avoid free-text fields on the pledge, and tell people not to send health details. Whether an unincorporated individual counts as a "legal entity" is **[LAWYER]**. So is any plan to collect wellbeing data.
- **Access needs are health-adjacent.** "I use a wheelchair" is disability information. Handle those requests by email, use them only for that request, delete them after the event.
- **GDPR trigger points:** a global calendar that names EU cities, venue applications from EU venues, or invitations aimed at EU residents all move the site toward "offering services" in the EU even if free. Before pledges open to Europe, decide deliberately: (a) meet GDPR in practice and get advice on a representative, or (b) do not target Europe. **[LAWYER]**
- The "purely personal or household activity" exemption is unlikely to cover a public campaign site. [BK] **[LAWYER]**
- FTC Act Section 5 punishes deceptive privacy promises whatever a site's size, if the activity is commercial. [BK] The practical lesson: every sentence in the notice must be literally true.
- Ticketed events, merchandise, paid venue listings or sponsorship would make the project look commercial, bringing CalOPPA and CAN-SPAM squarely in.
- A free pledge confirmation is probably transactional, but recruitment and event-promotion mail may be commercial. Simplest: give every non-confirmation email a postal address (a P.O. box or commercial mailbox protects a home address) and one-click unsubscribe.
- Even a pledge list with only names and emails, though below many breach-law definitions, should be treated as notifiable in the site's own promise.
- GDPR 72-hour notice to a regulator for risky breaches [BK].

### Gaps
- Whether Louisiana's law exempts nonprofits: sources conflict; read Act 502.
- No source addressed sole individuals under Texas/Nebraska SBA tests, or MHMDA's "legal entity" wording.
- Charity soft opt-in and higher PECR fines under the UK Act: searched, not confirmed.
- Children's design-code and app-store age laws in the states were not researched.
- Canada (CASL), Australia, Brazil and others were not researched. Relevant because the calendar is global; CASL is stricter than CAN-SPAM on consent [BK]. **[LAWYER]** before mass email outside the US.

## 2. What the privacy notice must say

### Takeaway
Use the ICO/GDPR contents list as the skeleton. Be specific about four things: the host sees IP addresses, Google sees IP addresses while fonts load from Google, Supabase sees IP addresses to run live presence, and AI systems may read public pages. The cheapest privacy improvement available is to self-host the font so the Google paragraph disappears.

### Cited Findings

**Required contents**
- Name and contact details, why data is processed, lawful basis, who it is shared with, how long it is kept (or how that is decided), rights, and how to complain — [ICO small organisations checklist](https://ico.org.uk/for-organisations/advice-for-small-organisations/checklists/are-you-transparent-about-how-you-use-peoples-data/), [ICO: what privacy information to provide](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/)
- Tell people at the time of collection; say consent can be withdrawn; tell them before any new use; keep the notice under review. A layered format (short notice, detail below) is accepted — [ICO right to be informed](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/)
- Add from CalOPPA: effective date, how changes are announced, third-party collection, Do Not Track response (sources in section 1)

**Google Fonts and IP addresses**
- Munich Regional Court (January 2022): sending a visitor's dynamic IP address to Google by loading Google-hosted fonts without consent breached the GDPR; €100 damages. The court noted fonts can be self-hosted — [The Register](https://www.theregister.com/2022/01/31/website_fine_google_fonts_gdpr/), [WP Tavern](https://wptavern.com/german-court-fines-website-owner-for-violating-the-gdpr-by-using-google-hosted-fonts?nb=1)
- **New, 5 November 2026:** Advocate General Szpunar's opinion in C-654/25 (*Undelam*), a referral from Germany's Federal Court of Justice. An IP address sent to a third party is personal data where the recipient can reasonably identify the person and the operator knew or should have known. Google Fonts embedding is not automatically unlawful. People who deliberately provoke breaches to claim money have no compensable damage — [DataGuidance](https://www.dataguidance.com/news/eu-ag-issues-opinion-dynamic-ip-addresses-and), [heise](https://www.heise.de/en/news/EU-Advocate-General-Google-Fonts-warning-campaigns-often-abuse-the-law-11514057.html), [activeMind.legal](https://www.activemind.legal/en/guides/cjeu-google-fonts/). **Not binding; the Court's judgment was still pending in the sources found.**
- Per reports of Google's FAQ, each font request carries IP address, requested URL and headers (user agent, referrer); no cookies are set and Google says it does not use the data for profiles or ad targeting — [Clinic Security](https://clinic-security.com/practice-tools/google-fonts-data-and-self-hosting). Reports conflict on logging: one quotes the FAQ as saying font and CSS requests are logged — [wicki.io](https://wicki.io/posts/2022-02-goodbye-google-fonts-data-privacy-gdpr/)
- Self-hosted fonts send Google nothing — [Font Inspector](https://font-inspector.com/guides/google-fonts-gdpr-self-hosting)

**Hosting and logs (Bluehost, owned by Newfold Digital)**
- Bluehost documents that raw access logs include the visitor's IP address and advises keeping them only as long as needed — [Bluehost](https://www.bluehost.com/blog/raw-access-logs-overview/)
- Newfold's notice says it collects IP addresses, URLs visited and browser/device details, held in log files, databases and analytics systems — [Newfold privacy notice](https://www.newfold.com/privacy-center/privacy)
- Bluehost may produce IP logs in response to valid legal requests and says it notifies subscribers unless barred — [Bluehost data request policy](https://www.bluehost.com/data-request-policy)
- A 30-day log retention figure appears only in third-party sites' policies ([example](https://axiomvane.com/privacy-policy/)). **Do not publish it as fact.**

**Supabase**
- Each project's database sits in one chosen primary region; backups, logs, functions and sub-processors can affect where data goes. A data processing agreement is available at supabase.com/legal/dpa. Compliance is shared responsibility — [Supabase GDPR guide](https://supabase.com/docs/guides/security/gdpr-compliance)
- Realtime presence is delivered to everyone on the channel. On a *public* channel, anyone holding the public key can join, read and send; public access is on by default — [Realtime settings](https://supabase.com/docs/guides/realtime/settings), [Realtime concepts](https://supabase.com/docs/guides/realtime/concepts)
- Realtime stores a message in the database only when persistence is requested and allowed or when broadcasting from the database — [Realtime authorization](https://supabase.com/docs/guides/realtime/authorization)

**What the site's code does today** (read from `/home/user/3DO/src/lib/breathingRoom.ts`, `/home/user/3DO/src/app/layout.tsx`, `/home/user/3DO/src/app/globals.css`)
- Presence sends a random id, a random screen position and size, the time the visitor joined, an "individual" label, and a second random id while a breath exercise runs. All connected visitors' browsers receive it. A new id is made on each page load, and there is no localStorage or cookie use in `src`.
- Google Fonts is requested twice (a CSS import and a stylesheet link). A `next.config.js` `headers()` block sets security headers, but those apply only when Next.js serves the site.

**AI crawlers**
- The EDPB adopted draft Guidelines 03/2026 on scraping for generative-AI training in July 2026 (consultation closed 30 October 2026). Public availability does not remove GDPR protection; the duties fall mainly on scrapers — [HLC](https://hlc.com/en/publications/edpb-publishes-guidelines-on-web-scraping-for-generative-ai-training), [CEI database](https://aigov.ethical-intel.org/records/STMT-WEE1F7D). One commentary says robots.txt, ai.txt, CAPTCHAs and logins count as evidence of what people expect — [CrawlPilot](https://crawlpilot.tech/blog/edpb-web-scraping-guidelines-generative-ai) (single source)

### Inferences

**Draft-ready statements** (true today only if the listed condition holds)

| Topic | Honest wording to adapt |
|---|---|
| Summary | "You can read this whole site without telling us who you are. We run no analytics or ads and set no cookies of our own." |
| Hosting | "Our host, Bluehost, automatically records standard server logs: IP address, time, page requested, browser type. We use them only to keep the site running and secure." |
| Live presence | "When you open the homepage, your browser connects to Supabase, which must see your IP address to make the connection. We send a random code that changes each visit, a screen position, the time you arrived, and whether you are doing a breathing exercise. Everyone on the page can see those dots; nobody sees your name. We do not save this in our database." |
| Fonts (if unchanged) | "Your browser fetches a typeface from Google, which means Google receives your IP address, browser details and the site you came from." |
| Fonts (if self-hosted) | "Fonts are served from our own site. Nothing goes to Google." |
| AI | "Our public pages are written to be read by people, search engines and AI assistants. We never put pledges, emails or messages on public pages. If an AI tool tells you something about us, check it here. We can't control copies others have already made." |
| Children | "This site is for a general audience and is not directed to children under 13. Please don't send us a child's details. If you believe a child has, tell us and we'll delete them." |
| No sale | "We do not sell or rent personal information, or share it for advertising." |
| Tracking signals | "We don't track you across other sites, so Do Not Track and Global Privacy Control change nothing here: you already get that treatment." |
| Rights | "Wherever you live, you can ask for a copy, a correction or deletion. We'll acknowledge within X days and finish within 30." |
| Changes | Effective date, a short change log, and an email to pledgers before any new use |

- **Avoid these claims:** "we collect no data", "completely anonymous", "GDPR compliant", "100% secure", "your IP is never recorded". "Anonymous" is risky because providers see IP addresses; prefer "without your name".
- **Do not say "nothing is stored" without qualifying it as "in our database".** Supabase platform logs may hold connection data.
- **Cookies:** no cookie banner looks necessary while the site has no non-essential cookies or device storage. Re-check if a CAPTCHA, video embed, map or analytics is added. [BK] A YouTube, Vimeo or map embed creates a new third-party disclosure; use click-to-load.
- **Calendar reminders:** generating an .ics file in the browser or a pre-filled Google/Outlook link means the site never receives the reminder or the invitee's address. Say so. Emailing invitations to *other people* from the site is the riskiest version: it collects non-users' data and can be abused for spam. Let visitors send from their own calendar.
- **Lawful bases if GDPR applies** [BK]: logs/security = legitimate interests; pledge emails = consent; venue applications = steps toward an agreement or legitimate interests.
- **Bluehost basics:** set security headers in `.htaccess`, because the Next.js `headers()` block will not run on static hosting. In cPanel, check whether raw log archiving is on and turn it off unless needed. Check for Bluehost-added scripts or CDN cookies on the live site before publishing "no cookies".
- **Truth check before launch:** open the live site in a clean browser, list every outside domain in the network panel, and confirm each is named in the notice.

### Gaps
- Bluehost's own log retention period and its processing agreement could not be confirmed; ask support or read newfold.com/privacy-center.
- How long Supabase keeps Realtime connection/IP logs on the project's plan, and the project's region, were not confirmed. Check the dashboard.
- Google's own Fonts FAQ text was not read directly; the logging point conflicts.
- Case number 3 O 17493/20 for the Munich ruling was not confirmed by the results.

## 3. Collecting emails safely with Supabase

### Takeaway
Do not let the browser touch the pledges table at all. Put pledges in a table with no grants to the public roles, accept them through one server-side function, confirm by email, and publish only a total. The script in `docs/SUPABASE_DATABASE_SETUP.md` must not be run: it has more problems than the one already spotted.

### Cited Findings

**Known exposures**
- UpGuard (late September 2026) found 16,326 Supabase databases with publicly readable tables, from about 300,000 domains. 9,104 (55.8%) held some personal information; 1,336 held passwords or PINs. Cause: missing or ineffective row policies, not a platform flaw — [UpGuard](https://www.upguard.com/labs/research/everything-everywhere-systemic-data-exposure-in-supabase-apps), figures via [Unite.AI](https://www.unite.ai/upguard-study-finds-16-326-supabase-databases-exposing-readable-tables/), [BleepingComputer](https://bleepingcomputer.com/news/security/misconfigured-supabase-apps-expose-data-in-over-16-000-databases). Coverage dates range from 23 to 25 September. UpGuard did not confirm malicious access.
- Moltbook (Wiz, 2 February 2026): a public Supabase key with no working row security exposed about 35,000 email addresses and 1.5 million API tokens, with read and write access — [brco.dev](https://brco.dev/insights/updates/ai-app-builder-data-exposures/), [DEV summary](https://dev.to/tgoldi/what-three-2026-studies-of-exposed-app-databases-found-109)
- CVE-2025-48757 (2025): insufficient row policies in apps generated by Lovable — cited in [UpGuard coverage](https://www.unite.ai/upguard-study-finds-16-326-supabase-databases-exposing-readable-tables/)

**Supabase platform changes**
- **Keys:** the `anon` and `service_role` keys are being deprecated "in early 2027". Replacements are `sb_publishable_…` (safe in a browser, limited to what row security allows) and `sb_secret_…` (bypasses row security; server only; returns 401 in browsers). Both systems work side by side until legacy keys are switched off — [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys), [migration guide](https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys)
- The browser block on secret keys only checks the user agent; an attacker can use a leaked key from other tools — same source
- **Default grants:** new projects could opt out of automatic table exposure from 28 April 2026, and that became the default on 30 May 2026 — [changelog 45329](https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically). Enforced on all existing projects for *new* tables from 30 October 2026; existing tables keep their grants — [GitHub discussion 45329](https://github.com/orgs/supabase/discussions/45329)
- **Caution:** Supabase's current docs still describe existing projects as auto-granting and say the default "is changing". Run the default-privileges query in the docs rather than assuming — [Securing your API](https://supabase.com/docs/guides/api/securing-your-api)
- Two layers: *grants* decide whether a role can reach a table; *row level security* decides which rows. Use both. Tables made in the dashboard have row security on by default; tables made by SQL do not — [Securing your API](https://supabase.com/docs/guides/api/securing-your-api)
- New functions remain callable by everyone through `PUBLIC` unless execute is revoked globally; row security does not apply to functions — same source
- The docs give a per-IP rate-limit pattern using a private schema and a pre-request function. It applies only to the Data API, not Realtime — same source
- Blanket "grant on all tables" fixes for the new permission errors re-expose any table with row security off — [DEV](https://dev.to/lucagennaro/supabase-42501-after-october-30-the-fix-that-doesnt-expose-your-data-423i)

**Double opt-in**
- GDPR requires proof of consent, not double opt-in by name; a confirmation click with timestamps is strong evidence, and it is the practical standard in Germany. The confirmation email should carry no marketing — [Hafen Studios](https://hafenstudios.com/en/blog/double-opt-in-gdpr.html), [smtpedia](https://smtpedia.com/double-opt-in-emails/) (vendor sources, not regulators)
- Typical record: wording shown, source page, sign-up time, confirmation time — same sources

**Faults in the existing script** (`/home/user/3DO/docs/SUPABASE_DATABASE_SETUP.md`, read directly)
1. `pledges` has a select policy `using (true)`: every name and email is readable with the public key.
2. The table is added to the Realtime publication, so new pledges would also stream live to anyone allowed to read them.
3. `pledge_confirmations` also has select `using (true)`: anyone can read tokens and confirm other people's pledges.
4. `confirm_pledge()` returns email and name to whoever holds a token, runs as `security definer` with no fixed `search_path`, and is open to `anon`.
5. The insert policy is `with check (true)`: a caller can set `email_confirmed = true` or any other column.
6. `privacy_accepted` defaults to `true`, which records consent nobody gave.
7. The `unique` email rule returns a distinct error, letting someone test whether an address has pledged.
8. No retention or deletion rule. `practice_intentions` could become health-adjacent data.
9. The page tells the reader "Row Level Security prevents data leaks", which is false with these policies.

### Inferences

**Recommended pattern**
1. **Collect less.** Email and city are enough; name optional; no free text. Round city to city/country. No IP stored with the pledge beyond a short-lived rate-limit record.
2. **Private table.** Create it in a `private` schema that is not exposed. Enable row security, write *no* policies, and `revoke all` from `anon` and `authenticated`. Keep it out of the Realtime publication.
3. **One doorway.** Form → Edge Function holding a secret key in its secrets → checks (method, size, origin, honeypot, timing, rate limit, email format) → insert. The browser never uses the table. The function sets `confirmed_at`, never the caller.
4. **Same answer every time.** Always reply "Check your inbox", whether the address is new or known.
5. **Token.** Random, single-use, expires in 24–72 hours; store only its hash. The email link opens a page with a "Confirm" button, because mail scanners and AI assistants follow links automatically.
6. **Cap confirmation emails** per address, per IP and overall. This stops the form being used to flood a stranger's inbox.
7. **Public counter.** Expose a function returning a rounded total of confirmed pledges only. Hide city counts below about 10 so nobody is identifiable.
8. **Retention.** Suggested: unconfirmed deleted after 7 days; confirmed deleted 90 days after the event unless the person renews; venue applications 12 months after a decision; rate-limit IPs 24 hours; contact mail 12 months. Automate deletion with a scheduled job. For a **2028** event, collecting in 2027 means holding addresses for a long time: send a yearly "still in?" note and delete non-responders.
9. **Unsubscribe and delete** links in every email; keep only a hashed suppression list.
10. **Backups.** Deleted data can linger in backups; say so.

**Alternative worth serious thought:** a reputable mailing-list provider with built-in double opt-in, unsubscribe and suppression. For one volunteer it is safer than custom code, at the cost of one more named processor.

**Minimal starting SQL (untested; review before running)**
```sql
create schema if not exists private;
revoke all on schema private from anon, authenticated;
create table private.pledges (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  city text, country text,
  consent_text_version text not null,
  consented_at timestamptz not null default now(),
  confirm_token_hash text,
  token_expires_at timestamptz,
  confirmed_at timestamptz
);
create unique index on private.pledges (lower(email));
alter table private.pledges enable row level security;
revoke all on private.pledges from anon, authenticated;
-- no policies, not in supabase_realtime
create function public.pledge_total() returns bigint
  language sql stable security definer set search_path = ''
  as $$ select (count(*) / 10) * 10 from private.pledges where confirmed_at is not null $$;
revoke execute on function public.pledge_total() from public;
grant execute on function public.pledge_total() to anon;
```
An Edge Function cannot reach an unexposed schema through the normal client; it needs a direct database connection or a tightly granted server-only function.

**Prove it before launch:** with only the public key, try to read, insert, update and delete every table and call every function. All should fail except the counter. Then run Supabase's Security Advisor, and repeat after each schema change.

**Presence room:** the channel is public, so someone with the public key could fake visitors. The code already clamps values and caps the room at 300. Never add names or free text to it.

**Accounts:** two-factor sign-in on Bluehost, Supabase, domain registrar, email and code host; the public key in the site is fine, a secret key never is. Set SPF, DKIM and DMARC on the sending domain [BK].

**Key migration is a launch task:** the site reads `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Put a publishable key there before launch, or presence may stop when legacy keys end in 2027.

### Gaps
- No exact shut-off date for legacy keys found beyond "early 2027".
- ICO or German regulator text on double opt-in and on sign-up flooding was not found.
- Retention periods above are suggestions, not legal minimums.

## 4. What is forecast for 2027 on AI and data

### Takeaway
Expect more automated reading, more automated form-filling and more hidden-instruction attacks, with no federal US rulebook in place. The defensive answer for a small site is simple: publish nothing personal, treat every form field as hostile text, and never let an AI assistant act on incoming messages without a person deciding.

### Cited Findings

**Prompt injection and agents**
- Real precedent, not forecast: "ForcedLeak" (2025). Instructions hidden in the description field of a public web form made Salesforce's AI agent leak customer records when staff asked it to process the lead. Rated 9.4; patched; no confirmed exploitation — [Nudge Security](https://www.nudgesecurity.com/post/forcedleak-indirect-prompt-injection-in-salesforce-agentforce), [CyberHappenings](https://cyberhappenings.com/happenings/2025/09/25/salesforce-agentforce-web-to-lead-indirect-prompt-injection-forcedleak-security-flaw/)
- *Forecast:* Fortinet expects more hidden instructions in emails, files and web pages — [Tech Patrol](https://www.techpatrl.com/fortinet-2027-cybersecurity-predictions-ai-agentsilippine-businesses-now-use-ai/)
- *Forecast:* Daniel Miessler rates a self-spreading prompt-injection worm "probable" by the end of 2027 — [danielmiessler.com](https://danielmiessler.com/blog/predictions-2027)
- *Forecast, weak:* bots passed 53% of web traffic in 2025 (attributed to Imperva's 2026 report); one marketing firm projects 60–70% by the end of 2027 — [Goodie](https://higoodie.com/blog/future-of-ai-agents-2027/)

**EU AI Act as amended** by Regulation (EU) 2026/1744, in force 27 July 2026
- High-risk rules moved to 2 December 2027 (stand-alone systems) and 2 August 2028 (embedded in products) — [White & Case](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act), [Lewis Silkin](https://www.lewissilkin.com/insights/2026/07/27/the-digital-omnibus-on-ai-enters-into-force-today-102nedo)
- Article 50 transparency duties applied from 2 August 2026 and were not delayed, including deployers' disclosure of deepfakes. Only the machine-readable marking duty for generators already on the market got until 2 December 2026, now passed — [Baker Botts](https://www.bakerbotts.com/thought-leadership/publications/2026/september/eu-ai-act-article-50-transparency-obligations-go-live), [Eubelius](https://www.eubelius.com/en/news/ai-transparency-rules-under-the-ai-act-the-final-piece-falls-into-place-on-2-december-2026)

**US federal**
- No comprehensive federal privacy law. IAPP counted 49 proposals as of September 2026; the leading three are the Online Privacy Act, the Consumer Data Privacy and Security Act and the SECURE Data Act — [Stacker/KEYT, October 2026](https://keyt.com/stacker-cybersecurity-privacy/2026/10/21/federal-privacy-legislation-in-2026-the-49-bills-reshaping-us-data-privacy-law/)
- AI preemption was stripped from the budget bill 99–1 in 2025 and left out of the defense bill passed in December 2025 — [Fisher Phillips](https://www.fisherphillips.com/print/v2/content/44314/congress-again-drops-bid-to-block-state-ai-laws.pdf). A December 2025 executive order directs challenges to state AI laws but does not itself override them — [CFO Dive](https://www.cfodive.com/news/senate-bill-would-allow-ai-lawsuits-against-companies-trump-order/808462/) (page attribution inferred from search extract; confirm)
- A 2026 draft "Great American AI Act" would pre-empt state laws on AI *model development* for three years; prospects unclear — [GovTech](https://govtech.com/artificial-intelligence/proposed-federal-ai-bill-would-pre-empt-states-for-3-years), [FPF](https://fpf.org/blog/frontier-ai-goes-federal-how-the-great-american-ai-act-compares-to-state-laws/)
- The debate moves to the new Congress in January 2027 — [CDT](https://cdt.org/insights/as-the-new-congress-turns-to-ai-it-must-finally-pass-a-comprehensive-federal-privacy-law/)

### Inferences
- **AI imagery:** if the site uses AI-made pictures, label them plainly. Disclosure duties under Article 50 bite mainly on realistic images of real people, places or events that could deceive; clearly illustrative art is lower risk. Avoid photorealistic "crowds" or venues that never existed: that is a trust problem before it is a legal one. **[LAWYER]** if EU audiences are targeted.
- **robots.txt is a request, not a lock.** Blocking AI crawlers would undercut the goal of being found by AI assistants. Allow them on public pages. Protect personal data by never publishing it, not by robots.txt. Keep confirmation, unsubscribe and admin URLs out of the sitemap and mark them `noindex`.
- **Agents submitting forms:** some will be legitimate helpers acting for a person. Do not try to ban them. Require the human email confirmation, and state "please submit only on your own behalf or with permission".
- **Incoming messages:** plain text only, length caps, no automatic links or attachments, output-escaped in any admin page. If an AI tool helps sort mail, give it no ability to send, delete or read the pledge list.
- **Outgoing:** text hidden in the page to steer AI assistants is the same technique attackers use. Keep human-visible and machine-readable content identical.
- **Impersonation:** AI makes fake "official" emails cheap. State on the Contact page which address and domain are genuine, that the project never asks for passwords or payment by email, and how to report a fake.
- **Consent for training:** promise that pledges and messages will not be put into AI training or public AI tools, and then keep to it.

### Gaps
- No confirmed end-of-December 2026 status for the federal bills or for preemption in the latest defense bill. Check Congress.gov.
- OWASP's own text was not retrieved. Prompt injection as the top item in its LLM list is [BK].
- No independent forecast was found specifically for agents submitting small-site forms.
- EDPB scraping guidelines: only the July 2026 consultation version was found, no final version.

## 5. Contact page practice

### Takeaway
One address, honest response times, clear routing by purpose, and a plain crisis notice. Start with email links on a static site; add a form only when there is something safe behind it.

### Cited Findings
- Preferred spam defences are ones needing nothing from the visitor: a hidden honeypot field (hidden from sight, keyboard and screen readers), a timing check, server-side filtering and rate limits. Add a non-puzzle challenge such as Turnstile only if needed — [a11yfix](https://blog.a11yfix.dev/blog/captcha-accessibility-alternatives/), [webforms.to](https://webforms.to/blog/honeypot-vs-captcha), [AccessWiser](https://www.accesswiser.com/blog/captcha-accessibility) (vendors citing the W3C note)
- An accessibility statement should include a commitment, the standard applied (such as WCAG 2.2) and contact details for people who hit problems. The W3C has a free generator — [W3C WAI](https://w3.org/WAI/planning/statements), [generator](https://w3.org/WAI/planning/statements/generator)
- Common wellness-site wording says the site and inbox are not monitored for emergencies and points to 911 and 988 — [example](https://myevac.org/legal/disclaimer), [eSEOspace](https://eseospace.com/blog/crisis-resources-on-therapy-websites/)
- Use the full name "988 Suicide & Crisis Lifeline" at first mention; a one-line notice in the footer is a common recommendation — [Marketing Recovery](https://recoveryclinic.org/blog/988-crisis-line-treatment-center-website/). Do not imply 988 is only for emergencies — [Ad Council/988 toolkit](https://www.suicidepreventionmessaging.org/sites/default/files/2023-11/AdCouncil_988_Toolkit_9_2023_FINAL.pdf)
- 988 is a US service, so worldwide visitors need another route (same search; no official international wording found)
- UK data complaints: acknowledge within 30 days (section 1)

### Inferences

**Suggested page structure**

| Route | Say | Reply promise (choose what one person can keep) |
|---|---|---|
| General | "One person reads this inbox." | Within 7 days |
| Press | Deadline in the subject line; link to facts and image rights | 2 working days |
| Venues | What to include: place, capacity, step-free access, contact. No payment details | 10 working days |
| Access needs | "Tell us what you need, not your diagnosis." Offer an alternative to email | 3 working days |
| Privacy and data requests | Ask for a copy, correction, deletion, or complain. No ID documents; reply from the address on file | Acknowledge in 7 days, finish in 30 |
| Security report | "Found a hole? Tell us before telling others." Add `/.well-known/security.txt` | 3 working days |

- Use role addresses on the project's domain (`hello@`, `press@`, `privacy@`, `access@`) that forward to one inbox. This keeps a personal address off the web and survives handover.
- A visible `mailto:` link is the most accessible and needs no code or storage. Scrapers will find it; good mail filtering is a better answer than image-only or scrambled addresses, which fail screen readers and AI assistants alike.
- If a form is used on Bluehost, a small server-side script that emails and stores nothing is simplest. Name the processor in the privacy notice.
- Set an auto-reply giving the response time, the crisis line and the true domain. Keep it free of marketing.
- Say when no one is reading: a project about rest can credibly publish offline days. Exempt access and security messages from long silences during the event itself.

**Crisis notice, ready to adapt**
> This site offers ideas about rest. It is not medical or mental health care, and this inbox is not watched around the clock. If you or someone near you is in immediate danger, call your local emergency number (911 in the US). In the US you can call or text 988, the 988 Suicide & Crisis Lifeline, any time you are struggling or worried about someone. Elsewhere, find a local helpline at findahelpline.com.

- Put it on Contact, any breathing or practice page, and the footer in one line. Verify the helpline links before launch and once a quarter.
- Add to breathing exercises: stop if dizzy, and speak to a clinician first if you have a breathing or heart condition. Wording needs professional review.
- Events and venues raise liability, insurance, safeguarding and accessibility-law questions outside this scope. **[LAWYER]**

**Where a lawyer is worth paying for (in order)**
1. Before opening pledges to the EU/UK: Article 3(2), representative, email consent.
2. Whether to form a nonprofit or company first: it shields the individual personally and changes which exemptions apply.
3. Before collecting anything about health, stress, sleep or access needs in a database.
4. Venue terms, volunteer terms and event liability.
5. A one-hour review of the finished Privacy page.

### Gaps
- No official 988 or SAMHSA rule on website disclaimers was found, and findahelpline.com was not verified in this session.
- W3C's CAPTCHA note and WCAG 3.3.8 were seen only through secondary sources.
- No evidence-based benchmark for reply times was found; those above are judgement.
