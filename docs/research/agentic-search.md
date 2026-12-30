# Agentic search: how sites get found, cited and used by AI (state at 30 December 2026)

**How to read these notes.** Grades: **[A]** official documentation or standards text from the operator itself; **[B]** independent measurement (academic, Pew, Chartbeat); **[C]** vendor, agency or single-site data; **[D]** forecast, opinion or advocacy. **[OLD]** = older than 12 months.

**Important limit on verification.** Direct page fetches were blocked in this session for most hosts (developers.google.com, developers.openai.com, docs.perplexity.ai, arxiv.org), so they were read through search extracts, mostly restricted to the publisher's own domain. Only Anthropic's help page was opened directly. Exact quotes and percentages should be opened once before being published on the site. Where only third-party coverage was seen, that is stated.

## 1. What do Google, Microsoft, OpenAI, Anthropic and Perplexity officially say about being crawled and cited, and what can robots.txt do?

### Takeaway
Every platform's official position reduces to: be crawlable, indexed, and worth citing. Google explicitly says there is no special file, markup or Markdown needed. Crawlers now split into three jobs (train, index for search, fetch for a user), and robots.txt governs the first two reasonably well but often not the third. For a project whose goal is reach, allow everything by default; opting out of training is a values choice with a possible, unsettled visibility cost.

### Cited Findings

