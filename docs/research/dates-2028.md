# Candidate three-day windows in 2028 for a global rest movement

**How dates were checked (30 December 2026).** Weekdays: Python `datetime`. Hebrew dates: two independent libraries, `pyluach` and `@hebcal/core` 7.0.1. Equinox, solstice, full moon and sunset: `ephem`. Islamic dates: `hijridate` (Umm al-Qura calendar, not moon sighting). Public holidays: `python-holidays` 0.111, cross-checked for key dates against `date-holidays` 3.40.1. "Computed" below means this set-up. The cloud session blocked direct page opening for UN, NASA, Hebcal, timeanddate, RFC Editor and similar sites, so web citations rest on search-result extracts of those pages, not a full read. Open each link once before publishing a claim on the site.

## Which windows rank highest, and why?

### Takeaway
The best fit is the equinox weekend, **Friday 22 to Sunday 24 September 2028**, opened at local sunset on Thursday 21 September, the International Day of Peace. Sunset Thursday to sunset Sunday is about 72 hours and costs most people one day off. The strongest alternative, and the safest on interfaith grounds, is **Friday 8 to Sunday 10 December 2028**: Sunday is the 80th anniversary of the Universal Declaration of Human Rights, whose Article 24 is the right to rest.

### Cited Findings

**Ranked list**

| Rank | Window (2028) | Why this date, in one line | Days off needed | Main risk |
|---|---|---|---|---|
| 1 | Fri 22 to Sun 24 Sep (opens sunset Thu 21) | Peace Day, equinox, Sabbath and the first days of the seventh-year sabbatical meet | Usually 1 | It is Rosh Hashanah |
| 2 | Fri 8 to Sun 10 Dec | 80 years of the human right to rest | Usually 1; 0 in Italy, Spain, Portugal, Argentina and others | Year-end pressure; northern winter |
| 3 | Fri 25 to Sun 27 Aug, or Sat 26 to Mon 28 | 100 years since nations signed a pact renouncing war | 1; 0 for Sat to Mon in England and the Philippines | The pact failed; holiday season |
| 4 | Sat 2 to Mon 4 Sep | Labor Day; computed Olympic Truce window ends Sun 3 | 0 in US and Canada | North American story |
| 5 | Sat 29 Apr to Mon 1 May | The eight-hour day movement; May Day falls on Monday | 0 in many countries | Will read as part of a US strike call |
| 6 | Fri 17 to Sun 19 Mar | World Sleep Day, days before the equinox | 1; 0 in Ireland | Date not yet announced |
| 7 | Sat 17 to Mon 19 Jun | Juneteenth, then the solstice on Tuesday | 0 in US | Appropriation |
| 8 | Fri 21 to Sun 23 Jul | Total solar eclipse on Saturday | Usually 1 | Regional; mid-Olympics |
| 9 | Fri 14 to Sun 16 Jul | Matariki, and the Olympics open | 0 in New Zealand | Not ours to borrow |
| 10 | Sun 27 to Tue 29 Feb | The extra day | 2 | Awkward midweek date; Eid and Carnival |

