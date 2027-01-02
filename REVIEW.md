# Pre-repository review
Reviewed 18 December 2026; source: Dutch-HR-Playground-2027-v32.html; fixes ported to the modular GitHub repository.

## Verified legal basics
- BW 7:652: no probation for a contract of six months or less; generally at most one month for fixed-term contracts longer than six months but shorter than two years; permanent contracts may have up to two months. Written and equal terms required; check any applicable lawful exception.
- BW 7:634: 160 statutory hours per full year for a 40-hour week; 20 days for a five-day schedule, prorated for partial years.
- 2027 standard HSM under 30: €4,523 gross monthly excluding holiday allowance; 30+: €6,168; reduced criterion €3,241 if applicable. €4,400 is €123 below the under-30 criterion. Market rate and sponsor requirements remain separate.
- A regular German work residence permit does not by itself establish Dutch work authorisation. An actual Dutch application and permission remain open; the offer is conditional.
- For new expat scheme participants in 2027 the maximum is 27%, subject to eligibility; it is not a condition of work permission. The 2027 salary norm is more than €53,887 a year, or €40,961 under 30 with a qualifying master's degree. Residence over 150 km from the border must cover more than 16 of the 24 months before the first Dutch workday.
- Berlin event (story rule): Alex comes on the highly skilled migrant route, which covers work in the Netherlands. Work done in Berlin raises German permit, payroll and social security questions, so checking those first is scored as correct. Company policy in the story: Dutch permit first, then the start in Amsterdam.

## Targeted revisions in this repository-ready copy
- Corrected the Berlin responses and distinguished policy, pending cross-border checks and unverified start. Included Berlin in decision results.
- Avoided reference to the discrepant English IND news page (listed €4,323 when checked); retained the official Gazette, Dutch IND and correct English IND business newsletter.
- Alex's date of birth is 22 January 1999 (age 27), so only the 2027 under-30 criterion applies in Chapter 1.
- Deliberate trap, do not correct: Alex's CV says 22 January 1997 (age 29) while the residence card says 1999. Players can query it from the documents. In the salary talk, asking for €6,168 makes Sophie compare the dates. If they miss both, the draft application comes back in the application plan step. The state is `f.dob` in `js/game.js`.
- Fixed the six-month contract housing-request loop: Finance can approve prioritising temporary housing within existing budget, then return to final review.
- Updated task navigation after the relocation hand-off and Berlin event.
- Recorded approved-after-review outcomes, removed positive reward for risky decisions, and defaulted unrecognised classifications to pending.
- Added correction tracking for two invalid contract options and guarded decision-history lookups.
- No redesign, external service, or new framework. Original v32 attachment is unchanged.

## Before public release
1. Run browser-based end-to-end tests on desktop and phone, including every contract option, both salary approvals, all Berlin choices, blocked offer and resume, legal advisor, file views and final report. Completed 30 December 2026 in Chromium at 1366×768 and at an emulated iPhone 13 size: every choice, and both the signed and paused endings. Safari, Firefox and physical phones have not been tested.
2. Add further tests and unify duplicate scenario route/logic definitions; some legacy metadata and non-playable branches remain. The date at filing is not interactively selected; Chapter 02 must revalidate the age and salary threshold before filing.
3. Consider local progress save and a reset confirmation; no persistence is implemented.
4. Add accessible keyboard alternatives to map exploration and validate touch targets, contrast and focus.
5. Confirm fictional documents and generated artwork ownership/provenance; choose licence and release terms. Third-party notices are embedded.
6. Recheck legal citations and all effective dates before publication. This was a targeted check, not a professional legal opinion or a comprehensive Dutch employment-law course.

## Official sources
- https://zoek.officielebekendmakingen.nl/stcrt-2026-43045.html (section I)
- https://zoek.officielebekendmakingen.nl/stcrt-2026-43889.html (2027 expat scheme salary norm)
- https://business.gov.nl/amendments/30-percent-ruling-compensation-down-to-27-percent/
- https://ind.nl/en/business-newsletter (17 December 2026 edition)
- https://ind.nl/nl/nieuws/leges-en-normbedragen-2027-bekend
- https://ind.nl/en/residence-permits/work/highly-skilled-migrant
- https://www.rijksoverheid.nl/themas/werk/ontslag/vraag-en-antwoord/arbeidsovereenkomst-en-cao/hoelang-duurt-een-proeftijd
- https://business.gov.nl/staff/terms-of-employment/holiday-entitlement-for-employees/
- https://zoek.officielebekendmakingen.nl/stb-2024-434.html
- https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/which-rules-apply-you_en