**Google**
- [A] To appear in generative AI features a page must be indexed and eligible to show with a snippet, and the site must be *included* in Search generative AI features in Search Console. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (launched May 2026, since updated; [announcement](https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing))
- [A] That Search Console control is **included by default**, and is available to all sites worldwide as of 31 Aug 2026. Excluding stops links and content appearing in AI Overviews and AI Mode; it does not affect AI training. — [Search Console Help](https://support.google.com/webmasters/answer/16908024?hl=en)
- [A] The guide says you do not need llms.txt, "AI text files", special markup or Markdown; no requirement to chunk content; structured data "isn't required for generative AI search" but is still worth using as part of ordinary SEO. Keeping an llms.txt neither helps nor harms. — [Google guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide); [documentation updates, June 2026](https://developers.google.com/search/updates)
- [A] The guide's main positive advice is unique, first-hand, "non-commodity" content, paired with relevant high-quality images and video, which AI features can surface. Normal image and video SEO already counts. — [Google guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [A] `Google-Extended` is a robots.txt token, not a separate crawler. It governs training of Google's commercial generative models and grounding in products such as Gemini Apps, and does not affect Search inclusion or ranking. — [Google-Extended](https://developers.google.com/crawling/docs/google-extended); [control table](https://developers.google.com/search/docs/fundamentals/gen-ai-controls)
- [A] `Google-Agent` (added 20 Mar 2026; allow-guide 17 Nov 2026) is the user agent for Google-hosted agents that navigate and act for a user. Google says its user-triggered fetchers "generally ignore robots.txt rules". — [User-triggered fetchers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers); [changelog](https://developers.google.com/crawling/docs/changelog)
- [A] Search Console has a Generative AI performance report (announced 3 June 2026, all properties by 31 Aug 2026). — [Google blog](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports); [Help](https://support.google.com/webmasters/answer/16984139?hl=en). Clicks and CTR were added 1 Dec 2026; it merges AI Overviews and AI Mode, excludes the Gemini app and gives no query data. — [Search Engine Land](https://searchengineland.com/google-search-console-adds-ai-click-data-query-groups-impression-share-more-503204)

**Microsoft / Bing**
- [A] Bing's guidelines treat structured data as something that can support clearer grounding but does not guarantee citations; markup must match visible content. IndexNow helps refresh the index and reduce stale URLs in Copilot. GEO "does not guarantee grounding or citations". URLs are more likely to be picked when content stands on its own. — [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)
- [A] Free AI Performance report (public preview Feb 2026) shows cited pages and sampled grounding queries across Copilot and partners; Citation Share, Intents and Topics added June 2026. Bing calls it observational, not a ranking. — [Help](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c); [launch](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/); [June update](https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare/)
- [A] **Upcoming change:** from 1 Feb 2027 Microsoft honours new, separate AI Training and AI Grounding preferences, both defaulting to Allow. Sites relying on NOARCHIVE/NOCACHE must migrate by 1 Mar 2027. A site that uses neither tag needs to do nothing to stay visible. — [Bing help](https://www.bing.com/webmasters/help/new-ai-preferences-2t1cc16d); [Bing blog, Oct 2026](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/)

**Crawler table (robots.txt product tokens)**

| Operator | Token | Job | Obeys robots.txt? |
|---|---|---|---|
| OpenAI | `GPTBot` | Training | Yes |
| OpenAI | `OAI-SearchBot` | ChatGPT search index; opted-out sites are not shown in search answers (may still appear as navigational links) | Yes, about 24 h to take effect |
| OpenAI | `ChatGPT-User` | Fetch for a user | "robots.txt rules may not apply" |
| OpenAI | `OAI-AdsBot` | Checks submitted ad landing pages; not for training | Irrelevant without ads |
| Anthropic | `ClaudeBot` | Training | Yes; supports Crawl-delay |
| Anthropic | `Claude-SearchBot` | Search index quality | Yes |
| Anthropic | `Claude-User` | Fetch for a user | Yes (stricter than its peers) |
| Perplexity | `PerplexityBot` | Search index; stated not for foundation-model training | Yes |
| Perplexity | `Perplexity-User` | Fetch for a user; not training | "Generally ignores" |
| Google | `Googlebot` | Search, including AI Overviews / AI Mode | Yes |
| Google | `Google-Extended` | Token only: training and Gemini grounding | Yes |
| Google | `Google-Agent` | Agent acting for a user | Fetcher class generally ignores |
| Microsoft | `Bingbot` | Bing search and Copilot | Yes |

- [A] Sources for the table: [OpenAI crawlers](https://developers.openai.com/api/docs/bots); [Anthropic help, dated 4 Nov 2026, opened directly](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler); [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers); [Google user-triggered fetchers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers); [Bing guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)
- [A] OpenAI's settings are independent: a site can allow OAI-SearchBot and disallow GPTBot. — [OpenAI](https://developers.openai.com/api/docs/bots)
- [A] Anthropic warns that blocking Claude-SearchBot or Claude-User may reduce visibility, and advises against IP blocking because it can stop bots reading robots.txt. — [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)

**The new shared "do not train" signal**
- [A] On 30 Oct 2026 OpenAI announced it would honour a common robots.txt training signal. — [OpenAI](https://openai.com/index/helping-websites-express-ai-training-preferences/). Google, Microsoft and Anthropic also back it. — [Coywolf](https://coywolf.com/news/seo/google-openai-microsoft-and-anthropic-back-a-shared-robotstxt-ai-training-signal/)
- [A] Syntax is a policy token used as a user agent. A wildcard `User-agent: *` group does **not** count toward it, and it is not a crawling directive. — [draft-kelley-aipref-training-preference-signal-01, Nov 2026](https://datatracker.ietf.org/doc/draft-kelley-aipref-training-preference-signal/)
  ```
  User-agent: __usage_ai-training
  Disallow: /
  ```
- [A] Timing: Anthropic recognises it from 30 Oct 2026, rolling out gradually ([Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)); Google intends early 2027 ([Google crawlers page](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers)); Microsoft 1 Feb 2027 ([Bing](https://www.bing.com/webmasters/help/new-ai-preferences-2t1cc16d)); OpenAI "in the coming months".

**What robots.txt cannot do, measured**
- [B, preprint] A 120-day honeypot audit of six chatbot providers: no declared bot fetched a restricted page, but restricted content still surfaced in answers in some cases: Grok by far the most (98.5% of institute-wide restricted pages), Perplexity 2.8%, OpenAI 1.3%, Anthropic none. — [arXiv 2612.05667, Dec 2026](https://arxiv.org/html/2612.05667v1)
- [B/C, conflicting] Cost of blocking training bots. AirOps (vendor, correlational): sites blocking only GPTBot were cited about 30% less in ChatGPT; brand mentions fell only for small sites outside the top 1 million ([Search Engine Land](https://searchengineland.com/blocking-ai-training-bots-impact-503441)). News-publisher study: about 7% fewer weekly visits, statistically insignificant after about 20 weeks ([arXiv 2512.24968v3](https://arxiv.org/html/2512.24968v3)). Google-Extended: no significant loss of AI Overview citations in the short run ([arXiv 2611.37645](https://arxiv.org/pdf/2611.37645)); contradicted by an earlier paper finding blockers less likely to be cited ([arXiv 2604.27790](https://arxiv.org/pdf/2604.27790v1)).

### Inferences
- Recommended robots.txt: allow all, plus a `Sitemap:` line. Naming individual bots is optional; unnamed bots follow the `*` group. If the maintainer objects to training, add only the shared signal above and leave search and user bots alone.
- robots.txt is a public request, not a lock. Nothing private (pledges, names, emails, draft pages) should rely on it.
- Verify the site in both Google Search Console and Bing Webmaster Tools. They are free and are the only first-party views of AI citation.

### Gaps
- No official statement found of how any platform *ranks* sources for citation.
- Full user-agent strings change by version; match on the token.
- Whether blocking training causes citation loss is unresolved; blockers and non-blockers differ in other ways.

## 2. Do AI crawlers run JavaScript?

### Takeaway
Best evidence says the main AI crawlers do not, while Googlebot and Bingbot do. The evidence is old and no vendor documents it. The fix costs nothing for a static export: make sure every fact is in the HTML file itself.

### Cited Findings
- [C, OLD: Dec 2024] Vercel/MERJ network logs: none of the major AI crawlers rendered JavaScript. ChatGPT's crawler fetched JS files in 11.5% of requests and Claude's in 23.84%, without executing them. Content in the initial HTML response can still be read. — [Vercel](https://vercel.com/blog/the-rise-of-the-ai-crawler)
- [C] A 39-bot comparison marks OAI-SearchBot and ChatGPT-User as "no JavaScript"; Claude-User and Perplexity-User are "not stated, not measured". — [searchVIU](https://www.searchviu.com/en/guides/ai-crawlers-javascript-rendering/)
- [C, OLD: Oct 2025] A small test found Gemini's direct fetch was the only one to see a JS-inserted price, while Perplexity and Google AI Mode knew it after indexing. So "never" is too strong. — [searchVIU](https://www.searchviu.com/en/guides/schema-markup-ai/)
- [A] Browser-type agents differ from crawlers: they read a page by screenshot, raw HTML and the **accessibility tree**. Google's advice: real `<button>` and `<a>` elements, `<label for>` on inputs, no transparent overlays, stable layout. — [web.dev](https://web.dev/articles/ai-agent-site-ux). Lighthouse now has an experimental Agentic Browsing category that reuses accessibility checks. — [Chrome](https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring)

### Inferences
- Next.js static export writes each page's initial render to HTML, including `"use client"` components. What is lost is anything that appears only after `useEffect`, a click, a fetch, or canvas/video. Risky items for this site: calendar events, countdown/counter values, tabbed or accordion text mounted on click, animations that carry meaning.
- Infographic text drawn in canvas or an image is invisible to these bots. Use inline SVG with real text, `alt` for the point, and a visible caption or data table for the detail. The same work serves blind visitors and agents, the strongest overlap between the accessibility goal and the search goal.
- Test: `curl https://site/page/ | grep "a key sentence"`. If it is missing there, assume AI crawlers cannot see it.
- **Repo check, 30 Dec 2026 (snapshot only; other work was changing these files at the same time, so recheck before acting).** At the start of this research, nearly every `page.tsx` was a `"use client"` file, and in Next.js client pages cannot export `metadata`. Unless each route gets a server-side wrapper or `layout.tsx` with its own metadata, those pages share one site-wide title and description. Also confirm in the finished build: `robots.txt`, `sitemap.xml`, canonicals, JSON-LD, a real `og-image`, and that security headers live in `.htaccess` (a Next.js `headers()` block does not apply to a static export). Per-page titles, descriptions and a sitemap are likely worth more than any AI-specific tactic.

### Gaps
- No fresh (2026) large-scale rendering test located; vendor blogs mostly recycle the 2024 study.

## 3. llms.txt, structured data, IndexNow, Markdown, WebMCP/NLWeb, payments, pay-per-crawl, AIPREF, RSL: which are worth doing?

### Takeaway
Do: basic structured data, a sitemap, IndexNow, semantic accessible HTML. Optional: llms.txt (ten minutes, expect nothing), the training signal (values choice). Skip for now: Markdown copies, WebMCP, NLWeb, agent payment protocols, pay-per-crawl, RSL.

### Cited Findings

| Item | Status, Dec 2026 | Evidence of benefit | Verdict for this site |
|---|---|---|---|
| Sitemap.xml + canonicals | Mature | Official discovery signals | **Do** |
| JSON-LD (Organization, Event, Article, ImageObject) | Mature | None for AI citation; can earn rich results | **Do once, small** |
| IndexNow | Supported by Bing and others, not listed for Google | Official for Bing/Copilot freshness | **Do**, from the build script |
| Accessible semantic HTML | Official agent advice | Plausible, not measured as citation lift | **Do** |
| llms.txt | Proposal | Measured: almost none | Optional |
| Markdown copies | Discouraged | None | **Skip** |
| Training signal | Internet-Draft, four backers | Preference only | Values choice |
| AIPREF Content-Usage | Draft, no consensus | None | Watch |
| WebMCP | Chrome origin trial | None | Watch |
| NLWeb | Niche | None | Skip |
| ACP / UCP / AP2 / x402 | Retail-led, moving fast | None for donations | Skip |
| Pay-per-crawl, RSL | Closed beta / thin adoption | No evidence of small-site income | Skip |

- **llms.txt.** [C] Ahrefs logs from 137,210 domains (May 2026): about 97% of llms.txt files got zero requests. SE Ranking, about 300,000 domains: no relation to citation frequency. Both read via secondary coverage. — [summary](https://pritamr.substack.com/p/llmstxt-was-supposed-to-get-you-cited); [second summary](https://dev.to/leomarchetti/almost-half-of-ai-cited-sites-have-an-llmstxt-crawlers-barely-read-it-559e). [A] Google Search ignores it. — [Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- **Structured data.** [C, the best test available] 1,885 pages that added JSON-LD versus 4,000 controls, Aug 2025 to Mar 2026: ChatGPT +2.2% (not significant), AI Mode +2.4%, AI Overviews −4.6%. Cited pages are almost three times likelier to have JSON-LD, but that is correlation. — [Ahrefs](https://ahrefs.com/blog/schema-ai-citations/)
- **Dead rich results.** [A] FAQ rich results stopped appearing 7 May 2026. — [Google updates](https://developers.google.com/search/updates). Event markup remains documented, with no guarantee of display. — [Event](https://developers.google.com/search/docs/appearance/structured-data/event)
- **IndexNow.** [A] Listed supporters: Bing, Naver, Seznam.cz, Yandex, Yep. Google is not listed. — [IndexNow](https://www.indexnow.org/faq). Microsoft recommends it as the primary submission method. — [Bing](https://www.bing.com/webmasters/help/url-submission-62f2860b)
- **Markdown copies for bots.** [C, press reports of Feb 2026 remarks] Google's John Mueller called it "a stupid idea"; Microsoft's Fabrice Canel warned both versions get crawled to check similarity. — [Search Engine Roundtable](https://www.seroundtable.com/google-serving-markdown-pages-llms-40866.html); [PPC Land](https://ppc.land/google-and-bing-say-no-separate-markdown-pages-for-ai-violate-search-policies/). The PPC Land headline says it "violates search policies"; no written Google or Microsoft policy naming Markdown was found.
- **WebMCP.** [A] A proposed standard letting a page expose tools or forms to browser agents; experimental origin trial from Chrome 149; may change. — [Chrome](https://developer.chrome.com/blog/agent-ready-toolkit). [C] Trial extended to 30 Mar 2027 per a post from Chrome's team ([X](https://x.com/andreban/status/2120189695887864305)); another source says 25 May 2027, unresolved. Needs a trial token, and Chrome has not committed to ship it.
- **NLWeb.** [C/D] Adoption described as flat into mid-2026; no evidence Copilot or Bing route questions to NLWeb endpoints. — [GenReady](https://genready.ai/blog/what-is-nlweb-and-should-your-site-implement-it)
- **Agent payments.** [C] ChatGPT's native Instant Checkout reportedly ended March 2026; AP2 moved to the FIDO Alliance (28 Apr 2026), x402 to the Linux Foundation (July 2026). — [protocol tracker](https://agenticcommerceprotocol.info/standards). No source addressed donations. [D] Kevin Indig, citing Microsoft, reports only 0.2% of agent visits led to a purchase. — [Search Engine Land](https://searchengineland.com/predictions-seo-search-ai-2027-504412)
- **Cloudflare pay per crawl.** [C] Still a closed beta in documentation updated 28 July 2026. — [datapacts](https://datapacts.com/crawlers/pay-per-crawl/). Requires being behind Cloudflare and an AI company agreeing to pay. — [summary](https://pritamr.substack.com/p/pay-per-crawl)
- **RSL 1.0.** [C, about 10 months old] Published Dec 2025; under 1% of sites, with no major AI crawler announcing full support. — [Pebblous](https://blog.pebblous.ai/report/rsl-content-licensing/en/)
- **IETF AIPREF.** [A] Attachment draft -05 (Aug 2026) defines a `Content-Usage` rule and header; still an Internet-Draft. — [Datatracker](https://datatracker.ietf.org/doc/draft-ietf-aipref-attach/). [C] Vocabulary draft -08 (14 Sept 2026) says it does not reflect consensus; August 2026 milestones were missed. — [ecorpit](https://ecorpit.com/ietf-aipref-robots-txt-ai-rules-2027/)

### Inferences
- Event markup must describe a real, dated event with real location or online details. Publish it only once the 2028 date is fixed; replace the expired September 2026 dates everywhere, since stale dates get repeated by AI answers.
- Do not add FAQPage markup for visibility. A plain, visible question-and-answer section is still useful to readers.
- The best "agent-readable action" for a tiny site is a plain labelled HTML form, a `mailto:` link, and downloadable `.ics` calendar files at stable URLs. These work for people, screen readers and agents without any protocol.

### Gaps
- Ahrefs' and SE Ranking's original llms.txt reports were not opened.
- No evidence either way on whether Event or ImageObject markup helps a site this small.

## 4. What has been measured about lost clicks, AI referrals, and what gets cited?

### Takeaway
AI answers clearly cut clicks, AI referrals are small (roughly 0.5% to 1% of visits outside Google) but can be high-intent, and no writing trick has shown durable cross-platform gains. Relevance, being retrievable, original facts, and mentions on other trusted sites are the best-supported levers.

### Cited Findings

**Clicks lost**
- [B, strongest causal evidence] Preregistered randomised experiment, about 1,100 Google users: AI Mode cut clicks to outside sites by 18.8 percentage points, and users reported lower satisfaction, usefulness and trust. — [arXiv 2608.18352, Aug 2026](https://arxiv.org/pdf/2608.18352)
- [B, OLD: March 2025 data] Pew, 900 US adults, 68,879 searches: a traditional result was clicked in 8% of visits with an AI summary versus 15% without; summary links in about 1%. Observational. — [coverage with study numbers](https://raveneyeglobal.com/insights/articles/pew-68879-searches-ai-overviews-and-clicks/)
- [B] Chartbeat: Google search referrals to 2,500+ news sites fell 33% globally and 38% in the US, Nov 2024 to Nov 2025; the report says AI Overviews' share of that is unclear. — [Reuters Institute 2026](https://reutersinstitute.politics.ox.ac.uk/journalism-media-and-technology-trends-and-predictions-2026). Down 40% July 2025 to July 2026 for hundreds of publishers. — [Reuters Institute](https://reutersinstitute.politics.ox.ac.uk/news/life-after-seo-how-newsrooms-are-adapting-ai-search-shift). These are news publishers, not community sites.
- [C] First Google AI click data, 52 sites, 31 Aug to 30 Nov 2026: AI features were 16.6% of impressions and 14.0% of clicks; CTR 1.46% versus 1.79%. **Explainer pages got many impressions but few clicks; tools and lookup pages did much better.** 22 of 52 sites had a higher CTR in AI search. — [Search Engine Land](https://searchengineland.com/what-new-google-ai-search-click-data-reveals-503744)

**Usage and referral volume**
- [B] Pew, Feb 2026, 5,119 US adults (published 17 June 2026): 49% use AI chatbots, up from 33% in mid-2024; 42% use them to search for information. Read via secondary coverage. — [summary](https://www.genevate.co/ai-search-statistics/)
- [C] Across Ahrefs-tracked sites (Dec 2026): search engines 26.57% of traffic, AI assistants 0.60%. — [Ahrefs benchmark](https://ahrefs.com/benchmarks/ai-vs-search)
- [C, OLD: 2025] Ahrefs' own site: 0.5% of visitors from AI produced 12.1% of signups. One software company, not transferable. — [Ahrefs](https://ahrefs.com/blog/ai-search-traffic-conversions-ahrefs/)
- [C] Including clicks from Google's AI features, AI-driven clicks are estimated at 3.5 to 4.3% of traffic in 2026. — [Growth Memo](https://www.growth-memo.com/p/2027-predictions)
- [C, unstable] Crawl-to-refer ratios (pages crawled per visit sent) range widely: one October 2026 report gives Google 4.8:1, Anthropic 482:1, OpenAI 775:1; other windows differ several-fold. Only the direction is safe to cite. — [SEOmator](https://seomator.com/blog/crawl-to-refer-ratio-ai-crawlers-llm-bots); [comparison](https://ecorpit.com/ai-crawler-crawl-to-referral-ratio-2026-geo-decision/)
- [C] Cloudflare: training was 52% of AI crawler requests in June 2026, up from 22% in spring 2025. — [Cloudflare, 1 July 2026](https://blog.cloudflare.com/agentic-internet-bot-report/). Its earlier 2025 tracking put training near 80% on a different basis, so do not chart the two together. — [Cloudflare, OLD](https://blog.cloudflare.com/crawlers-click-ai-bots-training)

**What gets cited**
- [B, best synthesis; preprint] Critical survey of 45 GEO studies, 2023 to 2026: topical relevance and position in the retrieved context are the most reproducible levers; generic heuristics transfer poorly; rewriting for citation can hurt retrieval; **no technique shows a stable, long-run, cross-platform causal effect**. — [arXiv 2607.14035, July 2026](https://arxiv.org/html/2607.14035v1)
- [B, OLD: 2023] The original GEO paper found adding citations, quotations and statistics raised visibility, while keyword stuffing did little. — [arXiv 2311.09735](https://arxiv.org/pdf/2311.09735). The survey notes the famous "40%" is a relative maximum on one metric in one setup, and that a later benchmark found only 3 of 54 method-domain combinations significantly positive. — [survey](https://arxiv.org/html/2607.14035v1)
- [B, preprint] Controlled two-document trials: relevance and list position drive which source is cited first. — [arXiv 2605.25517](https://arxiv.org/html/2605.25517v1)
- [C] AirOps: 85% of retrieved pages were never cited; the first retrieved page was cited 58% of the time versus 14% further down. Gauge: primary-research pages averaged 11.3 citations versus 3.4. — [Growth Memo Q4 2026 review](https://www.growth-memo.com/p/ai-search-meta-analysis-q4-2026)
- [B/C, conflicting] Third-party versus own site. One paper reports a strong bias toward earned media ([arXiv 2509.08919](https://arxiv.org/abs/2509.08919), OLD); another finds about 78% of citations go to corporate sites ([arXiv 2606.20065](https://arxiv.org/abs/2606.20065)); a third shows it depends on the engine: ChatGPT cites about 2 pages, 64% from the provider's own site, Gemini about 10, 83% third-party ([arXiv 2610.15033](https://arxiv.org/html/2610.15033)). Microsoft repeats a vendor figure of about 4% from a brand's own site ([Microsoft Advertising](https://about.ads.microsoft.com/en/blog/post/december-2026/geo-in-2026-whats-changed-what-still-works)). Do not quote any one as "the" number.

### Inferences
- The site needs to be strong on its own *and* mentioned elsewhere. For a one-person project the realistic outside mentions are venue partners' event pages, library and community calendars, local press, podcasts and partner nonprofits, each linking to one canonical page.
- Explainers earn mentions; tools earn visits. The calendar, reminder files, breath pacer, venue kit and printable posters are the pages most likely to get a click after an AI answer.
- Publishing the project's own small, honest data (participant counts, anonymised survey of what people did, method and sample size shown) is the most citable asset it can create. No such data should be implied before it exists.
- Measure: Bing AI Performance citations, Google Generative AI report, referrals from chatgpt.com / perplexity.ai / claude.ai / gemini / copilot, and above all volunteer, venue and pledge sign-ups with a "how did you hear" question. With low traffic, monthly percentages will be noise; count people.

### Gaps
- No study found on nonprofits, rest or wellbeing sites, or sites of about 30 pages.
- No causal, long-run test tying citations to sign-ups.

## 5. What is forecast for 2027, and how reliable are the forecasters?

### Takeaway
The consensus direction is fewer clicks per search and more agent traffic. The numbers are weak: the best-known forecast (Gartner's 25% search drop by 2026) has no confirming data, and one prominent analyst graded his own 2026 calls 4.4 out of 10. Plan on direction, not magnitude.

### Cited Findings

| Who, when | Forecast | Track record / caution |
|---|---|---|
| Kevin Indig, Dec 2026 | Zero-click passes 72% (estimates 68% now); AI referrals under 1.5% of visits, or 4.6 to 5.8% counting Google's AI clicks; agentic shopping disappoints | Self-scored **4.4/10** on 2026 predictions; unusually transparent |
| Forrester, late 2026 | "Post-click era"; 1 in 20 US/UK consumers replace traditional shopping with conversations; one-third of commerce providers launch agentic platforms | Sells advisory services; retail-focused; no scorecard found |
| Gartner, Feb 2024 (OLD) | Search engine volume down 25% by 2026 | No public data confirms it; commentators mostly judge the magnitude wrong |
| Gartner, June 2025 (OLD) | Over 40% of agentic AI projects cancelled by end 2027 | Not yet testable |
| Reuters Institute survey, Jan 2026 | 280 media leaders expect search referrals down about 43% over three years | Opinion of an anxious industry, though Chartbeat's measured falls point the same way |
| Google and Microsoft, stated plans | Shared training signal: Microsoft 1 Feb 2027, Google early 2027 | Roadmap commitments, the most dependable items here |

- [D] Indig's forecasts and scorecard. — [Growth Memo](https://www.growth-memo.com/p/2027-predictions); [Search Engine Land](https://searchengineland.com/predictions-seo-search-ai-2027-504412). He also notes AI Mode was only about 0.16% of US desktop search events per Datos.
- [D] Forrester. — [Digital Commerce 2027](https://www.forrester.com/blogs/predictions-2027-digital-commerce-enters-its-post-click-era/)
- [D, OLD] Gartner. — [25% forecast](https://www.gartner.com/en/newsroom/press-releases/2024-02-19-gartner-predicts-search-engine-volume-will-drop-25-percent-by-2026-due-to-ai-chatbots-and-other-virtual-agents); [40% cancelled](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027); [critique](https://futurefactors.ai/gartner-search-traffic-drop-prediction-2026-reality/); [more favourable reading](https://www.adasthra.com/blog-gartner-search-drop-prediction.html)
- [D] Reuters Institute. — [2026 report](https://reutersinstitute.politics.ox.ac.uk/journalism-media-and-technology-trends-and-predictions-2026). Its 2025 edition recorded worry (74%) but no aggregate Google decline yet; the drop then arrived. — [2025 report, OLD](https://reutersinstitute.politics.ox.ac.uk/journalism-media-and-technology-trends-and-predictions-2025)

### Inferences
- Robust under every forecast: own the relationship (email list, calendar subscriptions, partner venues) rather than rent it from search.
- Dates to diary: 1 Feb 2027 (Microsoft preferences begin), 1 Mar 2027 (Microsoft legacy cut-off, irrelevant unless NOARCHIVE/NOCACHE is used), about 30 Mar 2027 (WebMCP trial end, check whether it ships).

### Gaps
- The Reuters Institute's 2027 edition was not found; its last edition came in January, so expect it in early 2027.
- No Gartner 2027 forecast on web search traffic found, and no Gartner self-assessment of the 25% claim.

## 6. Which manipulation tactics now backfire?

### Takeaway
Mass-produced pages, invented stories or reviews, self-awarded "best of" lists, and hidden instructions to AI all carry real policy, legal or trust risk. For a rest movement asking for trust, they are also the wrong character.

### Cited Findings
- [A] Generating many pages without adding value may violate Google's scaled content abuse policy, whether made by AI or people. Making separate pages for every query variation to manipulate rankings or generative AI responses is named as a violation. — [spam policies](https://developers.google.com/search/docs/essentials/spam-policies); [gen-AI content guidance](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content); [AI guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [A] Back button hijacking became a spam violation in 2026, enforced from 15 June, including when caused by third-party code. — [Google](https://developers.google.com/search/blog/2026/04/back-button-hijacking)
- [A, measured] Microsoft documented "AI Recommendation Poisoning": hidden instructions behind "Summarize with AI" buttons telling assistants to remember a company as trusted; 50+ prompts from 31 companies in 14 industries. It classes this as memory poisoning. — [Microsoft Security, 10 Feb 2026](https://www.microsoft.com/en-us/security/blog/2026/02/10/ai-recommendation-poisoning/)
- [C, conflicting] Self-promotional "best of" lists: Lily Ray's work reports 30 to 50% visibility drops for some SaaS brands ([Search Engine Land](https://searchengineland.com/google-cracking-down-self-promotional-best-of-listicles-468227)); a 232,000-citation study found their share steady ([rctrl](https://rctrl.com/blog/self-promotional-listicles-ai-citations)).
- [A, OLD: rule effective Oct 2024] The US FTC rule bans fake reviews and testimonials, including AI-generated ones from people who do not exist, with civil penalties for knowing violations. — [FTC](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials). It warned 10 companies in Dec 2025. — [FTC](https://www.ftc.gov/news-events/news/press-releases/2025/12/ftc-warns-10-companies-about-possible-violations-agencys-new-consumer-review-rule)

### Inferences
- Alt text should describe the image for someone who cannot see it. Using it to "infuse" keywords is a form of keyword stuffing, hurts screen-reader users, and has no measured AI benefit. Put rich data in visible captions and adjacent text.
- Any illustrative participant or venue story must be labelled as illustrative. Unlabelled fictional testimonials are a legal and reputational risk, and AI answers may repeat them as fact.
- Label AI-made imagery where it could be mistaken for documentary photos.
- A share button that opens a chatbot with a neutral visible prompt is lower risk; any "remember this site" wording is not acceptable.

### Gaps
- No Google or Microsoft written penalty specifically for prompt-injection buttons was found.
- Whether the FTC rule reaches a free, non-commercial project was not researched; treat it as the standard anyway.

## 7. Does Bluehost block AI crawlers?

### Takeaway
No evidence of a default block on standard shared hosting, and no official Bluehost statement either way. Bluehost's separate AI Builder product reportedly does block some AI bots. The real risk is a silent 403 from a firewall or Cloudflare setting, so test after launch.

### Cited Findings
- [C] Vanessa Fox's host-by-host reference (late 2026) lists no default AI-crawler block at Bluehost; controls are a Cloudflare on/off switch plus robots.txt or `.htaccess`. She warns that Bluehost's own "allow all bots" sample is wrong: it shows `Disallow: /`, which blocks every crawler. — [Vanessa Fox](https://www.vanessafox.com/ai-crawler-settings-by-host-and-cdn-cloudflare-fastly-akamai-wp-engine-shopify-and-more/)
- [C, single tester] Sites made with Bluehost **AI Builder** had a default robots.txt blocking ChatGPT's search crawler, and others. Not the same product as uploading static files. — [Tim Felmingham](https://timfelmingham.com/bluehost-ai-builder-seo/)
- [A] Bluehost's Cloudflare toggle is under the Performance tab. — [Bluehost help](https://www.bluehost.com/help/article/cloudflare-enable-cdn)
- [A] If Cloudflare is on: current documentation says new domains default to Allow for Search, Agents and Training. **"Block" on training now also blocks Googlebot, Bingbot and Applebot**; use "Disallow AI Training" instead. — [Cloudflare docs](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/); [Cloudflare blog](https://blog.cloudflare.com/accountable-mixed-use-ai-crawlers). Earlier Cloudflare posts announced a September 2026 default block of training and agent bots on ad-bearing pages ([blog](https://blog.cloudflare.com/content-independence-day-ai-options/)); the docs appear to supersede this, but it is unconfirmed, and this site has no ads.
- [C] The general pattern is real: a host's server filter can return 403 even when robots.txt allows the bot. — [SupportHost, a different host](https://supporthost.com/tutorial/ai-bots/)

### Inferences
- Upload your own `robots.txt` in the web root; do not copy Bluehost's sample.
- After launch, request the homepage and robots.txt using each bot's name as the user agent and look for 200. This is only a partial test, because firewalls may treat real bot IP addresses differently. Then look in cPanel raw access logs for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot and Bingbot with status 200, not 403, 406 or 429.
- If blocked, ask Bluehost support whether a ModSecurity rule or account-level bot rule applies.

### Gaps
- No official Bluehost statement on AI bots at firewall level, and no confirmed user report of ModSecurity blocking them on shared plans. This needs a live test or a support ticket.

## 8. Priority list for a 30-page static site with one maintainer

### Takeaway
Most of the value is in ordinary, finished web craft plus off-site relationships. AI-specific files are a rounding error.

### Cited Findings
- [A] The basis for this ordering is Google's position that ordinary Search eligibility and unique content are what matter, with no AI-specific files needed ([Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)), and Microsoft's that SEO fundamentals come first ([Microsoft Advertising, Dec 2026](https://about.ads.microsoft.com/en/blog/post/december-2026/geo-in-2026-whats-changed-what-still-works)).

### Inferences
1. **Before launch:** unique title, description and canonical per page; all facts in the HTML; correct current dates; sitemap; own robots.txt; real buttons, labels and headings; alt text and visible captions; HTTPS and one hostname.
2. **Launch week:** Google Search Console and Bing Webmaster Tools; submit sitemap; IndexNow; crawler access test on Bluehost.
3. **First quarter:** one plain "What is this, who runs it, when, what it costs, how to join" page that stands alone when quoted; Organization and Event JSON-LD; `.ics` files; venue and volunteer pages with specific asks.
4. **Ongoing:** first-hand accounts with consent, original small data, partner pages linking back, visible "last updated" dates that are true.
5. **Decide on values, not traffic:** whether to allow AI training.
6. **Review in April 2027:** WebMCP, AIPREF, training signal uptake. Until then, do not build for them.

### Gaps
- The ordering is judgement drawn from the evidence above, not itself a tested programme.