Weekdays are computed. Country day-off claims come from [python-holidays](https://github.com/vacanza/holidays) and are cross-checked below where marked.

**1. Friday 22 to Sunday 24 September.** Full evidence is in the next section.
- Who can take part: weekend plus one weekday for most. Friday 22 September is projected as Autumnal Equinox Day in Japan in both holiday libraries ([python-holidays](https://github.com/vacanza/holidays), [date-holidays](https://github.com/commenthol/date-holidays)), giving a three-day weekend. The date is not officially declared until February of the previous year, so expect confirmation in [February 2027](https://www.wikipedia.com/wiki/Autumnal_Equinox_Day).
- Both libraries also list Saudi National Day (Saturday 23) and South Africa's Heritage Day (Sunday 24, observed Monday 25), so South Africa has a Saturday to Monday weekend. Malta's Independence Day is Thursday 21 ([date-holidays](https://github.com/commenthol/date-holidays)).
- New Zealand clocks go forward on Sunday 24 September, so sunset to sunset there is 73 clock hours, about 72 elapsed (computed from the IANA time zone database; [reference](https://www.iana.org/time-zones)).

**2. Friday 8 to Sunday 10 December.**
- The Declaration was adopted on 10 December 1948, by General Assembly resolution 217 A (III). Article 24: "Everyone has the right to rest and leisure, including reasonable limitation of working hours and periodic holidays with pay." — [UN](https://www.un.org/en/universal-declaration-human-rights/)
- 10 December 2028 is a Sunday and the 80th anniversary (computed).
- Article 24 grew from the labour movement and early international labour law — [Columbia University](https://ccnmtl.columbia.edu/projects/mmt/udhr/article_24/introduction.html)
- Friday 8 December (Immaculate Conception) is a holiday in Italy, Spain and Argentina in both libraries ([date-holidays](https://github.com/commenthol/date-holidays)). `python-holidays` also lists it for Portugal, Austria, Chile, Colombia, Peru, Paraguay, Panama and the Philippines.
- Hanukkah's first day is 13 December, so it begins the evening of 12 December, after the window (computed with [pyluach](https://github.com/simlist/pyluach)). The US election is five weeks past.

**3. The August centenary.**
- The Kellogg-Briand Pact was signed in Paris on 27 August 1928. It renounced "war as an instrument of national policy" — [US State Department, Office of the Historian](https://history.state.gov/milestones/1921-1936/kellogg)
- It had no means of enforcement and did not prevent the Second World War, but later supported the trials of German leaders — [Wikipedia](https://en.wikipedia.org/wiki/Kellogg%E2%80%93Briand_Pact)
- 27 August 2028 is a Sunday (computed) and the last day of the Los Angeles Paralympics — [IOC](https://olympics.com/ioc/news/la28-countdown-begins-as-olympic-games-dates-confirmed-for-14-to-30-july)
- Monday 28 August is a holiday in England and the Philippines ([python-holidays](https://github.com/vacanza/holidays); the Philippines also in [date-holidays](https://github.com/commenthol/date-holidays)).

**4. Labor Day weekend, 2 to 4 September.**
- Labor Day is Monday 4 September 2028 — [FedPayScale, reproducing the US government schedule](https://fedpayscale.org/holidays/2028/). Canada shares the date ([date-holidays](https://github.com/commenthol/date-holidays)).
- It grew from an 1882 New York parade and became federal law in 1894, around the Pullman strike — [History.com](https://www.history.com/articles/labor-day-pullman-railway-strike-origins)
- The Paris truce ran from seven days before the Olympics to seven days after the Paralympics — [Olympics.com](https://olympics.com/en/paris-2024/the-games/olympic-paralympic-games/olympic-truce)

**5. May Day weekend, 29 April to 1 May.**
- US unions set 1 May 1886 as the target date for the eight-hour day. The Haymarket events that followed are generally treated as the origin of International Workers' Day — [Wikipedia](https://en.wikipedia.org/wiki/Haymarket_affair), [History.com](https://www.history.com/articles/remembering-the-haymarket-riot)
- `python-holidays` lists 1 May 2028 as a holiday in 181 of the 250 countries and territories it covers ([python-holidays](https://github.com/vacanza/holidays)). Many northern countries therefore get three days.
- The United Auto Workers timed contracts to end on 30 April 2028 and asked other unions to align for 1 May — [UAW](https://may1.uaw.org/), [Bloomberg Law](https://news.bloomberglaw.com/daily-labor-report/uaw-urges-all-unions-in-us-to-prepare-for-may-day-2028-strikes), [Labor Notes](https://labornotes.org/node/7413)

**6. World Sleep Day weekend, 17 to 19 March.**
- World Sleep Day is the Friday before the March equinox — [Wikipedia](https://www.wikipedia.org/wiki/World_Sleep_Day). That gives Friday 17 March 2028 — [Awareness Days projection](https://www.awarenessdays.com/awareness-days-calendar/world-sleep-day/). The March equinox is 20 March, 02:17 UTC (computed).
- Friday 17 March is also St Patrick's Day, a public holiday in Ireland ([date-holidays](https://github.com/commenthol/date-holidays)).
- US clocks go forward on Sunday 12 March, five days earlier (computed). This makes a natural lesson about lost sleep.

**7. Juneteenth weekend, 17 to 19 June.**
- Juneteenth is Monday 19 June 2028 — [Federal calendar reproduction](https://fedratecalc.com/2028-calendar/), [date-holidays](https://github.com/commenthol/date-holidays)
- The June solstice is Tuesday 20 June, 20:02 UTC (computed), so it falls outside the weekend.
- Companies faced strong criticism for commercialising the day; Walmart withdrew a Juneteenth ice cream — [NPR](https://www.npr.org/2022/06/17/1101017257/juneteenth-products-companies-problematic)

**8. Eclipse weekend, 21 to 23 July.**
- A total solar eclipse on Saturday 22 July 2028 crosses Australia and New Zealand — [NASA path table](https://eclipse.gsfc.nasa.gov/SEpath/SEpath2001/SE2028Jul22Tpath.html). Greatest duration is 5 min 10 s — [EclipseWise](https://eclipsewise.com/solar/SEprime/2001-2100/SE2028Jul22Tprime.html)
- Sydney is in the path. Its last total eclipse was in 1857 and its next is in 2858 — [Wikipedia](https://en.wikipedia.org/wiki/Solar_eclipse_of_July_22,_2028)
- It falls during the Olympics (14 to 30 July) — [IOC](https://olympics.com/ioc/news/la28-countdown-begins-as-olympic-games-dates-confirmed-for-14-to-30-july)

**9. Matariki weekend, 14 to 16 July.**
- Matariki is Friday 14 July 2028, set in New Zealand law through 2052 — [Newswire NZ](https://newswire.co.nz/public-holidays/2028-dates/), [New Zealand Herald on the 30-year schedule](https://www.nzherald.co.nz/rotorua-daily-post/news/always-a-friday-matariki-public-holiday-dates-for-next-30-years-announced/KNM6FV2FWOZM6SMQN5HPRY33SQ)
- Official values include unity, sharing, feasting and environmental awareness — [Newshub](https://www.newshub.co.nz/home/new-zealand/2021/07/government-announces-matariki-public-holiday-dates-for-next-30-years.html). No source found frames it as a day of "rest".
- The Olympics open the same day — [IOC](https://olympics.com/ioc/news/la28-countdown-begins-as-olympic-games-dates-confirmed-for-14-to-30-july)

**10. Leap day window, 27 to 29 February.**
- 29 February 2028 is a Tuesday. The last Tuesday leap day was in 2000 and the next is in 2056 (computed).
- Salaried workers usually get no extra pay for the extra day — [CBS News](https://www.cbsnews.com/news/are-you-working-for-free-on-leap-day)
- It overlaps Carnival Tuesday in countries such as Argentina and Panama, and estimated Eid al-Fitr holidays (first day about 26 or 27 February, **depends on moon sighting**) ([python-holidays](https://github.com/vacanza/holidays)).

**Useful for the calendar, not ranked as launch windows**

| Date (2028) | What | Note |
|---|---|---|
| Fri 3 to Sat 4 Mar | Global Day of Unplugging | Projected from its [first-weekend-of-March, sundown-to-sundown pattern](https://www.nationaldaycalendar.com/march/global-day-of-unplugging-sundown-to-sundown-march-1-2). Not announced |
| Sun 26 Mar | Nyepi, Bali's Day of Silence, 6 am to 6 am | [Bali.com](https://bali.com/bali-travel-guide/culture-religion-traditions/nyepi-balinese-new-year), [Public Holidays Indonesia](https://publicholidays.co.id/?p=50). Same day European clocks go forward (computed) |
| 2, 8 or 9 May | Vesak | Varies by country: 2 May in Korea and Hong Kong and 9 May in Singapore ([python-holidays](https://github.com/vacanza/holidays)); [8 May in Cambodia](https://publicholidays.asia/?p=6946). Full moon 8 May, 19:49 UTC (computed). **Lunar: confirm by country** |
| About May to June | Ga month of quiet before Homowo, Accra | [Dates set each year by the Traditional Council](https://www.graphic.com.gh/news/general-news/ga-traditional-council-sets-may-12-to-june-12-for-annual-ban-on-drumming-and-noise-making.html). **No 2028 date can be given** |
| Sun 25 Jun | 160 years since the first US federal eight-hour law (25 June 1868) | [Account of the 1868 law](https://profleroy.blogspot.com/2016/09/eight-hour-work-day-first-wage-hour-law.html); [Grant's 1869 proclamation](https://millercenter.org/the-presidency/presidential-speeches/may-19-1869-proclamation-establishing-eight-hour-workday) |
| Sun 29 Oct | European clocks go back: a 25-hour day | EU repeal is [stalled](https://www.euronews.com/2026/10/22/eu-planned-to-scrap-clock-changes-why-are-they-still-happening), so the rule stands for now |
| Sun 5 Nov | US clocks go back | Two days before the election |
| Thu 21 Dec | December solstice, 08:19 UTC | Computed |
| March to April | 10 years since an eight-week four-day-week trial with 240 staff in New Zealand | [AUT](https://www.aut.ac.nz/news/stories/four-day-work-week-gets-the-tick) |
| All year | About 100 years since Keynes's talk predicting a 15-hour week | Sources conflict: [1928 talk to students](https://www.barcelona.cat/metropolis/en/contents/keyness-unfulfilled-promise) or [1930 publication](https://www.marxists.org/reference/subject/economics/keynes/1930/our-grandchildren.htm). Say "a talk he gave from 1928, published in 1930" only after checking |

### Inferences
- Rank 1 leads because each element is itself about stopping: ceasefire, balance of day and night, weekly rest, and a year of release. No other window combines four.
- Rank 2 is the simplest answer to "why this date?": it is the anniversary of the sentence that made rest a human right. It could also close a campaign that opens in September, 11 weeks earlier.
- Applying the Paris formula, the 2028 truce would run about 7 July to 3 September. The UN has not adopted a 2028 resolution, which would be expected in autumn 2027.
- US politics: the September window is six to seven weeks before the 7 November election. Minnesota opens in-person absentee voting [46 days before](https://sos.mn.gov/elections-voting/other-ways-to-vote/vote-early-in-person/), which computes to 22 September. Messaging should be clearly non-partisan.
- Three days off is not available to everyone. Nurses, carers, farm and shop workers, and people in informal work will need smaller or shifted versions in every window.
- Juneteenth and Matariki have their own meaning and custodians. List them in the calendar with credit; do not launch on them.

### Gaps
- No official Olympic Truce resolution, World Sleep Day date or Japanese equinox holiday notice for 2028 exists yet in the results.
- UN high-level week dates, 2028 sports finals and school calendars for September 2028 were not verified.
- The 1889 decision to make 1 May international was not confirmed by a source found here.
- Few African or Indigenous rest traditions have reliable 2028 dates. Homowo and similar dates need local authorities.

## Does the September lead hold: Peace Day, equinox, Rosh Hashanah, Sabbath and Shmita year together?

### Takeaway
Yes. All five fall between sunset on Wednesday 20 September and nightfall on Saturday 23 September 2028. The Friday to Sunday version includes the equinox, the second day of Rosh Hashanah and the Sabbath; it touches Peace Day only if it opens on Thursday evening.

### Cited Findings

| When | What | Check |
|---|---|---|
| Wed 20 Sep, sunset | Rosh Hashanah 5789 and the Shmita year begin | Both Hebrew libraries; [Chabad](https://www.chabad.org/library/article_cdo/aid/538797/jewish/When-is-the-next-Sabbatical-year.htm) gives 20 Sep 2028 to 9 Sep 2029 |
| Thu 21 Sep | International Day of Peace; Rosh Hashanah day 1 | [UN](https://www.un.org/en/events/peaceday/2014); [Hebcal](https://www.hebcal.com/holidays/rosh-hashana-2028) |
| Fri 22 Sep, **11:45 UTC** | September equinox; Rosh Hashanah day 2 | Computed 11:45:17; [Wikipedia table](https://wikiwand.com/en/articles/Southward_equinox) and [Star Walk](https://starwalk.space/en/news/spring-equinox-first-day-of-spring) give 11:45. The [Almanac](https://cdn.almanac.com/content/first-day-fall-autumnal-equinox) gives 11:44 |
| Fri 22 Sep sunset to Sat 23 Sep nightfall | Sabbath: Shabbat Shuvah, the Sabbath of Return | `@hebcal/core` |
| Sun 24 Sep | Fast of Gedaliah | `@hebcal/core` |

- **Peace Day.** Created by resolution 36/67 in 1981. Resolution 55/282 in 2001 fixed it on 21 September and made it a day of global ceasefire and non-violence, observed on that date from 2002 — [UN background](https://www.un.org/en/events/peaceday/2012/background.shtml), [UN text](https://documents.un.org/doc/undoc/gen/n00/576/09/pdf/n0057609.pdf)
- **Rarity (computed).** From 1901 to 2150, 5789 is the only Shmita year whose first day is 21 September. Rosh Hashanah alone meets that date more often: day 1 or 2 also did in 1990, 1998 and 2017, and will in 2047.
- **Balance of light (computed).** On 22 September the day lasts 12h07m to 12h11m in London, New York, Los Angeles, Nairobi, Jerusalem, Tokyo, Sydney, Auckland and Honolulu. Say "nearly equal", not "exactly equal".
- **What Shmita means.** The word means "release". Land lies fallow, debts are forgiven, and other farming and economic practices apply in the seventh year — [My Jewish Learning](https://www.myjewishlearning.com/article/what-is-shemita-the-sabbatical-year/), [Hazon Shmita Sourcebook](https://hazon.org/wp-content/uploads/2013/10/Shmita_Sourcebook_First_Edition_Oct20131.pdf)
- **How it is counted.** A Hebrew year divisible by seven is a Shmita year; 5789 = 7 x 827. The last was 5782 (2021 to 2022) — [Adamah](https://adamah.org/?p=10067) confirms 2028 to 2029 as next.
- **Count caveat.** Medieval authorities differed on the count. Accepted practice follows the Geonim — [Etzion yeshiva](https://www.etzion.org.il/en/node/28941), [Sefaria source sheet](https://www.sefaria.org/sheets/353689)
- **A three-day pause already exists.** When a two-day festival falls on Thursday and Friday, observant Jews go straight into the Sabbath: three days without work or technology — [Tablet](https://www.tabletmag.com/jewish-life-and-religion/79511/overtime), [Times of Israel](https://blogs.timesofisrael.com/return-of-the-three-day-conundrum/). September 2028 is such a year.
- **Universal reading.** Rosh Hashanah is also called the birthday of the world, and some rabbis stress its meaning for all humanity — [Jerusalem Post](https://www.jpost.com/judaism/rosh-hashanah-marking-the-worlds-birthday-641766), [South African Jewish Report](https://www.sajr.co.za/today-is-the-birthday-of-the-world/)

**How others handled the clash**
- In 2023 a New York climate march fell on the second day of Rosh Hashanah. Organisers chose the date knowingly and said so on the [event page](https://actionnetwork.org/events/march-to-end-fossil-fuels-2?clear_id=true). Jewish partners expressed disappointment, and some still took part — [JTA](https://www.jta.org/2023/08/21/united-states/a-massive-climate-march-is-scheduled-for-rosh-hashanah-jewish-activists-give-it-a-pass)
- In 2017 the March for Racial Justice, set for Yom Kippur, called it "a grave and hurtful oversight on our part" and looked for ways to include Jews — [JTA](https://www.jta.org/2017/08/16/united-states/march-for-racial-justice-scheduled-for-yom-kippur-seeks-ways-to-include-jews)
- University of Denver guidance: acknowledgement plus apology is better than hoping no one notices; check an interfaith calendar before finalising — [Best practices PDF](https://liberalarts.du.edu/sites/default/files/2021-05/7_Best_Practices_Interfaith_202105.pdf)
- The University of Minnesota advises against important deadlines and events on observed holy days — [UMN](https://diversity.umn.edu/interfaith-calendar)

### Inferences
- **Friday to Sunday beats Thursday to Saturday.** Thursday to Saturday usually costs two working days and drops Sunday. Opening at sunset on Thursday keeps the Peace Day link.
- **Sensitivities to plan for:**
  1. Observant Jews will be at synagogue and offline. They can share the rest, but not sign up, post, join a livestream or meet a deadline from sunset on 20 September to nightfall on 23 September.
  2. A holy day is not a "day off". Do not use the shofar, prayers or Hebrew greetings as decoration.
  3. Shmita's land rules apply in the Land of Israel, and the present region is in conflict. Readers may see politics in the pairing with Peace Day. Keep the claim to rest, release and ceasefire for everyone.
  4. Shmita has been used in failed [market-crash prophecies](https://www.christianpost.com/news/blood-moons-came-and-went-and-still-no-collapse-what-will-they-say-next-170910/). Avoid prophecy, countdown or "cosmic alignment" language.
- **Practical steps:** ask rabbis and Jewish environmental groups before announcing; state the overlap openly; make taking part require no phone; hold live events and pledge deadlines before 20 September or on the evening of 24 September; credit Shabbat and Shmita as Jewish teachings; offer a second date (8 to 10 December).
- **Other faiths:** 21 September is 2 Jumada al-Awwal 1450 on the computed Islamic calendar, with no major festival in the libraries. Friday prayers fall on day one. Hindu Navaratri is likely under way: sources put its start at [19](https://panchang.astrosage.com/festival/navratri/sharad-navratri?date=2028) or [20 September](https://days.to/navratri/2028). **Lunar: confirm locally.** Yom Kippur is 30 September, a week later.
- Suggested plain answer to "why this date?": "In September 2028 the world's day of ceasefire, the balance of day and night, and an ancient seventh year of rest arrive in the same three days."

### Gaps
- No rabbi or Jewish organisation has been asked. This is the most important open step.
- No source was found on how non-Jews are invited into Shmita projects.
- Whether 21 September is a holiday where launch partners live was checked by library only.

## Which holidays create three-day weekends in 2027 and 2028?

### Takeaway
Every country checked has some, but the number varies widely. May Day 2028 and Christmas 2028 give the broadest shared weekends. Data below is ready to seed the calendar but needs a check against government pages.

### Cited Findings
Runs of three or more days off, from [python-holidays](https://github.com/vacanza/holidays) 0.111. England, New South Wales and Ontario stand in for the UK, Australia and Canada. National holidays only elsewhere. New Year runs crossing a year end are split.

| Country | 2027 (excluding 1 to 3 January) | 2028 |
|---|---|---|
| United States | 16-18 Jan, 13-15 Feb, 29-31 May, 18-20 Jun, 3-5 Jul, 4-6 Sep, 9-11 Oct, 24-26 Dec | 15-17 Jan, 19-21 Feb, 27-29 May, 17-19 Jun, 2-4 Sep, 7-9 Oct, 10-12 Nov, 23-25 Dec |
| Canada (Ontario) | 13-15 Feb, 26-28 Mar, 22-24 May, 4-6 Sep, 9-11 Oct, 25-28 Dec | 1-3 Jan, 19-21 Feb, 14-16 Apr, 20-22 May, 2-4 Sep, 7-9 Oct, 23-26 Dec |
| England | 26-29 Mar, 1-3 May, 29-31 May, 28-30 Aug, 25-28 Dec | 1-3 Jan, 14-17 Apr, 29 Apr-1 May, 27-29 May, 26-28 Aug, 23-26 Dec |
| Ireland | 30 Jan-1 Feb, 27-29 Mar, 1-3 May, 5-7 Jun, 31 Jul-2 Aug, 23-25 Oct | 5-7 Feb, 17-19 Mar, 15-17 Apr, 29 Apr-1 May, 3-5 Jun, 5-7 Aug, 28-30 Oct, 23-26 Dec |
| Australia (NSW) | 26-29 Mar, 24-26 Apr, 12-14 Jun, 2-4 Oct, 25-28 Dec | 1-3 Jan, 14-17 Apr, 10-12 Jun, 30 Sep-2 Oct, 23-26 Dec |
| New Zealand | 6-8 Feb, 26-29 Mar, 24-26 Apr, 5-7 Jun, 25-27 Jun, 23-25 Oct, 25-28 Dec | 1-4 Jan, 5-7 Feb, 14-17 Apr, 3-5 Jun, 14-16 Jul, 21-23 Oct, 23-26 Dec |
| South Africa | 20-22 Mar, 26-29 Mar, 7-9 Aug, 24-26 Sep, 25-27 Dec | 14-17 Apr, 29 Apr-1 May, 16-18 Jun, 23-25 Sep, 23-26 Dec |
| Germany | 26-29 Mar, 15-17 May | 14-17 Apr, 29 Apr-1 May, 3-5 Jun, 23-26 Dec |
| France | 27-29 Mar, 15-17 May, 30 Oct-1 Nov | 15-17 Apr, 29 Apr-1 May, 6-8 May, 3-5 Jun, 14-16 Jul, 23-25 Dec |
| Italy | 27-29 Mar, 2-4 Oct, 30 Oct-1 Nov | 15-17 Apr, 29 Apr-1 May, 2-4 Jun, 8-10 Dec, 23-26 Dec |
| Spain | 26-28 Mar, 30 Oct-1 Nov, 4-6 Dec | 14-16 Apr, 29 Apr-1 May, 8-10 Dec, 23-25 Dec |
| Brazil | 26-28 Mar, 13-15 Nov | 14-16 Apr, 21-23 Apr, 29 Apr-1 May, 18-20 Nov, 23-25 Dec |
| Mexico | 30 Jan-1 Feb, 13-15 Mar, 13-15 Nov | 5-7 Feb, 18-20 Mar, 29 Apr-1 May, 18-20 Nov, 23-25 Dec |
| Japan | 9-11 Jan, 20-22 Mar, 1-5 May, 17-19 Jul, 18-20 Sep, 9-11 Oct | 8-10 Jan, 11-13 Feb, 18-20 Mar, 3-7 May, 15-17 Jul, 11-13 Aug, 16-18 Sep, 22-24 Sep, 7-9 Oct, 3-5 Nov |
| India (national) | 26-28 Mar, 17-19 Apr, 15-17 May*, 29-31 Oct | 1-3 Apr, 7-9 Apr, 14-16 Apr, 6-8 May*, 4-6 Aug*, 30 Sep-2 Oct, 23-25 Dec |
| China** | 5-14 Feb, 3-5 Apr, 1-5 May, 1-7 Oct | 1-3 Jan, 25-30 Jan, 29 Apr-2 May, 27-29 May, 30 Sep-4 Oct |
| South Korea | 6-9 Feb, 27 Feb-1 Mar, 1-3 May, 17-19 Jul, 14-16 Aug, 14-16 Sep, 2-4 Oct, 9-11 Oct, 25-27 Dec | 26-30 Jan, 29 Apr-2 May, 5-7 May, 15-17 Jul, 30 Sep-5 Oct, 7-9 Oct, 23-25 Dec |
| Nigeria | 26-29 Mar, 1-3 May, 15-18 May*, 12-14 Jun, 14-16 Aug*, 1-3 Oct, 25-28 Dec | 1-3 Jan, 26-29 Feb*, 14-17 Apr, 29 Apr-1 May, 6-9 May*, 10-12 Jun, 4-6 Aug*, 30 Sep-2 Oct, 23-26 Dec |
| Kenya | 26-29 Mar, 9-11 Oct, 11-13 Dec, 25-27 Dec | 14-17 Apr, 29 Apr-1 May, 20-22 Oct, 23-26 Dec |

\* Includes an Islamic holiday estimated by calculation; depends on moon sighting.
\** China announces make-up working days each year. The 2027 and 2028 patterns are not final.

30 December 2028 to 1 January 2029 is a three-day run in every country above except where local rules differ.

### Inferences
- A useful calendar feature is the "bridge": show where one day off creates four. The same script can produce it.
- Show weekends by country. Several countries, such as Egypt, rest on Friday and Saturday.

### Gaps
- Government pages were not opened for each country. State, province and region holidays are missing.
- The two libraries disagree in places. For example, `date-holidays` returned no Nyepi or Thai Visakha Bucha for 2028, while `python-holidays` did.

## Which open datasets allow reuse on a static site?

### Takeaway
Use `python-holidays` (MIT) to generate a JSON file at build time. It has the simplest licence, needs no live service and marks estimated lunar dates.

### Cited Findings

| Dataset | Licence | Fit for a static site |
|---|---|---|
| [python-holidays](https://github.com/vacanza/holidays) | [MIT](https://raw.githubusercontent.com/vacanza/holidays/dev/LICENSE) | Best. 250 country and territory codes in 0.111; labels "(estimated)" and "(observed)" |
| [date-holidays](https://github.com/commenthol/date-holidays) (JavaScript) | Code ISC; data CC BY-SA. The package and data file say 4.0, the README says 3.0 | Usable with attribution and share-alike on the data. The data file is about 840 KB |
| [Nager.Date](https://github.com/nager/Nager.Date) | Repository [MIT](https://raw.githubusercontent.com/nager/Nager.Date/main/LICENSE) | The README says the public API needs no key, but the NuGet package and Docker image need a licence key. Now at nagerholidays.com, over 200 countries |
| [@hebcal/core](https://github.com/hebcal/hebcal-es6) | GPL-2.0-or-later (package file) | Good for checking. Avoid shipping it in the site's code unless GPL terms suit |

- Two API directories say the Nager API does not allow direct browser calls (CORS) — [directory listing](https://matrix-db-api-directory.pages.dev/api/nagerdate). Not confirmed by the project.

### Inferences
- Build-time generation also protects privacy: no visitor data goes to a third party, and it works on shared hosting.
- Store with each date: source, retrieval date, and a status of fixed, projected or moon-dependent. Regenerate at least twice a year.

### Gaps
- Nager.Date's API terms of use could not be opened.

## How are .ics files, Google Calendar links and Outlook links built?

### Takeaway
Offer a downloadable .ics file as the main route, because only it carries your own reminders. Add Google and Outlook links for convenience; they pre-fill the event and notes but use the guest's default reminders.

### Cited Findings
- **All-day events.** `DTSTART` and `DTEND` can be dates without times. The end is non-inclusive, so a Friday to Sunday event ends on Monday's date — [RFC 5545, DTEND](https://icalendar.org/iCalendar-RFC-5545/3-8-2-2-date-time-end.html). A [Mozilla discussion](https://bugzilla.mozilla.org/show_bug.cgi?id=357272) notes the RFC wording is unclear for date values; the next-day convention is what Google documents below.
- **Floating time.** A local time without a time zone is read as floating, meaning the same clock time everywhere. A named zone uses `TZID` with a `VTIMEZONE` block — [RFC 5545](https://rfc-editor.org/rfc/rfc5545)
- **Reminders.** `VALARM` with a `TRIGGER` such as `-P21D`. Outlook ignores alarms whose trigger is not a duration — [Microsoft](https://msdn.microsoft.com/en-us/library/908dc008-2a3a-48c1-88d0-633cdc0aaeee)
- **Google link.** `https://calendar.google.com/calendar/render?action=TEMPLATE` with `text`, `dates`, `details`, `location`, `ctz` (time zone) and `add` (guest emails). All-day dates use the following day as the end — [community documentation, tested August 2026](https://github.com/InteractionDesignFoundation/add-event-to-calendar-docs/blob/main/services/google.md)
- **Outlook link.** `https://outlook.live.com/calendar/deeplink/compose` (or `outlook.office.com`) with `path=/calendar/action/compose`, `rru=addevent`, `subject`, `startdt`, `enddt`, `body`, `location`, `allday=true`. The `reminder` parameter has no effect. There is no official documentation — [community documentation](https://github.com/InteractionDesignFoundation/add-event-to-calendar-docs/blob/main/services/outlook-web.md)
- Keep links under about 2,000 characters — [same source](https://github.com/InteractionDesignFoundation/add-event-to-calendar-docs/blob/main/services/outlook-web.md)

**Example .ics** (parsed without errors using the Python [`icalendar`](https://github.com/collective/icalendar) library; not yet tested in real calendar apps)

```
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Example//Rest Calendar//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:rest-2028-09-22@example.org
DTSTAMP:20270101T000000Z
SEQUENCE:0
DTSTART;VALUE=DATE:20280922
DTEND;VALUE=DATE:20280925
SUMMARY:Three days of rest
DESCRIPTION:How to prepare:\n1. Ask for Friday off\n2. Tell one friend
TRANSP:TRANSPARENT
BEGIN:VALARM
ACTION:DISPLAY
DESCRIPTION:Three weeks to go: ask for Friday off
TRIGGER:-P21D
END:VALARM
BEGIN:VALARM
ACTION:DISPLAY
DESCRIPTION:Tomorrow we stop
TRIGGER:-PT15H
END:VALARM
END:VEVENT
END:VCALENDAR
```

Matching links:

```
https://calendar.google.com/calendar/render?action=TEMPLATE&text=Three%20days%20of%20rest&dates=20280922/20280925&details=How%20to%20prepare%3A%20ask%20for%20Friday%20off
https://outlook.live.com/calendar/deeplink/compose?path=/calendar/action/compose&rru=addevent&allday=true&startdt=2028-09-22&enddt=2028-09-25&subject=Three%20days%20of%20rest&body=How%20to%20prepare%3A%20ask%20for%20Friday%20off
```

### Inferences
- **Time zones.** Use all-day dates for the rest itself, so it is Friday to Sunday wherever the guest lives. Use UTC (`...Z`) for single worldwide moments: the equinox is `20280922T114500Z`. For "opens at sunset", calculate the time for the guest's chosen city in the browser.
- **File rules.** Use CRLF line endings, escape commas and semicolons, fold long lines, and keep the `UID` unchanged so a later file with a higher `SEQUENCE` can update the event.
- **Notes.** Put preparation tips in `DESCRIPTION`, `details` and `body`, with one link back.
- **Inviting others.** Let guests share the link or file, or add people inside their own calendar. The site then never collects a friend's email address.
- **Subscription.** A hosted .ics feed (`webcal://`) lets corrected dates reach subscribers, which suits lunar holidays.

### Gaps
- The RFC text itself could not be opened. Exact behaviour of all-day end dates in Outlook links, and whether each app keeps imported alarms, should be tested on real accounts and phones.
