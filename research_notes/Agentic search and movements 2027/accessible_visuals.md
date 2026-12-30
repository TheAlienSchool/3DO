# Accessible, visual, search-ready and AI-ready imagery (state as of 30 December 2026)

**Evidence note for the writer.** Direct page fetches were blocked in this session (developers.google.com, webaim.org, ada.gov and others did not resolve). Findings come from search-tool extracts of the linked pages, not full reads. Treat wording as paraphrase, not quotation. "[secondary]" marks a claim resting on a blog, law firm or trade press rather than the primary source. Undated guidance pages are given as "live, seen Dec 2026".

## 1. What is best practice for alt text and complex, shaped or interactive images?

### Takeaway
Write alt text for the image's job on that page, keep it short, and put the full story of an infographic in visible text or a table beside it. Research with blind and low-vision (BLV) people says context fit matters most. Keyword stuffing hurts users and risks a spam flag.

### Cited Findings
**How bad the baseline is**
- WebAIM Million 2026: 16.2% of home page images lack alt text (10.8 per page), down from 18.5% in 2025. 53.1% of the top million home pages have at least one. One in four linked images lacks alt text. 10.8% of images that have alt text have questionable or repetitive text. — [WebAIM Million 2026](https://webaim.org/projects/million/)
- The same 2026 report finds low-contrast text on 83.9% of home pages, up from 79.1% in 2025, with an average of 34 instances per page. It is the most common detected failure. — [WebAIM Million 2026](https://webaim.org/projects/million/)
- Missing or improper image descriptions has stayed on screen reader users' list of most problematic items across WebAIM surveys. Survey 10 (Dec 2023 to Jan 2024) had 1,539 valid responses. — [WebAIM Survey 10](https://webaim.org/projects/screenreadersurvey10/)

**W3C rules by image type (live, seen Dec 2026)**
- Decorative: use an empty alt (`alt=""`). Never omit the attribute, because some screen readers then announce the file name. — [W3C WAI Decorative Images](https://www.w3.org/WAI/tutorials/images/decorative/)
- Functional (image inside a link or button): describe the action or destination, not the picture. W3C examples are "search", not "magnifying lens". — [W3C WAI Functional Images](https://www.w3.org/WAI/tutorials/images/functional/)
- Complex (charts, diagrams, infographics): give a short alt that identifies the image, plus a longer description elsewhere. Options are an adjacent text link, stating in the alt where the description is, or a `figure`/`figcaption` structure. `aria-describedby` only suits plain-text descriptions, since structure such as tables and lists is lost. — [W3C WAI Complex Images](https://www.w3.org/WAI/tutorials/images/complex/)
- W3C's figure pattern adds `role="group"` to the `figure` so older browsers still tie the description to the image. — [WAI complex images source](https://github.com/w3c/wai-website/blob/main/pages/design-develop/tutorials/images/complex.md)
- `longdesc` is poorly supported (none in Safari or on mobile) and guidance is to use a visible link instead. — [PCC accessibility](https://www.pcc.edu/instructional-support/accessibility/images/) [secondary]
- Image maps: the main image's alt gives the overall context for the set of links, and every `area` gets its own alt naming its destination. — [W3C Images Tutorial](https://www.w3.org/WAI/tutorials/images/); [Technique H24](https://www.w3.org/WAI/WCAG21/Techniques/html/H24)

**Length**
- W3C sets no character limit. It says be as concise as possible; if more than a short phrase or sentence is needed, use a long-description method. — [W3C WAI Tips](https://www.w3.org/WAI/tutorials/images/tips/)
- WebAIM: as succinct as necessary, and drop "image of" or "picture of", which screen readers already convey. — [WebAIM Quick Reference](https://webaim.org/resources/quickref/)
- WebAIM's WAVE tool alerts above roughly 100 characters, but its documentation calls that limit rough and somewhat arbitrary and accepts longer text for complex images. — [WAVE docs](https://wave.webaim.org/api/docs?format=html)
- Counter-evidence: Stanford reported that BLV participants preferred longer alt text than the concise style that guidelines usually promote. — [Stanford HAI](https://hai.stanford.edu/news/creating-more-accessible-internet-context-matters). Conflict with W3C and WebAIM: see Inferences.

**What blind and low-vision people say they want**
- CHI 2020 (Stangl, Morris, Gurari): wanted content varies with where the image appears and why the person is there. The study covered seven source types, including news, social media and shopping. — [CHI 2020 paper](https://home.cs.colorado.edu/~DrG/publications/2020-CHI-StanglMorrisGurari.pdf)
- EMNLP 2022 (Kreiss et al.): for BLV and sighted raters alike, how well a description fits its context was a major driver of quality ratings. Standard automatic scores such as CLIPScore miss this. The BLV sample was small (16 people). — [ACL Anthology](https://aclanthology.org/2022.emnlp-main.309/)
- Charts (Lundgard and Satyanarayan, IEEE TVCG 2022; 30 blind and 90 sighted readers): both groups generally preferred mid-level content. Sighted readers rated high-level interpretation top; blind readers ranked it among the least useful. Advice: convey trends and statistics rather than only chart parts or only the author's conclusion. — [arXiv 2110.04406](https://arxiv.org/abs/2110.04406); [MIT News, Oct 2021](https://news.mit.edu/2021/data-visualizations-accessible-blind-1012)

**AI-written descriptions are not a substitute for author text**
- AFB (2025): BLV users were much more likely than sighted users to be harmed by an AI description error, because they cannot check it by eye. — [American Foundation for the Blind](https://afb.org/AIAssistiveTech)
- 26 blind participants described AI errors that are hard to verify without sight (2024 preprint). — [arXiv 2408.06546](https://arxiv.org/html/2408.06546v1)

**Inline SVG**
- Common pattern: `role="img"` on the `svg`, a `<title>`, and `aria-labelledby` pointing to the title's id. Title plus `<desc>` both referenced by `aria-labelledby` was among the best performers in screen reader tests (2021). — [Deque](https://www.deque.com/blog/creating-accessible-svgs/); [Smashing Magazine, May 2021](https://smashingmagazine.com/2021/05/accessible-svg-patterns-comparison/)
- W3C's ACT rule tests that an SVG with an explicit role such as `img` has a non-empty accessible name. — [W3C ACT rule 7d6734](https://www.w3.org/WAI/standards-guidelines/act/rules/7d6734/proposed)
- Where no interaction or animation is needed, `<img src="x.svg" alt="...">` is simpler and better supported. — [SitePoint](https://www.sitepoint.com/tips-accessible-svg/) [secondary]

**Custom shapes**
- `clip-path` changes the clickable area: only the visible shape responds. — [Smashing Magazine, 2018](https://www.smashingmagazine.com/2018/05/svg-interaction-pointer-events-property/)
- An outline drawn outside a clipped element is clipped too, so focus rings can vanish. Fixes: an inset outline or a visible fill change on `:focus-visible`. — [The Plus Addons](https://theplusaddons.com/blog/css-clip-path/) [secondary]
- WebKit has logged hit-testing bugs with clipped elements. Current status not confirmed. — [WebKit 152548](https://bugs.webkit.org/show_bug.cgi?id=152548); [WebKit 228262](https://bugs.webkit.org/show_bug.cgi?id=228262)

**Keyword stuffing**
- Google: write useful, information-rich alt text that uses keywords appropriately and fits the page. Stuffing makes a poor user experience and may get the site seen as spam. — [Google Image SEO Best Practices](https://developers.google.com/search/docs/appearance/google-images). Google has given this advice since [2007](https://developers.google.com/search/blog/2007/12/using-alt-attributes-smartly).

### Inferences
- The length conflict resolves by layering: a one-sentence alt, a visible caption that adds meaning, then a full HTML description or data table. Readers choose depth.
- "Infusing SEO data" belongs in captions, headings, nearby prose, structured data and the long description. These are visible to all and can carry far more searchable text than alt can. Do not put it in alt.
- Suggested alt formula for infographics: type + subject + main trend or number + where the full version is. Example: "Bar chart: three materials make up most of the waste. Full data in the table below."
- The same image needs different alt in different places: destination when it is a navigation tile, meaning when it is editorial, empty when it repeats an adjacent heading.
- Put the link on an unclipped rectangular wrapper and clip only the image inside it. That keeps the hit area and focus ring whole. `shape-outside` only affects text wrap, so keep a sensible DOM order.
- Prefer a list of real links over an image map. If shapes are clickable, repeat them as a text list.
- Mark atmospheric art decorative only if nothing is lost. A poster or information art piece carrying the message is not decorative.

### Gaps
- WebAIM Screen Reader Survey 11 exists ([page](https://webaim.org/projects/screenreadersurvey11/)) but its image findings and date could not be read.
- No WebAIM page specifically on keyword stuffing was found.
- No study was found on assistive technology behaviour with `shape-outside`.
- Not verified: how `<details>` performs as a long-description container.

## 2. Which standards and legal dates matter for 2026 to 2028?

### Takeaway
Build to WCAG 2.2 AA now. It exceeds the US rules (still WCAG 2.1 AA) and matches the new European standard. US dates moved back a year in 2026. WCAG 3 is years off.

### Cited Findings
**WCAG 2.2 criteria that bite on images** ([WCAG 2.2](https://www.w3.org/TR/WCAG22/))
- 1.1.1 Non-text Content (A): equivalent text alternative; pure decoration must be ignorable by assistive tech.
- 1.4.5 Images of Text (AA): use real text unless a particular presentation is essential. Logotypes are exempt.
- 1.4.11 Non-text Contrast (AA): 3:1 for controls and for the parts of graphics needed to understand them.
- 2.4.11 Focus Not Obscured (AA, new in 2.2): a focused item must not be fully hidden, for example by a sticky bar. — [Understanding 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- 2.5.8 Target Size Minimum (AA, new in 2.2): 24 by 24 CSS pixels, with exceptions for spacing, inline links and essential presentation. — [Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

**WCAG 3**
- Working Drafts were issued in March 2026 and September 2026. — [W3C, 3 Mar 2026](https://www.w3.org/WAI/news/2026-03-03/wcag3); [Explainer, 10 Sep 2026](https://www.w3.org/TR/2026/DNOTE-wcag-3.0-explainer-20260910/)
- W3C says completion is a few more years away and WCAG 3 does not replace WCAG 2. — [WCAG 3 Introduction](https://www.w3.org/WAI/WCAG3)
- A possible Candidate Recommendation draft in Q4 2027 is reported, not confirmed on a W3C page. — [AbilityNet](https://abilitynet.org.uk/resources/digital-accessibility/what-expect-wcag-30-web-content-accessibility-guidelines) [secondary]

**United States**
- ADA Title II web rule: an interim final rule published 20 April 2026 moved the dates. Governments serving 50,000 or more people: 24 April 2026 became **26 April 2027**. Smaller governments and special districts: **26 April 2028**. The standard stays WCAG 2.1 AA and existing accessibility duties continue. — [Federal Register, 20 Apr 2026](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web); [UNC School of Government](https://canons.sog.unc.edu/blog/2026/04/20/deadlines-to-comply-with-ada-web-accessibility-requirements-extended-by-one-year/)
- HHS Section 504 (organisations receiving HHS money): now **11 May 2027** for 15 or more employees, **10 May 2028** for fewer. — [Federal Register, 11 May 2026](https://www.federalregister.gov/documents/2026/05/11/2026-09266/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web)
- Both were interim rules with comment periods (closed 22 June and 6 July 2026), so further change is possible. — same sources

**European Union**
- The European Accessibility Act has applied since 28 June 2025. Microenterprises (fewer than 10 staff and turnover or balance sheet up to EUR 2 million) are exempt for services, not for products. E-commerce services are in scope. — [Taylor Wessing, 30 Jun 2026](https://www.taylorwessing.com/en/insights-and-events/insights/2026/06/the-eaa-and-bfsg-recap-and-update); [CCPC Ireland](https://www.ccpc.ie/business/enforcement/accessibility/european-accessibility-act-guidelines-for-microenterprises/)
- EN 301 549 v4.1.1 was published around early September 2026 (sources vary by days) and moves to WCAG 2.2 AA. — [axall](https://www.axall.digital/insights/en301549-version-4-1-1-what-changes-and-when-it-applies) [secondary]
- Until v4.1.1 is cited in the EU Official Journal, v3.2.1 remains the version that gives presumption of conformity. Citation was reportedly planned for mid-December 2026; no confirmation was found. — [accessibility.build](https://accessibility.build/blog/en-301-549-v4-1-1-wcag-2-2-eaa) [secondary]

### Inferences
- A small non-commercial movement site is probably outside Title II and likely outside the EAA unless it sells to EU consumers. Public-sector partners, schools and libraries are covered, so WCAG 2.2 AA assets are easier for them to use. This is not legal advice.
- April 2027 and April 2028 are useful outreach moments: public partners will be seeking accessible materials ahead of any 2028 event.
- 1.4.5 matters most for posters: keep poster words as live HTML or SVG text, or repeat every word next to the image.

### Gaps
- Whether v4.1.1 has now been cited in the Official Journal. Check before publishing any claim.
- ADA Title III (private organisations) has no specific web technical rule in the sources seen; not researched further.

## 3. What does Google want from images now, and what do Lens and multimodal AI use?

### Takeaway
Use real `<img>` elements near relevant text, with captions and honest alt. Name a preferred image that contains no text or logo, and allow large previews. Google says no special markup is needed for AI features.

### Cited Findings
**Discovery and formats**
- Google indexes images in the `src` of `img` in BMP, GIF, JPEG, PNG, WebP, SVG and AVIF. CSS background images are not indexed. — [Google Image SEO](https://developers.google.com/search/docs/appearance/google-images)
- AVIF has been supported since August 2024, with no special steps. — [Google, Aug 2024](https://developers.google.com/search/blog/2024/08/happy-avifriday). AVIF brings no ranking boost, per Google's John Mueller. — [Search Engine Journal](https://www.searchenginejournal.com/googles-new-support-for-avif-images-may-boost-seo/525780/)
- JPEG XL is not on Google's list. — [Search Engine Journal](https://www.searchenginejournal.com/google-images-discover-previews-dont-support-jpeg-xl/593816/)
- Filenames are light clues, so use short descriptive names. Google also takes subject matter from captions, image titles and nearby text, and calls alt text the most important image metadata. — [Google Image SEO](https://developers.google.com/search/docs/appearance/google-images)
- Image sitemaps help Google find images it might miss, such as those loaded by JavaScript. CDN URLs on another domain are allowed. — [Google Image Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps)
- The sitemap tags `caption`, `geo_location`, `title` and `license` have had no effect since 6 August 2022. Use only `image:loc`. — [Google, May 2022](https://developers.google.com/search/blog/2022/05/spring-cleaning-sitemap-extensions)

**Preferred thumbnail**
- Early March 2026: Google documented that Search and Discover thumbnails draw on both schema.org markup (`primaryImageOfPage`) and `og:image`. Choose a relevant, representative, high-resolution image. Avoid generic images such as a logo, and avoid images with text. — [Search Engine Land](https://searchengineland.com/google-uses-both-schema-org-markup-and-ogimage-meta-tag-for-thumbnails-in-google-search-and-discover-470598); [Search Engine Journal](https://www.searchenginejournal.com/google-clarifies-how-it-picks-thumbnails-for-search-discover/568628/)
- `max-image-preview` takes none, standard or large. — [Google robots meta](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- Discover: at least 1200 px wide and more than 300,000 total pixels, with `max-image-preview:large`. 16:9 (for example 1280x720) is given as an example. Google may auto-crop. — [Google Discover](https://developers.google.com/search/docs/appearance/google-discover)

**Licence and credit**
- Google accepts `ImageObject` structured data or embedded IPTC metadata for creator, credit line, copyright notice and licence. If they conflict, structured data wins. Display is not guaranteed. — [Google Image Metadata](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata)
- IPTC says the "Licensable" badge draws on Web Statement of Rights, with Licensor URL as the link to obtain a licence (since 2020). — [IPTC](https://iptc.org/news/tag/google-images/)

**AI features**
- Google's guide (May 2026): generative AI features use core Search systems. Existing image SEO practice already covers them. No AI text files or special markup are required, but structured data stays useful for rich results. The page must be indexed and eligible for a snippet. — [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide); [launch post](https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing)
- Structured data must match content visible on the page. — [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- July 2026: Google added AI image generation inside AI Overviews and a redesigned Google Images home page. — [PPC Land](https://ppc.land/google-brings-image-generation-into-ai-overviews-as-google-images-turns-25/) [secondary]
- OpenAI's publisher FAQ is reported to say that its browser agent uses ARIA labels and roles to understand pages, and that better accessibility helps it. — [Search Engine Journal](https://www.searchenginejournal.com/the-accessibility-tree-is-how-ai-agents-read-your-site-its-breaking/578171/) [secondary]
- Other agents work from screenshots, so on-screen legibility matters as well. — [Natzir](https://natzir.com/en/seo/web-agents-semantic-accessible-html/) [secondary]
- One report says a W3C discussion paper warns against repurposing alt text and semantics for machines at people's expense. — [flaschengeist.io](https://flaschengeist.io/articles/aria-for-people-not-agents) [secondary]

### Inferences
- Make two versions of each lead image: a text-free one for `og:image`/`primaryImageOfPage`, and the lettered poster for the page itself.
- Use inline SVG for interactive or themed diagrams and external `<img>` SVG for editorial pieces you want in image search. Google's list covers `img` `src`; inline SVG is not mentioned in the sources seen.
- Every figure in an infographic should also be HTML text. That serves screen readers, text-only crawlers, translation and quotation in AI answers at once.
- With AI search able to generate generic pictures, original data graphics and real documentation are likelier to earn a visit than stock-style art. This is a judgement, not a measured effect.

### Gaps
- No official source was found on exactly which signals Google Lens uses, or how much weight on-image text has.
- Google documentation on inline SVG indexing was not found.

## 4. How should AI-generated imagery be labelled?

### Takeaway
Label it visibly and embed it in metadata. Avoid photorealistic AI people in appeals altogether: charity evidence shows real trust costs, and a label does not fully repair them.

### Cited Findings
**Machine-readable labels**
- Google points creators of AI images to the IPTC Digital Source Type. Main values: `trainedAlgorithmicMedia` (generated by a trained model), `compositeSynthetic` (mix with synthetic parts), `algorithmicMedia` (pure algorithm, such as a formula). — [Google Image Metadata](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata); [IPTC](https://iptc.org/news/google-announces-use-of-iptc-metadata-for-generative-ai-images/)
- Google reminds publishers not to strip this metadata. — [IPTC](https://iptc.org/news/google-reminds-publishers-and-merchants-not-to-strip-metadata-from-images/)
- C2PA Content Credentials are a signed provenance record. A "durable" credential adds a watermark or fingerprint so the record can be recovered after metadata is stripped. — [C2PA Explainer](https://spec.c2pa.org/specifications/specifications/2.4/explainer/Explainer.html)
- C2PA released Deployment Guidance 1.0 on 8 July 2026. — [C2PA PDF](https://c2pa.org/wp-content/uploads/sites/33/2026/07/Content-Credentials-Deployment-Guidance.pdf). Specification 2.4 dates from April 2026; 2.5 is reported for October 2026. — [Wikipedia](https://en.wikipedia.org/wiki/Content_Credentials) [secondary]
- By 14 May 2026, 54 products from 31 companies had passed C2PA conformance. Routine processing can still remove the data. — [DAM Systems](https://www.digitalassetmanagementsystems.com/kb/content-credentials-c2pa/) [secondary]

**EU AI Act**
- Article 50 has applied since 2 August 2026. Generators already on the market had until 2 December 2026 to add machine-readable marking, under Regulation (EU) 2026/1744, in force 27 July 2026. — [Cuatrecasas](https://www.cuatrecasas.com/en/global/intellectual-property/art/digital-omnibus-ai-has-been-published); [nicfab](https://www.nicfab.eu/en/posts/digital-omnibus-ai-official-journal/) [secondary]. Pre-adoption articles citing 2 February 2027 are out of date.
- The final Code of Practice was published 10 June 2026, with EU icons. — [European Commission](https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content)
- Those publishing deepfakes must disclose them so that people can perceive it; metadata alone is not enough. A photorealistic portrait of an invented person can count. Evidently artistic work has a lighter duty, read narrowly. — [European Commission guidelines, OJ C/2026/6005](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AC_202606005); [Bird & Bird](https://www.twobirds.com/en/insights/2026/european-commission-adopts-final-guidelines-on-ai-act-article-50-transparency-obligations-first-impr)

**Public attitudes**
- Johns Hopkins (April to May 2026, over 2,000 Americans): 68% want labels on AI images and video. — [Johns Hopkins, 15 Jun 2026](https://hub.jhu.edu/2026/06/15/americans-strongly-support-regulations-on-ai/)
- DigiCert (2026, n=6,000): 67% want all AI content always labelled, yet 69% would trust labelled content less even without evidence it is false. — [DigiCert](https://www.digicert.com/resource-center/reports/2026-consumer-outlook-email-trust) (vendor survey)
- Charity ads: three experiments found AI-generated children's faces, once known to be AI, worked differently through empathy and guilt, and the authors urge caution. In extraordinary circumstances outcomes were similar to real images. — [Journal of Advertising, 2023](https://www.tandfonline.com/doi/full/10.1080/00913367.2023.2183285)
- UEA study of 171 AI images from 17 organisations: labelling did not protect them from backlash. In unlabelled campaigns, comments turned to whether the images were real instead of the cause. — [University of East Anglia](https://www.uea.ac.uk/about/news/article/new-research-warns-charities-against-ai-shortcut-to-empathy)

### Inferences
- Suggested policy: diagrammatic, abstract and typographic art may be AI-assisted and is labelled. People, places, damage and results are real, credited photographs or drawn illustration, never synthetic photos.
- Put a short visible credit in the caption ("Illustration made with AI, edited by a person"). Screen readers get it too, so it need not be repeated in alt.
- Hand-coded SVG drawn by an AI coding assistant is a grey area. A plain site-wide statement on how images are made is honest and cheap.
- Check that image compression keeps IPTC/C2PA data. Many optimisers strip it by default.

### Gaps
- Whether the EU guidelines say anything explicit about stylised illustration was not confirmed.
- No Reuters Institute or Pew 2026 figure specific to image labels was found.
- US state AI-labelling laws were not covered.

## 5. What is the environmental cost of image-heavy pages?

### Takeaway
Images are the bulk of many pages, so trimming them is worthwhile for speed, cost and access. Precise "grams of CO2 per page" claims are weak: network energy does not rise in step with data.

### Cited Findings
- Web Almanac 2025 (July 2025 crawl): the median home page loads 1,059 KB of images on desktop and 911 KB on mobile. In 2024 it was 1,054 KB and 900 KB. Median mobile inner page: 354 KB. — [Web Almanac 2025](https://almanac.httparchive.org/en/2025/page-weight); [2024](https://almanac.httparchive.org/en/2024/page-weight)
- Approximate median file by format, 2025 home pages: JPEG 43 to 49 KB, WebP 17 to 20 KB, AVIF, SVG and PNG about 7 KB each. — [Web Almanac 2025](https://almanac.httparchive.org/en/2025/page-weight). These are different images, not a like-for-like quality test.
- Browser support in 2026: WebP about 97%, AVIF about 93 to 96%, depending on the source. AVIF arrived in Safari 16.4 (2023). — [DEV, 2026](https://dev.to/swapfileio/is-avif-ready-for-production-in-2026-browser-support-and-real-trade-offs-4ani) [secondary]; live table at [caniuse](https://caniuse.com/avif)
- W3C's Web Sustainability Guidelines are Interest Group note-track work, not a W3C-endorsed standard. A dated draft was issued 16 October 2026. — [WSG draft, 16 Oct 2026](https://www.w3.org/TR/2026/DNOTE-web-sustainability-guidelines-20261016/)
- They ask for media resized and compressed per device, heavy media loaded only when needed, decoration only where it improves the experience, and alt text on non-decorative images, which also acts as a fallback when images do not load. — [WSG Quick Reference](https://w3c.github.io/sustainableweb-ig/docs/quickref.html); [WSG 2026 draft](https://www.w3.org/TR/2026/DNOTE-web-sustainability-guidelines-20260521/)
- Disputed: network energy is not directly proportional to data volume, and simple kWh/GB figures are insufficient for estimating real network energy (peer-reviewed, 2024). — [Mytton, Lundén and Malmodin, J. Industrial Ecology 28(4)](https://ideas.repec.org/a/bla/inecol/v28y2024i4p966-980.html)
- Published kWh/GB estimates have ranged from 0.004 to 136. — [Wholegrain Digital](https://www.wholegraindigital.com/blog/website-energy-consumption/)
- The popular Sustainable Web Design model still uses data transfer as its key input, because it is feasible to measure. — [Sustainable Web Design](https://sustainablewebdesign.org/estimating-digital-emissions/). One commenter put v4 results about 60% below v3. — [W3C mailing list, Jul 2024](https://lists.w3.org/Archives/Public/public-sustyweb/2024Jul/0001.html)

### Inferences
- Safe claim: "We keep pages light so they load on slow connections and older phones." Avoid: "This page emits X grams" unless the model and its uncertainty are stated.
- Default to optimised SVG for diagrams, icons and flat posters. Use AVIF with WebP or JPEG fallback through `picture` for photographs and texture. A very detailed SVG can outweigh a compressed raster, so compare both.
- Set a budget, for example under 350 KB of images on first load for an inner page, about the 2025 mobile median. Lazy-load below the fold, never the main image. Set width and height to stop layout shift.

### Gaps
- No robust source was found for the energy saved by SVG or AVIF over older formats at the user's device.

## 6. What favicon set and social preview sizes are needed?

### Takeaway
Ship SVG for browsers and PNG or ICO for Google. Google Search does not accept SVG favicons, as its August 2026 documentation made explicit.

### Cited Findings
- Google favicon rules: square, at least 8x8 px, with more than 48x48 recommended. One per hostname, at a stable URL. Googlebot must reach the home page and Googlebot-Image must reach the file. Display is not guaranteed. — [Google favicon docs](https://developers.google.com/search/docs/appearance/favicon-in-search)
- Accepted formats: BMP, GIF, ICO, PNG, JPEG, PPM, TIFF. The list was added in August 2026 (28 August per trade coverage), and Google says support itself did not change. SVG and WebP are absent. — [Google favicon docs](https://developers.google.com/search/docs/appearance/favicon-in-search); [SEO Handbook](https://seohandbook.co.uk/seo-news-updates/google-favicon-formats-documentation/)
- Safari gained SVG icon support, including favicons, in Safari 26.0 (September 2025). — [WebKit](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- Safari 26 is reported to ignore `prefers-color-scheme` inside SVG favicons (WebKit bug 309949); Chrome and Firefox are reported to honour it. — [svgmakerai](https://www.svgmakerai.com/blog/svg-favicon-dark-mode) [secondary]
- Common 2026 baseline: SVG, `/favicon.ico` fallback, 180x180 opaque apple-touch-icon, and manifest PNGs at 192 and 512 plus a separate maskable icon. — [Website Spec](https://specification.website/spec/foundations/favicons/); [Evil Martians](https://evilmartians.com/chronicles/how-to-favicon-in-six-files-that-fit-most-needs) [practitioner]
- Maskable safe zone: a centred circle with radius 40% of the icon width (80% diameter). — [W3C App Manifest](https://www.w3.org/TR/appmanifest/); [web.dev](https://web.dev/articles/maskable-icon)
- Social preview: 1200x630 (about 1.91:1) is the common default; X's large card is listed at 1200x675 and LinkedIn at 1200x627. — [screenhance, 2026](https://screenhance.com/blog/og-image-size-guide) [secondary]
- Pages that set `og:image` should also set `og:image:alt`. — [Open Graph protocol, via DEV](https://dev.to/grabbit/open-graph-image-sizes-and-dimensions-the-complete-2026-guide-1k16)

### Inferences
- Recommended files: `favicon.svg`; `favicon.ico` (16, 32, 48); `favicon-96.png` declared in a `<link rel="icon">` for Google; `apple-touch-icon.png` (180, solid background); `icon-192.png`; `icon-512.png`; `icon-maskable-512.png`; `site.webmanifest`.
- The mark must read on light and dark tabs without relying on a media query, because of the Safari limitation. Use a solid shape with its own background, and test at 16 px.
- Serve social previews as JPEG or PNG for safety. Because Google asks for text-free preferred images, keep lettering off the shared image and let the title and description carry the words.

### Gaps
- Bluesky and AVIF support for link previews were not confirmed, nor were platform sizes checked against official platform docs.

## 7. What makes recruitment posters work, and how should they be made accessible?

### Takeaway
Direct evidence on movement-recruitment posters is thin. The best related evidence favours one concrete action, placement where the choice happens, hope paired with a workable solution, and a personal ask as follow-up.

### Cited Findings
**Effectiveness**
- Posters at the point of decision change behaviour: US Community Guide found strong evidence for stair-use prompts, with increases in 10 of 11 studies (1980 to 2005). — [Community Guide](https://www.thecommunityguide.org/findings/physical-activity-point-decision-prompts-encourage-use-stairs). A 2010 update of 16 studies agreed. — [Soler et al.](https://profiles.wustl.edu/en/publications/point-of-decision-prompts-to-increase-stair-use-a-systematic-revi/)
- Fear messages work better with efficacy statements that say what to do (2015 meta-analysis). The authors stress the effect is still small and not a panacea. — [Tannenbaum et al.](https://pubmed.ncbi.nlm.nih.gov/26501228/); [APA](https://www.apa.org/news/press/releases/2015/10/fear-based-appeals.aspx). An older meta-analysis found strong fear with weak efficacy produced the most defensive reactions. — [Witte and Allen, 2000](https://pubmed.ncbi.nlm.nih.gov/11009129/)
- Climate images: impact pictures make the issue feel important but weaken people's sense they can act. Energy-future pictures raise that sense. Politicians and celebrities undermine importance. Few images do both. — [O'Neill et al., 2013](https://researchportalplus.anu.edu.au/en/publications/on-the-use-of-imagery-for-climate-change-engagement/)
- Contradicting evidence: a 2019 study found solution images felt positive but lowered personal motivation to change behaviour. — [Frontiers in Psychology, 2019](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.00960/pdf)
- A small field experiment (280 people, professional association, 2013): joining rose most after an email with social pressure, then a personalised email, and least after an impersonal one. — [Northwestern IPR working paper](https://www.ipr.northwestern.edu/documents/working-papers/2013/IPR-WP-13-12.pdf)
- Fliers with four random appeals given to 1,400 people in Mexico: selective material benefits for members worked best. — [Comparative Political Studies](https://journals.sagepub.com/doi/10.1177/0010414020919927)

**Accessible print**
- American Printing House: large print starts at 18 point. Between 12 and 18 point is only "enlarged". Sans-serif faces are generally easier to read. — [APH guidelines](https://www.aph.org/app/uploads/2022/04/Research-Based-Large-Print-Guidelines.pdf)
- American Council of the Blind: Arial, 18 point, not bold, for base text. — [ACB](https://www.acb.org/large-print-guidelines). UK practice (UKAAF) sets a 16 point minimum, ideally 18. — [UKAAF](https://webs.uab.cat/act/wp-content/uploads/sites/126/2017/03/ukaaf-creating-clear-print-and-large-print-documents.pdf)
- For full-size posters, one university guide suggests about 158 pt titles, 56 pt headings and 36 pt body, with a large-print handout beside the poster. — [Poster guidelines PDF](https://is.muni.cz/el/phil/jaro2014/KSCB034/AccessPosterPresenterguidelines.pdf)
- Avoid text over pictures, use strong contrast and keep layouts predictable. — [Sensory Trust, drawing on RNIB research](https://www.sensorytrust.org.uk/information/factsheets/access-information-print.html)
- RNIB advises offering campaign material in braille, audio or large print. — [RNIB, How to campaign accessibly](https://media.rnib.org.uk/documents/How_to_campaign_accessibly.pdf)

### Inferences
- Each poster: one idea, one real image or shape, one verb-led action, one short web address in large type, and a QR code. The QR must never be the only route, since a blind person may not know it is there.
- Build a series with roles: why it matters, what a better version looks like, who is already doing it, what you can do this week. This covers importance and ability across the set, since single images rarely do both.
- The Mexico and email studies suggest pairing posters with a tangible member benefit (skills, tools, a place in an event) and a personal invitation kit supporters can send.
- Publish each poster as a web page: HTML text of every word, a visual description, a large-print PDF, a low-ink version, a shareable text-free image, and a credit line. That page is also the searchable, citable object.
- Never rely on colour alone; use labels, pattern or position. Test in greyscale.

### Gaps
- No experiment was found that tests posters for social or environmental movement recruitment directly.
- No reliable source was found on QR size or placement for blind users, or on matt paper finish.
- The size of the stair-prompt effect across studies was not retrieved.

## 8. Practical checklist for one image (synthesis)

### Takeaway
One layered recipe serves blind readers, visual readers, search engines and AI without writing anything only for machines.

### Cited Findings
- The layers rest on [W3C complex images](https://www.w3.org/WAI/tutorials/images/complex/), [Google Image SEO](https://developers.google.com/search/docs/appearance/google-images), [Google Image Metadata](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

### Inferences
1. Decide the role first: decorative, functional, informative or complex.
2. Use `<img>` with width and height and a descriptive filename. Use CSS backgrounds only for decoration.
3. Alt: one sentence for its job on this page. No keyword lists, no "image of".
4. Visible caption: meaning, source, date, credit and how it was made.
5. Complex image: a real table or structured text beside it. State trends and numbers, and let the reader draw the conclusion.
6. `ImageObject` with creator, credit, licence and, for AI, digital source type. Match it to the visible credit.
7. `og:image`, `primaryImageOfPage` and `max-image-preview:large`, with a text-free lead image.
8. Contrast: 4.5:1 for normal text and 3:1 for meaningful shapes. Check zoom to 200% and narrow screens.
9. Test with keyboard, one desktop and one phone screen reader, images turned off, and greyscale. Then pay BLV reviewers for feedback on the main pieces.

### Gaps
- Automated tools detect missing alt but cannot judge whether it is useful, so human review cannot be skipped.
