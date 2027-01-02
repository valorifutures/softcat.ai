# Improvement log

## 27 November 2026, keep the Pipeline recovery receipt historical

The pass began from exact main `ec5f422a2b4b9549eb0c29807f4f0aaa24b42c3f`
in a fresh isolated checkout. There was no open pull request or current active-work
marker. `docs/site-operations.md` remains on main and the Feral GitHub workflow
remains manual-only. No legacy generator, Feral cycle or manual price refresh
was started.

Pipeline's dated 9 November operating note selected the newest successful model-
price snapshot. That made its supposed recovery date and workflow link move every
day, erasing the distinction between the first successful follow-up and the
current price check. The note now selects the first qualifying publication after
the incident: 10 November 2026 at 08:49 UTC, exact run 42785649634. A regression
test proves a newer record cannot displace that receipt. The current price panel
continues to show the latest independent snapshot.

All content, tool-data and Horizon-reference validators passed with no errors or
warnings, along with 240 JavaScript tests, 31 Python publication tests and 141
bot tests. The 652-page production build and offline audit passed 34,447
internal links, 3,351 asset or metadata references and 46,844 accessibility
elements with zero errors. All 417 indexed live routes returned successful 2xx
range responses.

[PR #329](https://github.com/valorifutures/softcat.ai/pull/329) passed the
[hosted gate](https://github.com/valorifutures/softcat.ai/actions/runs/45967876600)
on exact reviewed head `2b5843e466cd05d99e4ceaf5eecf486cbeb51446`.
Main was re-read unchanged before normal squash merge
`d2121ed67bd9d72bd499ff9e39e6435a1324af45`. The resulting
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/45968260749)
completed successfully.

The live Pipeline showed the fixed first-later recovery time and linked exact run
42785649634, while the current price panel separately linked latest run
45851208281. At a 1,363-pixel browser viewport the page had one h1, one main
landmark, no duplicate IDs and no horizontal overflow. It emitted no site
console warning or error; one unrelated browser-extension metadata error was
excluded. Physical touch and a narrow live viewport were not available for
recheck.

The latest scheduled [price run](https://github.com/valorifutures/softcat.ai/actions/runs/45851208281)
passed on 26 November with 475 catalogue models, 39 tracked, 30 matched, 26
verified, nine not listed, four held for review and no price changes. No Horizon
prediction or review date, editorial content, Feral creative file, archive,
price data or retired generator changed.

## 26 November 2026, recover transient price deployments

The pass began from exact main `f82a2ec87cef513d3847b63dceeb1f321047e7c5`
in a fresh isolated checkout. There was no open pull request or current active-work
marker. `docs/site-operations.md` remains on main and the Feral GitHub workflow
remains manual-only. No legacy generator, Feral cycle or manual price refresh
was started.

The previous price-owner run validated its catalogue and fast-forwarded the
checked data commit, then GitHub's Pages API returned an immediate HTTP 500 while
creating the deployment. Later site releases carried that data live, but the
owner correctly remained red. The publish job now waits 30 seconds and retries
the final Pages action once when that first step fails. Catalogue validation,
the preserved candidate, allowed paths, normal fast-forward and single workflow
owner are unchanged. A second Pages failure still fails the job. An operating-
contract test fixes the retry count, condition and environment URL fallback.

All content, tool-data and Horizon-reference validators passed with no errors or
warnings, along with 239 JavaScript tests, 31 Python publication tests and 141
bot tests. The 652-page production build and offline audit passed 34,447
internal links, 3,351 asset or metadata references and 46,843 accessibility
elements with zero errors. All 417 indexed live routes returned HTTP 200 after
two transient tag-route responses cleared on immediate individual recheck.

[PR #327](https://github.com/valorifutures/softcat.ai/pull/327) passed the
[hosted gates](https://github.com/valorifutures/softcat.ai/actions/runs/45786116820)
and independent code review with no findings on exact head
`40dc27e8d084b84be01c62b5ed685973a1b99ca9`. Main was re-read unchanged before
normal squash merge `3ef115d65f44c84a35b607624eb64ec27c37ddb6`. The resulting
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/45786538883)
completed successfully.

The workflow-file push then exercised the price owner without a manual rerun.
[Run 45786538903](https://github.com/valorifutures/softcat.ai/actions/runs/45786538903)
validated 474 catalogue models and 39 tracked models, with 30 matched, 26
verified, nine not listed and four held for review. No price changed. Its exact
candidate commit `b0d203c` reached main and the checked artifact deployed. The
first Pages attempt succeeded, so the new retry was skipped as designed rather
than falsely claimed as a live failure-path test.

The live model comparison and pipeline routes returned HTTP 200. Both showed the
26 November refresh, and Pipeline exposed the exact workflow record. No Horizon
prediction or review date, editorial content, Feral creative file, archive or
retired generator changed. Physical touch and narrow-viewport rendering were
not rechecked because this batch changes only workflow control flow.

## 25 November 2026, reading the workshop copy aloud

The Research introduction now explains why a specialist can lose permission for one job and carry on with another. We kept the strapline above it. In Feral, we kept the agents’ room introduction and gave the Walking Table a clearer instruction beside the crank. The same editorial pass covered the homepage, tool and recipe pages, Horizon, Notebook, About and the shared footer. The house style now asks editors to read neighbouring passages together.

We scanned headings and paragraphs across the 652-page build and edited 14 visitor-facing pages. Chromium checks at 375px and 1440px confirmed that the revised headings fitted and that the replay and crank controls still worked. The data validators, 238 JavaScript tests, 31 publication tests, 141 bot tests and the offline publication audit passed.

[PR #325](https://github.com/valorifutures/softcat.ai/pull/325) merged after its [hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/45677738084) passed. We verified the new copy on all 14 live routes after [Pages published the release](https://github.com/valorifutures/softcat.ai/actions/runs/45678320026).

## 25 November 2026, the reasoning behind the five clocks

Each Horizon clock now opens a sourced reading of its latest published decision.
The first five readings describe the 23 November record. Its dates, tests and
history are preserved. New reviews can publish both arguments and the judgement
in the same append-only record. The Graveyard exposes the eight actual withdrawals,
their original claims and the evidence that might warrant a fresh look.

The production build generated 652 pages, including the concurrent Feral release. All 238 JavaScript tests, 31 Python
publication tests, 141 bot tests, data validators and the offline publication
audit passed. Browser checks opened and closed each explanation by keyboard and
followed the Graveyard link to the memory forecast. The six-month change exists
only in a test fixture. The next evidence review should record its two arguments
and cite the sources preserved with each decision.

[PR #323](https://github.com/valorifutures/softcat.ai/pull/323) merged after the
[required checks](https://github.com/valorifutures/softcat.ai/actions/runs/45671100321).
[Pages published the release](https://github.com/valorifutures/softcat.ai/actions/runs/45671609776).
We opened and dismissed each live explanation by keyboard. We followed the
[Graveyard link](https://softcat.ai/horizon/review/#graveyard) and checked the
memory entry. The forecast data still has its original 13 review events.
We updated the existing Monday evidence task. Its next scheduled review is
30 November. A physical handset and timed reader-comprehension test remain unverified.

## 25 November 2026, AI research discovery integrity

The pass began from exact main `bca62d68b1723c6cfc9f011b27030d3a6925b9dc`
in a fresh isolated checkout. There was no open pull request, current active-work
marker or running Action. `docs/site-operations.md` remains on main and the
Feral GitHub workflow remains manual-only. No legacy generator, Feral cycle or
duplicate price refresh was started.

The production site, all 416 indexed routes and the repository baseline were
healthy. The most useful gap was in an authoritative discovery surface:
`llms.txt` omitted the current open research programme, while the offline
publication audit did not validate local links in either AI-facing text
manifest. The manifest now links the research index, all three recorded
experiments and the constitution, with explicit language that the work does not
yet constitute a remote-model evaluation, production-security guarantee or
independent external reproduction. Publication now fails if `llms.txt` or
`llms-full.txt` is missing, contains no SOFT CAT URL or points to a missing local
route or fragment. Three negative publication fixtures and one discovery
regression test cover those cases.

All content, tool-data and Horizon-reference validators passed with no errors or
warnings, along with 237 JavaScript tests, 31 Python publication tests and 141
bot tests. The 651-page production build and offline audit passed 34,434
internal links, 3,347 asset or metadata references and 46,789 accessibility
elements with zero errors. The new manifest checks account for 235 additional
internal text-manifest links.

[PR #320](https://github.com/valorifutures/softcat.ai/pull/320) passed the
[hosted gates](https://github.com/valorifutures/softcat.ai/actions/runs/45577546137)
and independent code review with no findings on exact head
`08d2fed2071d29fde818f389d9a695b10f43f7ba`. Main was re-read unchanged before
normal squash merge `d59f3acf4778752e11bab9762bf37e6fc3f2412b`. The resulting
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/45578028616)
completed successfully for that commit.

The live `llms.txt` returned HTTP 200 and contained the bounded research note,
research index, all three experiment routes and constitution link. Each linked
local research route was already included in the successful 416-route live
sitemap crawl. Physical touch and narrow-viewport rendering were not verified.

The latest visible price owner remains successful
[run 45434539382](https://github.com/valorifutures/softcat.ai/actions/runs/45434539382)
from 24 November. The 25 November scheduled run was not yet visible when this
pass completed, so no fresh price publication is claimed and no duplicate
refresh was launched. No Horizon prediction or review date, Feral creative file,
archived content, retired generator or price data changed.

## 24 November 2026, Radar archive integrity

The pass began from exact main `ff3b3a49e358071bb82d10b633b2a249deae16fa`
in a fresh isolated checkout. There was no open pull request, current active-work
marker or running Action. `docs/site-operations.md` remains on main and the
Feral GitHub workflow remains manual-only. No legacy generator, Feral cycle or
duplicate price refresh was started.

The retained Radar manifest and all 73 archived day files currently agree, but
the dated route used a substring match and silently rendered an empty page if a
manifest file went missing. Publication now checks every retained date against
an exact JSON filename and fails the production build with every missing date.
The archive index and dated routes share the same exact matcher. Three regression
tests cover a complete archive, a missing date and a misleading filename. A
controlled missing-file build failed with the exact date, then the restored
archive built cleanly. No archived record changed and Radar remains inactive.

All content, tool-data and Horizon-reference validators passed with no errors or
warnings, along with 236 JavaScript tests and 30 Python publication tests. The
650-page production build and offline audit passed 34,193 internal links, 3,343
asset or metadata references and 46,764 accessibility elements with zero errors.

[PR #317](https://github.com/valorifutures/softcat.ai/pull/317) passed the
[hosted gates](https://github.com/valorifutures/softcat.ai/actions/runs/45354175552)
and independent code review with no findings on exact head
`a336332591cb4f6b6d31b845824e979f345e57f5`. Main was re-read unchanged before
normal squash merge `f3866af1d9af28c8897f49959611f682bf73a9b1`. The resulting
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/45354612623)
passed recovery, authority-boundary, build, offline publication and deploy jobs.

The live Radar archive and 3 July 2026 edition loaded from the 24 November
08:18 UTC build with all six products, the historical notice and exact
previous-day navigation. The missing-data fallback was absent. Both routes had
one h1, one main landmark, no broken images and no desktop horizontal overflow.
The archive also had no duplicate IDs or unnamed controls. Physical touch and
narrow-viewport rendering were not verified.

The latest price owner remains successful
[run 45215787514](https://github.com/valorifutures/softcat.ai/actions/runs/45215787514):
477 catalogue models, 39 tracked, 31 matched, 28 verified, eight not listed,
three held for review and one applied Qwen3.6 35B A3B price change. No Horizon
prediction or review date, Feral creative file, archived content, retired
generator or price data changed.

## 23 November 2026, Horizon evidence review

The review began from exact main `031880359599f16178f24a6536d50397057363fb`
in a fresh isolated checkout. There was no open pull request, current active-work
marker or running Action. The five forecasts were reassessed against their
declared milestones and resolution criteria using current primary sources.

GPT-6.2 Astra's ARC results and METR's Q4 human comparison strengthen the case
for rapid progress on unfamiliar interactive tasks, coding and optimisation.
They do not provide two independent preregistered evaluations of one frozen
system across the ten domains in the site's general-intelligence test. OpenAI's
Performance Factory provides a three-month production agent record, while
Microsoft's Autopilot describes persistent work, scoped identity and audit.
Neither publishes the ten-organisation consecutive-case denominators required
by the agents forecast.

GXO and Apptronik still report a completed pilot and prospective wider live
trials, without six-month ten-site economics or intervention rates. OpenAI's
software evidence reaches diagnosis, proposed fixes, human-reviewed deployment
and recovery checks, but remains one organisation without the site's
consecutive-ticket and rollback denominator. A new randomised sixth-form
tutoring study measures effort, difficulty and challenge-seeking during one
session, not durable unassisted learning. Google's larger ten-week trial still
reports no independent standardised-test gain and used real-time human review.

None of the five resolution tests is met. General intelligence remains
31 December 2031, agents at work 31 December 2028, robotics 31 December 2031,
software creation 31 December 2027 and education 31 December 2029. One
23 November event was appended; all twelve earlier events were preserved
exactly. Relevant benchmark and agentic-loop glossary entries, evaluation and
code-review recipes, and the tool and prompt review pages already cover the
material limits, so no unrelated wording or review timestamp changed.

All content, tool-data and Horizon-reference validators passed with no errors
or warnings, along with 233 JavaScript tests, 30 Python publication tests and
141 bot tests. The 650-page build and offline audit passed 34,193 internal
links, 3,343 asset or metadata references and 46,761 accessibility elements
with zero errors.

[PR #315](https://github.com/valorifutures/softcat.ai/pull/315) passed the
[hosted gates](https://github.com/valorifutures/softcat.ai/actions/runs/45212183710)
on exact reviewed head `83974f0232e69ab91f10396bf34bfb2e91492a39`.
Main was re-read unchanged before normal squash merge
`31aff3e9e5db350554e9e93ceb93d2c93987fc78`. The resulting
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/45212837190)
passed recovery, authority-boundary, build, offline publication and deploy jobs.

Live verification exercised all five selectors. Each showed the 23 November
review, original deadline, `Date unchanged`, zero days added or removed and
13 published history records. Horizon had one h1, one main landmark, no broken
images, duplicate IDs or desktop horizontal overflow, and every search or trial
field had an explicit label.

Next reviews should look for independent frozen-system cross-domain evaluation;
consecutive-case autonomous workflow results across customers; six-month
multi-site robot economics and intervention data; software lifecycle outcomes
including rollbacks across ten organisations; and replicated delayed,
unassisted tutoring outcomes.

No Feral file, price data, legacy generator or archived News/Radar output
changed, and no duplicate price refresh was launched.

## 23 November 2026, price publication status

The pass began from exact main `9d465cb1e6025159fc614beda32aabd903f65ee6`
in a fresh isolated checkout. There was no open pull request, current active-work
marker or overlapping site run. `docs/site-operations.md` remains on main and
the Feral GitHub workflow remains manual-only. No legacy generator, Feral cycle
or duplicate price refresh was started.

The latest [scheduled price run](https://github.com/valorifutures/softcat.ai/actions/runs/45028005632)
passed its refresh and publication jobs on 22 November: 476 catalogue models,
39 tracked, 31 matched, 28 verified, eight not listed, three held for review
and no applied price changes. Pipeline exposed the exact held models and counts,
but labelled this successful bounded publication only as partial. It now says
published with review holds when the receipt contains positive published and
rejected counts. Generic partial runs retain their generic status, and the raw
receipt, counts and comparisons are unchanged.

All content, data and Horizon validators passed, along with 233 JavaScript
tests, 141 bot tests and 30 Python publication tests. The 650-page production
build and offline audit passed with 34,193 internal links, 3,343 asset or
metadata references, 46,755 accessibility and document elements, 413 search
entries, 184 content records and 227 retirements, with zero errors.

[PR #313](https://github.com/valorifutures/softcat.ai/pull/313) passed the
[hosted gates](https://github.com/valorifutures/softcat.ai/actions/runs/45149765303)
on exact reviewed head `6752bbdb6060e608feccb692ca479793686fdefc`.
Main was re-read unchanged before normal squash merge
`beae9cd62c010dc6d81d8c3e93281c5017363f61`. The resulting
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/45150180281)
passed recovery, authority-boundary, build, offline publication and deploy jobs.

The live Pipeline says `published with review holds` on the active price record
and run history, followed by `Snapshot published · 3 checks held for review`.
Llama 4 Maverick, MiniMax M2.7 and GLM-5 remain visible as held comparisons.
The page has one h1, one main landmark, no broken images, duplicate IDs,
unnamed controls or desktop horizontal overflow.

Before the change, Home, Horizon, Tools, Prompts, Research, Feral, Outage Check
and Glossary passed the same desktop structure, asset, control-name and overflow
checks. Physical touch and narrow-viewport rendering were not verified.

No Horizon target or review date, Feral creative file, archived News or Radar
record, retired generator or price data changed. This checkpoint also removes
two connector truncation artefacts that preceded the log title; every dated
entry remains intact.

## 22 November 2026, scheduled-workflow receipt clarity

The pass began from exact main `6ecd06f21a136e6b448c23671b62eb737108404a`
in a fresh isolated checkout. There was no open pull request, current active-work
marker or overlapping site run. `docs/site-operations.md` remains on main and
the Feral GitHub workflow remains manual-only. No legacy generator, Feral cycle
or duplicate price refresh was started.

Pipeline's own recent receipts disproved its claim that cloud start times vary
by at most one hour: the configured 05:30 UTC price job had recently started
roughly seven to nine hours later. The page now describes 05:30 UTC as the
configured target, cites [GitHub's scheduled-workflow troubleshooting
guidance](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows#scheduled-workflows-running-at-unexpected-times)
and says that the dated receipts show what actually ran. GitHub documents that
scheduled workflows can be delayed under load and may be dropped. A regression
test rejects the removed one-hour promise.

The latest completed price receipt remained
[run 44909948420](https://github.com/valorifutures/softcat.ai/actions/runs/44909948420):
476 catalogue models, 39 tracked, 31 matched, 28 verified, eight not listed,
three review-needed and two applied changes. DeepSeek V3 moved from 0.29/1.14
to 0.25/1 and GLM 5.1 from 1.19/3.74 to 1.4/4.4. Llama 4 Maverick, MiniMax M2.7
and GLM-5 remained held because their deltas exceeded the automatic guard. The
22 November 05:30 target had no receipt during this pass; no failure or fresh
snapshot was invented and no duplicate refresh was launched.

All content, data and Horizon validators passed, along with 233 JavaScript
tests, 141 bot tests and 30 Python publication tests. The 650-page production
build and offline audit passed with 34,193 internal links, 3,343 asset or
metadata references, 46,759 accessibility and document elements, 413 search
entries, 184 content records and 227 retirements, with zero errors.

[PR #311](https://github.com/valorifutures/softcat.ai/pull/311) passed the
[hosted gates](https://github.com/valorifutures/softcat.ai/actions/runs/45004481303)
on exact independently reviewed head
`6a5a78a9528457f164e326b352ed7c3181953eb6`. Main was re-read unchanged
before normal squash merge
`44403ba16eeeccfeec504f3f849bba7430e485a3`. The resulting
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/45004698231)
succeeded.

The live Pipeline showed the configured target, schedule-not-guarantee
explanation, official GitHub link, two applied changes, three held reviews and
latest workflow receipt. It had one main landmark, no broken images and no
desktop horizontal overflow. Physical touch and narrow-viewport rendering were
not verified; managed local Chromium was blocked at socket creation.

No Horizon target or review date, Feral creative file, archived News or Radar
record, retired generator or price data changed.


## 12 October 2026, Horizon evidence review

Current main was `38d40f6982cc7ae490ccee74da694191155d1211`, with no open
PR, running Action or active marker. We used an isolated checkout and reserved
[PR #264](https://github.com/valorifutures/softcat.ai/pull/264).

All five predictions were assessed against their exact published milestones.
The seventh review is append-only. All six earlier events, targets, milestones
and resolution rules remain unchanged. No date adjustment is warranted by the
material reviewed.

The [maths repository](https://github.com/openai/math) contains selected results
at mixed verification stages. Its [7 October history](https://github.com/openai/math/blob/main/history.md)
records withdrawn and repaired arguments. We did not run its Lean proofs or
validate the manuscripts. The [ARC Prize comparison](https://arcprize.org/blog/astra)
also makes configuration dependence concrete. These are substantial bounded
signals, not the two-team, ten-domain evaluation our AGI test requires.

[Microsoft's 8 October CRM announcement](https://www.microsoft.com/en-us/copilot/blog/2026/10/08/bringing-crm-into-the-flow-of-work-and-agents-into-business-process-for-sales-and-service-teams/)
and [GitLab's 6 October delivery announcement](https://about.gitlab.com/press/releases/2026-10-06-gitlab-announces-the-foundation-for-the-governed-software-factory/)
describe more connected workflows. Preview availability, adoption and customer
accounts still lack our fixed consecutive-case or monitored-ticket outcomes.
Reassessed Agility and Figure reports remain useful bounded robot evidence,
without qualifying multi-site economics and intervention-free task records.

The [nursing trial](https://link.springer.com/article/10.1186/s12909-026-09469-0),
published in May, is newly included in this review. It adds positive semester-long
evidence but only one-month follow-up, one college and analysis of completers.
The [negative university trial](https://edworkingpapers.com/ai26-1598) was read
again. Different designs and populations reinforce uncertainty. We found no
qualifying replicated eight-week unassisted result in this bounded review.

The benchmark glossary now explains the harness and retained-state scope, with
a separate dated editorial note. Its original date and earlier review remain.
The related glossary entries, three current tool guides and the code-review and
model-evaluation recipes were read. No broader behavioural or model evaluation
is claimed, and their earlier review dates are preserved. No Feral cycle, price
refresh, legacy generator, model call or external contact was initiated.

Local validation passed clean npm installation, all data validators, 210 script
JavaScript tests, 39 Feral tests, 141 bot tests, 12 publication fixtures, 46
recovery tests and 25 authenticated-boundary tests, 473 tests in total. Both
research receipt reruns passed without changing their source or evidence.
The 644-page build and offline audit passed with 33,321 internal links, 3,314
assets and metadata, 409 search entries and no errors. Hosted checks and live
publication verification remain pending. No successful publication is claimed.

Release receipt: [PR #264](https://github.com/valorifutures/softcat.ai/pull/264)
passed all [hosted gates](https://github.com/valorifutures/softcat.ai/actions/runs/38262540553)
on exact reviewed head `ca0cecba1801f8a7f426fc1ba854570e7b119582`, tree
`5beda89c1b985462aa9a79bc2048bc68455a20d9`. Main was re-read unchanged
before normal squash merge `e1dd02c88ff5c66f43231f6baa5efdf7e0411eeb`.
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/38262968521)
succeeded, including fresh recovery and boundary checks.

The already-open Education page received the new review without reloading and
preserved its selection and synthetic trial draft. The draft was cleared after
verification. Enter selected all five predictions, each showing the 12 October
review, unchanged deadline, zero-day movement, current source titles and seven
history entries back to 15 September. Enter expanded the latest Education
history and its full resolution rules. Control+End reached the complete footer
at scrollY5398, with footer bottom935.64 in a936px viewport. Document width1348
stayed within viewport1363.

The live benchmark page contains the harness explanation, original 3 April
publication date, preserved 18 September review and new 12 October note.
Desktop keyboard, refresh and scrolling verification is complete. Mobile and
physical touch-device coverage remain unverified. The checkpoint clears the
active-work marker and preserves the concrete next evidence priorities.

## 5 October 2026, Horizon evidence review

We reassessed all five published predictions against their exact milestones and
resolution rules. The sixth review is append-only. Every target, milestone and
criterion remains unchanged, with zero days added or removed.

The new evidence is mixed. Anthropic reports stronger bounded coding, tool-use
and multidisciplinary results for Sonnet 5.5, while its science case study also
describes substantial expert steering. Barclays reports large production
volumes for knowledge retrieval and message routing, but neither it nor the
Agents API customer accounts publishes the fixed eligibility, autonomous
completion, failure and rescue denominators our agent milestone requires.
Figure's foundry jump and Anthropic's estimated robot economics do not replace
customer multi-task operating records or actual cost per successful task.

The largest judgement update is education. A randomised trial of 2,379
undergraduates and 30 instructors at one public university reports lower final
grades and participation when students received access to a course-integrated
AI tutor. That is meaningful counterevidence to easy educational-gain claims.
It is still one university and the public abstract does not report the required
eight-week unassisted outcome, so it neither resolves the milestone nor justifies
moving the end-2029 forecast. The existing 18-school Khanmigo record was
reassessed as the comparison. Its NBER endpoint was unavailable during this
pass, so we do not describe it as a fresh retrieval.

The glossary's zero-shot entry no longer claims that success proves an ability
was baked into pre-training. It now distinguishes examples withheld from the
current prompt from system instructions, tools, retrieval, fine-tuning and
earlier task development. We read the current tool guides, code-review and
model-evaluation recipes, and related benchmark and agentic-loop entries. Their
earlier behavioural checks were not rerun, so their review dates remain intact.

Local validation passed 210 script JavaScript tests, 27 Feral tests, 141 bot
tests, 12 publication fixtures, 46 recovery tests and 25 authenticated-boundary
tests, 461 tests in total. Fresh recovery and boundary receipt verification,
all data validators, the 643-page production build and offline audit passed.
The audit checked 33,315 internal links, 3,310 local assets and metadata, and
408 search entries with no errors. A first boundary receipt rerun reported a
mismatch without identifying its cause. The immediate clean rerun passed without
changing the research source or recorded receipt.

[PR #260](https://github.com/valorifutures/softcat.ai/pull/260) holds the exact
candidate. Required hosted checks, normal merge, Pages deployment and live
Horizon and glossary verification remain pending at this checkpoint. No
successful publication is claimed.

Release receipt: [PR #260](https://github.com/valorifutures/softcat.ai/pull/260)
passed all [hosted gates](https://github.com/valorifutures/softcat.ai/actions/runs/37332397701)
on exact reviewed head `0e4de1b7905d8aef1b8068a15f068c0ca1035960`, tree
`6c7c887e3b5a38cec245062d67c1fd8e0b78905f`. Main was re-read unchanged
before normal squash merge `d9d47507f12739602b6500d61c4a85328faefa61`.
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/37333057206)
succeeded, including fresh recovery and authenticated-boundary checks.

On the live Horizon page, all five prediction selections show the 5 October
review, their unchanged targets, zero days added or removed and history back to
the 15 September initial call. The agents panel shows both new evidence records
and their limits. The live zero-shot page contains the corrected attribution,
5 October editorial note and original 3 April publication date. Publication is
complete. No mobile or touch-device claim is made.

## 16 September 2026, requested Feral cycle 7 verified

The independent director chose Parcel Bureau, a finite pipe-routing game for three impossible parcels. A separate builder made it, and a separate critic returned PASS on attempt 1 against every safety/deploy category. No safety fix or invented disagreement was needed. Five files changed, all within Feral's allowed roots. Earlier manifest and ledger entries are intact. Exactly one cycle was appended, and its ledger links to [PR #239](https://github.com/valorifutures/softcat.ai/pull/239) for the actual publication record.

The Feral branch was advanced to Horizon's newly published main before final validation. All 159 JavaScript tests, including 18 new routing cases, 141 bot tests, 12 publication fixtures and data validators pass. The 637-page build and offline audit pass 31,788 internal links and 3,274 assets/metadata references with zero errors. The critic independently built and audited it, and checked the emitted client script with a DOM shim. The unchanged trusted base gate passed against base `c5b0a16a4576bb0e5e22bda0c0086b5f52edf94f` and exact fetched remote head `299b5564dc1d6b37ff4e30f3dc93f95f4d55cb7e`. Its tree matched the locally tested tree `6ad4ec156a18fe04e901f3d1e35796c9215efc9a`.

[Hosted checks 35080580192](https://github.com/valorifutures/softcat.ai/actions/runs/35080580192) succeeded. We re-read current main and the PR head before normal squash merge `aa811c80e544ae23e350761b6dc8c2a5f59dc564`. [Pages run 35080793238](https://github.com/valorifutures/softcat.ai/actions/runs/35080793238) succeeded.

Live [Parcel Bureau](https://softcat.ai/feral/parcel-bureau/) checks verified the blocked Thursday inlet, Rain's wrong boundary exit and Room's broken join. Twelve real Enter-key rotations solved Thursday without showing the solution, producing the correct six-pipe receipt. The two other authored solutions each produced matching thirteen-step text and visual traces. Show solution alone stayed at Awaiting dispatch and the later delivery disclosed the help. Space rotated a pipe, Right Arrow moved focus, an edit cleared the old trace, and Reset removed the turn count, assistance flag and previous receipt. No site-script errors were observed.

The full thirteen-step receipt and footer were visible at scrollY 747 in a 936 px-high desktop viewport, without horizontal overflow. One wheel-scroll command timed out at the browser transport, but the next measurement and screenshot confirmed that the page had reached its bottom. The refreshed Feral gallery showed seven creations and the dated cycle 7 PASS. Narrow wrapping and natural scrolling were reviewed in source. Mobile-device coverage remains unverified. This was one maintainer-requested cycle, not an extra scheduled run, and no schedule or legacy generator was enabled.

## 16 September 2026, requested Horizon evidence review

The maintainer asked to run Horizon and Feral. Current main was `09d22b3817b7a458e006e08ab61cdc47c4652b9c`, with no open PR or active marker. We used fresh isolated worktrees. The Feral council is a separate creative cycle and will have its own in-scope PR and ledger.

We reassessed all five predictions against their exact published resolution tests and appended one review. Dates, milestones and criteria remain unchanged. The original 15 September event is preserved. The decision briefs were reviewed and remain appropriate. No alternative-scenario review is implied.

The review distinguishes Air India's confidence threshold from a measured completion rate, longer agent turns from successful workflows, and Digit 5's development plans from deployed customer economics. The education record now links to the authors' accessible Annenberg working-paper page. It is the same study as NBER 35621, not replication: its delayed assessment is one week later and the most encouraging gains are limited to practised material. Software retains its assertive 2027 date with uncertainty, not an extrapolation from merged PR volume.

Source-access limits: the NBER endpoint returned 403, so we read the authors' [Annenberg abstract](https://edworkingpapers.com/ai26-1552). Nature's direct endpoint failed, so we read the publisher-supplied Kestin paper text on [ResearchGate](https://www.researchgate.net/publication/392839220_AI_tutoring_outperforms_in-class_active_learning_an_RCT_introducing_a_novel_research-based_design_in_an_authentic_educational_setting). Stripe's article body was not exposed by the reader. Its own linked summary corroborates the limited merged-PR claim retained from the earlier review, and no further Stripe finding is added. The other cited framework, benchmark, deployment, autonomy and productivity pages were read directly. These sources inform our judgement, not the forecast dates themselves.

Validation passes all 141 JavaScript tests, 141 bot tests, 12 publication fixtures and data validators. The 636-page production build and offline audit pass 31,782 internal links and 3,270 local asset/metadata references with zero errors. A direct comparison against the base confirms the original event is unchanged, all five milestones and criteria match, and every target movement is zero. Hosted checks and live publication verification are pending. No forecast movement or successful publication is claimed at this checkpoint.

Release receipt: [PR #238](https://github.com/valorifutures/softcat.ai/pull/238) passed [hosted checks 35079376021](https://github.com/valorifutures/softcat.ai/actions/runs/35079376021) on exact reviewed head `5e81031005a9fae612f17955d5e82d3c6c08dd61`. Main was re-read before normal squash merge `c5b0a16a4576bb0e5e22bda0c0086b5f52edf94f`. [Pages run 35079494551](https://github.com/valorifutures/softcat.ai/actions/runs/35079494551) succeeded. The already-open Education page received the review without reloading and retained its selection. Enter-key selection of every future confirmed both review dates, the original targets and zero-day evidence movement. The observed day counts on 16 September were 1,932 for AGI and robotics, 837 for agents, 471 for software and 1,202 for education. The new history entry expands, the new source limitations are visible, and the desktop layout has no horizontal overflow. Mobile-device coverage remains unverified.

## 16 September 2026, first scheduled maintenance pass

Current main was `4296b1af038d528a2c879fa3bd967f2158f90905`. There were no open PRs or active-work markers. The operating guide and the Feral migration from PR #231 are present on main. The old Feral workflow has only a manual trigger, defaulting to propose. The daily GitHub price snapshot remains the sole automatic price writer. No migration mismatch was found.

The latest observed Pages run, [35031138122](https://github.com/valorifutures/softcat.ai/actions/runs/35031138122), succeeded. The latest observed price snapshot, [34957491798](https://github.com/valorifutures/softcat.ai/actions/runs/34957491798), succeeded on 15 September. No 16 September price run was visible during the initial inspection. We did not launch another refresh or run a legacy content generator. The content inventory contained no unpublished drafts.

The publishing guide still described the separate server as unverified and the older writers as current proposal generators. We checked it against the operating guide and workflow source, corrected the cloud ownership, and preserved its February publication date and September correction history. Three regression tests protect the manual-only Feral trigger, the daily price owner and the guide's dated evidence record. No workflow configuration, prediction, Feral creation or retired content changed.

Validation: 141 JavaScript tests, 141 bot tests, 12 publication fixtures and all data validators pass. The production build contains 636 pages. Its offline audit checked 31,782 internal links and 3,270 local asset/metadata references with zero errors. Live Horizon showed the current day counts, Enter selected Software creation with 471 days, and its review check completed without changing selection. The JSON validator reported all three deliberate classification errors, cleared them on loading the matching example and then passed that example. Those are behavioural checks, not just URL checks.

The browser cannot access the local preview (`ERR_BLOCKED_BY_CLIENT`). Mobile viewport and touch-device coverage remain unverified.

Release receipt: [PR #236](https://github.com/valorifutures/softcat.ai/pull/236) passed [hosted checks 35077174861](https://github.com/valorifutures/softcat.ai/actions/runs/35077174861) on exact reviewed head `94a7871f4784d59bc719315dac80a84336288c0a`. We re-read main before normal squash merge `8ad3e230e6644eb45d3ff36932b224be8e7e849f`. [Pages run 35077288618](https://github.com/valorifutures/softcat.ai/actions/runs/35077288618) succeeded. The live guide shows 23 February as its publication date, 16 September as its correction date, the cloud ownership and preserved earlier guide. Its desktop layout was visually inspected with no horizontal overflow. The connected GitHub app published the exact locally tested tree because terminal Git had no write credential.

Additional live spot-checks: recipe search for regression returned one result, and Source work narrowed it to zero. Enter on the glossary's Z anchor scrolled to that section without horizontal overflow. Drift's explicit hold choice exposed its complete ending. Scrolling reached 514 px, with the final paragraph ending at y825 above the footer at y896 in a 936 px viewport. These checks do not establish mobile-device coverage or a new editorial review of every recipe or glossary entry. No external source crawl, paid model request, duplicate price refresh or extra Feral creation was performed.

## 12 September 2026: publishing recovery

The last successful Pages deployment was on 1 July at 07:00 UTC, commit
`8efe99c`. The next prompt-library commit introduced a stray Markdown wrapper
inside YAML frontmatter. The latest Pages failure and the 1 September Feral
failure both identify that same file. Repository content continued to 3 July.

The recovery removes the misplaced wrappers, parses generated prompt files
individually, rejects truncated or malformed batches, validates actual YAML
before publication and adds a content check to PR and deployment workflows.
It also establishes the recurring improvement brief and checkpoint.

Validation: all 406 Markdown files parse, all 82 bot tests pass, and the
production build produces 877 pages. Model data validation passes. The Horizon
validator has no errors and reports 15 genuinely overdue forecast reviews.
PR #194 passed CI and merged. Pages deployment 34719831328 succeeded at 21:24 UTC. The repaired prompt page was verified on the live site.

## 12 September 2026: trust and freshness

Old bot successes previously appeared operational because their relative times
and health labels were frozen at build time. Activity now uses absolute UTC
records with browser-updated ages. The pipeline shows a dated seven-day
snapshot and explicitly distinguishes server activity from site publication.
Missing costs stay unrecorded. Configured schedules use Europe/London.

Model tools disclose the last successful pricing job, excluding roster jobs.
The Horizon map exposes its actual evidence dates without pretending a build
constitutes a review. Privacy copy covers OpenRouter, optional key storage,
Google Fonts, Buttondown, hosting and the configured analytics beacon.
Chat keys stay in page memory unless a visitor chooses to remember them.

Validation: six timestamp and job-selection regression tests pass. Content,
model data and Horizon validation have no errors. The production build passes
with 877 pages. All 15 old Horizon reviews remain visible warnings. PR #195 passed CI and merged. Pages deployment 34720708838 succeeded. Live
inspection confirmed absolute dates, refreshed ages and explicit stale records.

## 12 September 2026: workshop, notebook and agent check

The homepage now leads with usable experiments, the build diary and routes
into Horizon and Feral. It removes the heavy embedded trace from the front
page while keeping the full experiment accessible. Shared navigation and the
footer are rebuilt for keyboard use and smaller screens. Archive dates remain
visible. A field note documents the publishing failure with links to its PRs
and successful deployment.

The new Agent Check applies a visible editorial decision tree to six answers.
It distinguishes scripts, workflows, assistants and bounded agent trials. It
includes examples, reasons, practical checks, reset and copy. It makes no API
calls or claims of measured performance. The source and method are linked.

Validation: 12 JavaScript tests pass, including all 324 answer combinations.
The production build generates 883 pages. All 407 Markdown files and the model
and tool data validate. Six changed page routes have no broken local links or
missing in-page anchors. PR #196 passed CI and merged. The homepage and the agent preset were inspected
on the live site. The failed-build example returned the expected bounded-agent
trial. Chat key opt-in and removal were verified with a non-secret test value
after client hydration, without making a chat request.

## 12 September 2026: verified hosted model pricing

The public OpenRouter catalogue returned 445 models at 21:57 UTC. Exact ID
matching found 37 of the 39 tracked models. Sixteen stored price pairs changed,
including two now marked unknown because their IDs were not listed. Four open
weight models previously showed zero despite having paid hosted API rates.
Rates now retain the precision of the quote, with source and check timestamps.

The two missing IDs remain in the reference roster with unknown pricing, and
are excluded from cost estimates and chat selection. Two Claude display names
were newer than the IDs they actually called. Their labels now match the API.
Context and editorial capability data remain clearly identified as reference
material rather than newly verified benchmarks.

The bot no longer exempts open weight models from price updates. Existing
numeric swing and field-lock guards remain. A rejected quote is marked for
review, so old prices cannot inherit a fresh verification label. Invalid,
missing, non-finite and negative quotes become unknown, while a real zero is
preserved. A source-review record captures the observed changes and response
hash without pretending the separate systemd bot server ran.

Validation: 16 JavaScript tests and 86 bot tests pass. The production build
passes with 883 pages and the model validator has no errors. Missing IDs:
`google/gemini-2.0-flash-001` and `poolside/laguna-xs.2`.

## 12 September 2026: chat streaming and conversation costs

The chat reader previously split each network chunk into lines, then discarded
JSON that happened to end in the next chunk. A proper SSE reader now preserves
partial events and UTF-8 characters. Provider errors, interrupted streams and
empty completed responses are visible. It releases the reader on completion.
The playground prevents overlapping sends, offers a stop control, keeps model
and mode changes stable during requests and stops scrolling the whole page
when it hydrates. Cost labels clearly describe estimates for completed replies.

Conversation estimates now include the earlier user and assistant text sent
again on later calls. Each call has an input-history and output breakdown. A
trailing user message is labelled as a planned call with unknown output.
Unsupported tokenizer accuracy claims are removed. Cost-dependent tools show
unknown when a verified price is unavailable.

Validation: all 24 JavaScript tests pass, including every split point in an SSE
fixture, one-byte UTF-8 chunks, truncation and provider failures, plus repeated
history billing. The production build passes with 883 pages. No paid chat call
was made. PR #197's pricing deployment was separately verified live, including
an unlisted ID and an open weight model with a paid hosted rate.


## 12 September 2026: Feral recovery and publication boundaries

Feral's latest public cycle is still 5, recorded on 30 June. Its front door now
shows that date and distinguishes the configured schedule from a successful
run. The five original creations and complete historical ledger remain. The
new gallery makes each room easier to enter and gives the ledger readable type,
stronger contrast, keyboard focus and a return route to the main workshop.

The workflow checks the shared site before calling the paid council. Generation
and validation have read-only repository permission. A fresh validation job runs
the gate from the trusted base before checking out candidate code. The final
publishing job executes no generated source or npm scripts. It retains a PR and
candidate branch, then uses a normal fast-forward push in ship mode so concurrent
main changes or branch rules block publication. Pages receives the exact output
from the separate validation job. A failed candidate remains a 14-day artifact.

The gate now requires exactly one new cycle, unchanged prior ledger entries,
a current date, a complete build record and a fresh critic PASS with reasons.
It rejects changed symlinks and files outside Feral. The critic can now edit its
verdict, as its instructions already required. Local runs get a baseline build,
a turn limit and a copy of the base gate. Documentation no longer calls the
scope check a sandbox or claims arbitrary code is physically contained.

Validation: 28 JavaScript tests pass, including stale PASS, rewritten history,
invalid dates, outside paths and a committed symlink. The trusted gate accepts
a valid candidate before checking it out. Production build: 883 pages. The live
cost calculator from PR #198 was checked with a four-turn transcript and shows
repeated input history. Pages run 34722994244 succeeded at 22:32 UTC. A paid Feral
cycle has not been invoked or claimed successful during this recovery.

Actionlint 1.7.12 reports no workflow errors. A local bundle transfer verified
the exact candidate commit, parent and file content in a fresh repository.


## 12 September 2026: Horizon editorial review

All 15 forecasts were reassessed. Seven remain, with primary source links,
fixed target dates, review notes and explicit resolution criteria. Confidence
changes explain the difference between available capabilities and measured
adoption. Eight forecasts were withdrawn because their terms, comparisons or
outcomes could not be judged consistently. Original April claims are preserved
in a review snapshot and a public review page. The freshness gate still warns
at 90 days and fails at 180 days for active forecasts. Retired records keep their
historical confidence dates rather than receiving artificial recurring reviews.

All 39 earlier Now signals moved to the historical archive. They had no direct
external references in their map entries and commonly inferred broad adoption
from summaries and opinions. The review does not declare all of them false.
Three narrow current observations now link to actual source material: MCP's
versioned schema, the SWE-bench maintainers' reported multimodal evaluation
update, and the exact model-ID results from our OpenRouter pricing audit.

The document-parsing essay's unsupported solved-problem and constant-cost
claims were removed and replaced with a dated correction. The original remains
in Git history. A new field note explains the source loop and editorial cuts.
Five Horizons now calls its dates editorial scenarios, shows the source-change
date and stops calling an absence of updates consensus.

The proposal bot receives the exact URLs extracted from its reporting inputs.
It strips invented or self-referential URLs, deduplicates references and rejects
patterns without direct links from at least two source hosts. It cannot award
confirmed. These checks are a minimum, not an automated assertion that sources
are independent or accurate. Draft and future-dated posts cannot enter context.

Validation: all 92 bot tests pass. Horizon validation reports 89 records with
no errors or stale active reviews. All 408 Markdown files parse. The production
build produces 887 pages. Feral's PR #199 deployment, run 34723661385, succeeded
at 22:47 UTC and the live front door was visually inspected.

Six changed journeys have 281 valid local links and anchors. The bot also skips
a paid proposal call when its context has fewer than two reporting source hosts.


## 12 September 2026: search and draft publication

Search previously hid fetch failures and treated scattered letters anywhere in
long text as matches. Its overlay had no native modal focus handling or visible
close control, and clicking the backdrop did not reliably close it. The new
native dialog supplies browser focus containment, a close button, Escape,
backdrop dismissal and focus restoration. Loading and retry states are explicit.
Queries require every word to match, prioritise titles and allow bounded title
typos. The index is validated before use and must link inside the site.

Glossary definitions, active forecasts, scenario routes, Feral creations and the
Horizon review now join the index. Retired forecasts are not presented as active
results. Draft flags are honoured when building all five article route families,
as they already were in the lists. Horizon's internal source links also exclude
drafts from their public-page index.

Validation: 32 JavaScript tests pass. A production build with one draft fixture
in each of five collections confirmed their absence from direct routes, search
and the sitemap. Fixtures were removed and the clean production build repeated.
All indexed routes and anchors were checked. PR #200's Pages run 34724517890
succeeded at 23:06 UTC. Its live withdrawal record was inspected. The eight old
proposal PRs #186 to #193 were closed individually with the review reasons.

The expanded index has 610 validated entries. Named tool searches for agent
check and tokens rank their interactive tools above incidental archive mentions.


## 12 September 2026: model comparisons with useful assumptions

Removed 117 numerical capability ratings from the 39-model roster. They had no
published measurement method. The model bot no longer assigns default scores
to proposals, and the data validator rejects the old rating fields. Reference
metadata still needs review. Existing price verification and delta guards stay
in force.

Model Explorer now redirects to one Model Comparison. The overlapping card and
timeline component was removed from the bundle and tool list. The replacement
compares dated token rates against editable input, output and call counts.
Illustrative presets state their assumptions. Exact model IDs are searchable
and copyable. The CSV includes the workload, unknown states, saved context,
check dates and source URLs. It guards against spreadsheet formula text.

Missing rates remain unknown. Input and output must fit the saved context to
produce an estimate. The UI calls these reference limits, explains excluded
charges and does not equate low cost with answer quality. Blank, fractional,
negative and unsafe counts cannot silently produce a zero-dollar total.

Validation: 37 JavaScript tests and 92 bot tests pass. Data and Horizon checks
report no errors. The production build has 887 pages. All 38 local links from
the comparison page resolve. The old Explorer route redirects and is removed
from the search index, which now contains 609 entries. No provider call was made.

PR #201's Pages run 34725367527 succeeded at 23:25 UTC. Live search ranked the
agent tool first, updated its active descendant with ArrowDown, and returned
focus to the opening button after Close. Loading and empty-result footer text
was refined in this pass.


## 12 September 2026: JSON contracts that are actually checked

The old JSON validator checked only a few keywords, counted individual rule
passes and could ignore numeric limits, additionalProperties or alternatives
while returning a pass. Null types and structural enums were also mishandled.
The replacement uses pinned Ajv 8.20.0 and ajv-formats 3.0.1 for draft-07 and
2020-12. It distinguishes syntax-only success, schema errors and actual output
failures. Unknown keywords and formats, unsupported drafts, remote references
and async schemas cannot become an accidental success.

Four worked examples include both broken and matching outputs: classification,
a bounded tool call, invoice extraction and answer-or-abstain. Reports show
JSON Pointer paths and the failed constraint, with a copy action. Editing either
input cancels the current job and clears its prior result. A pass concerns the
contract only, not factual accuracy or permission to execute a tool.

Compilation and validation run in a separate worker loaded on request. No
remote schemas are fetched. No types are coerced, fields removed or defaults
inserted. Each editor is limited to one million characters for validation and
formatting. A 2.5-second limit terminates costly regex or schema work, with an
explicit no-verdict state. Reports show at most the first 100 failures.

Validation: 46 JavaScript tests and 92 bot tests pass. Coverage includes both
drafts, null and union types, structural enum equality, numeric bounds, local
references, alternatives, conditionals, invalid schema shapes, inherited
property names, unsupported features, cancellation and a real worker stopped
during a pathological pattern. Content, model and Horizon validators pass.
The production build has 887 pages. The validator UI is under 4 KB gzipped,
with the 152 KB validation worker loaded only when a check is requested.

PR #202's Pages run 34726346880 succeeded at 23:48 UTC. Live verification found
Sonnet by its exact model ID, changed 1,000 calls to ten and produced $0.105,
kept Laguna's unlisted price unknown for zero calls, and confirmed CSV export.
The model page was visually inspected. Search's native Escape key check also
closed the dialog and restored focus to its opening button.


## 13 September 2026: fewer claims, a better record

Five earlier essays were rewritten with explicit corrections. Removed
unsupported pricing and monitoring allegations, a claimed 80 per cent prompt
reduction, an undocumented whole-project test, blanket dismissals of agent
controls and a mental-health metaphor for hybrid routing. The replacement
articles state what was withdrawn and offer concrete evaluation questions.
Original dates and URLs remain, with links to the earlier Git versions. The
OCR correction from the previous pass now shares the same structured record.

A correction date and summary render prominently on the article and provide
its actual dateModified metadata. The Thoughts page leads with six corrections
and uses a compact monthly archive instead of a long stack of decorative cards.
The homepage and related links for field notes recommend actual build notes.
A third notebook entry documents the JSON validator failure and its real tests.

The cause of the unsourced essays was explicit in the old thoughts prompt:
it required a strong hot take and forbade source links. The new bot includes
feed URLs, asks for attributed claims and a concrete uncertainty, and forbids
invented first-person tests. A strict JSON response is converted into canonical
frontmatter with draft true. Unknown source URLs, missing citations, raw HTML,
incomplete output and false field-note/correction tags are rejected. Existing
files cannot be overwritten, and truncation is a failed generation. Drafts
are counted separately from published items. No live generation was invoked,
and the separate systemd host is still unverified.

Validation: 107 bot tests and 46 JavaScript tests pass. Fifteen new bot cases
cover canonical metadata, source restrictions, insufficient-input early exit,
truncation and refusal to overwrite or publish an unchecked draft. Content,
model and Horizon checks pass. The ten changed reading journeys have 578 valid
local links and the 610 search entries resolve. Original tag routes are kept.

PR #203's Pages run 34726825234 succeeded at 00:00 UTC. The live JSON tool was
visually inspected. Classification failed on the three expected constraints,
the matching example passed, edits cleared the result, and invoice extraction
identified the date and two numeric errors. A pathological pattern stopped
after the browser timeout and the next example remained usable.


## 13 September 2026: model weights with sources

The model browser still carried four incorrect closed-weight labels: Mistral
Large 3, Mistral Small 3.1, Kimi K2 and Kimi K2.6. The old boolean also blurred
public files, gated access and different licences. We checked publisher model
repositories using their public metadata and recorded exact revisions,
published weight-file counts, model-card licence labels and access conditions.
Nineteen tracked models now have those records, including Laguna XS.2.

The comparison links directly to those revisions. Its filter asks whether a
weight source is recorded. Missing evidence does not become a closed-weight
claim. Llama's gated files are labelled as gated, and custom model-card terms
are not represented as an open-source certification. The CSV includes the
weight source, licence, access condition and check date. No weights were
downloaded and no model inference ran during the audit.

Removed 273 unused reference values: promotional descriptions, strengths,
openSource booleans, model-family labels, release dates and capability flags.
They were no longer used by any tool, and some contradicted the recorded data.
The catalogue keeps exact IDs, names, providers, context references, dated
prices, tracking links and checked weight records. All price and context
values were compared before and after and remain unchanged.

The roster bot no longer guesses a release month or supplies capability
defaults. New entries carry rosterProposal true and an unknown weight record.
Validation prevents that marker from merging until the entry is reviewed.
The legacy price delta and locked-field checks remain. An audit file records
the 19 sources and four incorrect prior labels.

Validation: 49 JavaScript tests and 107 bot tests pass. All content, model and
Horizon checks pass. The production build has 889 pages. Tests cover missing
weight evidence, gated access, malformed records and provenance in CSV output.
The unlisted Laguna API price remains unknown despite its published weights.

PR #204's Pages run 34727595474 succeeded at 00:18 UTC. Its live correction
record was visually inspected. The prompt essay keeps its original 3 July
date, separately displays the 13 September correction and links the original
text. The archive shows six corrections and 124 earlier essays.


## 13 September 2026: restore a verifiable daily price job

The separate bot server remains unverified, so source repairs alone cannot
restore its daily timers. The new Model price snapshot workflow runs the unpaid
public-catalogue check in GitHub Actions, daily at 05:30 UTC. A push affecting
its script or workflow also starts a check, making the first deployment a real
integration test. No AI provider key or inference call is needed.

Only existing model IDs and token-price fields can change. The planner rejects
empty, duplicate or badly incomplete catalogues. It preserves all other model
metadata. Missing quotes stay unknown. Changes over 50 per cent, zero-to-paid
changes and changed locked prices are held as review-needed, excluded from
cost calculations and recorded with their actual quoted values. The snapshot
records all 39 comparisons and a hash of the public response.

A read-only job checks the candidate data and builds the site. It passes an
exact commit bundle and Pages artifact to a separate publishing job. That job
checks the commit, parent, allowed paths and file modes before a normal
fast-forward push. A concurrent change or repository branch rule rejects it.
The candidate is retained if publishing fails. Since a GitHub token push does
not start the ordinary Pages workflow, this workflow deploys its checked
artifact without running project code with publication credentials.

The ordinary Pages build now also runs model, Horizon and JavaScript checks,
so a direct bot commit cannot skip the same data gates. Pages credentials are
limited to its deployment job. Pipeline copy distinguishes the GitHub price
job from the still-unverified server bots. New run records link to the actual
workflow and describe the zero inference cost separately from hosting.

Validation before first execution: 55 JavaScript tests and 107 bot tests pass.
All content, model and Horizon checks pass, and Actionlint reports no workflow
errors. The production build has 889 pages. Replaying the previously fetched
445-model catalogue gives 37 verified prices, two unlisted IDs and zero price
changes. No live refresh was invoked locally. Actual scheduled publication
still requires the first post-merge workflow run and will be checked next.

PR #205's Pages run 34728191461 succeeded at 00:32 UTC. The live weight filter
shows 19 entries and two gated sources. The homepage's three notebook links
were checked against its rendered content.

## 13 September 2026, project and feedback pages

The first Model price snapshot run completed successfully in GitHub Actions at 00:55 UTC. Run [34729167469](https://github.com/valorifutures/softcat.ai/actions/runs/34729167469) fetched the real public catalogue, checked all 39 tracked IDs and published data commit `43abdfed732c03072f4b6e64dc5a91fc59b43880` through its separate publishing job. Both the normal Pages run and the snapshot's inline Pages deployment succeeded. The live Pipeline shows the real run at 00:54 UTC, and the model comparison displays that same snapshot date. There were 37 verified prices, two unlisted models, no price changes and no paid model call.

The About page previously claimed practitioner credentials and a Latin etymology without supporting material. It now explains the actual playground, tools, notebook and source records, with direct links and a cream SOFT CAT name card. Its editorial standards describe dates, evidence, corrections and the limits of run records. The collective identity remains anonymous.

Contact now gives visitors three specific routes: a reproducible bug, a sourced correction or a small experiment with a way to judge the result. Three repository issue forms support those links. Email remains available, without the old promise that every message is read. The page explains that GitHub issues are public and asks for a small redacted example. No message or issue was sent during this work.

The production build passes at 889 pages. Parsed the four feedback YAML files, checked unique form field IDs and required labels, and verified all 78 internal links across the two built pages. Layout changes are CSS-only with narrow-screen rules and no additional client script. Live visual checks follow publication.

A further tool review found that Prompt Workbench emits Anthropic cURL requests containing OpenRouter IDs, fails to quote apostrophes safely, claims clipboard success before it resolves and only hands the system prompt to Chat Playground. Those concrete faults are the next batch.

## 13 September 2026, Prompt Workbench repair

PR #207 deployed successfully in [run 34729677617](https://github.com/valorifutures/softcat.ai/actions/runs/34729677617) at 01:06 UTC. The live About page and three Contact routes were inspected and screenshotted. The source and issue-template links match their intended destinations. No feedback message was submitted.

Prompt Workbench's old cURL export paired OpenRouter model IDs with Anthropic's direct endpoint. A normal apostrophe could also break the surrounding shell quote. It now exports OpenRouter chat requests with the exact selected ID, standard message roles and a visible 2,048-token output limit. A POSIX shell fixture proves that apostrophes, quotes, backticks, dollar signs, command-substitution text, newlines and Unicode arrive unchanged at a stub request function. No network request or actual API key was used in that test.

The editor now shows a complete export preview and offers copy and download. Clipboard success waits for the browser operation. Four worked examples replace eight generic templates, including a valid invoice JSON Schema and an example where the source cannot answer the question. Variable replacement uses only explicit string values, does not recursively expand input and stops oversized expansion before constructing a large result. Missing variables block request exports while remaining visible in plain text.

Saved prompts retain the old library format and assistant prefixes. Each new save keeps earlier versions. Library reads validate the whole record set, writes detect another tab's changes, and failures leave the editor and existing storage intact. Backups can be downloaded and imported without replacing existing prompts. Invalid stored data can be downloaded for recovery. Loading over edited content and deleting a saved version have explicit in-page controls.

Chat Playground now imports both the filled system prompt and user draft with the selected model, once through tab session storage. It never sends on import. Expired or malformed transfers are rejected. A model missing from the current verified list requires a new choice. The user draft can be edited before adding a key. Assistant prefixes remain exportable but do not transfer to the playground, which does not implement prefilling. Privacy text records the transfer behaviour.

Validation: 65 JavaScript tests pass, including ten new regression tests. All content, model and Horizon validators pass. The production build has 889 pages. Live interaction checks follow deployment. A separate Prompt Diff review found an unbounded synchronous LCS allocation, which is queued next.

## 13 September 2026, bounded prompt comparisons

PR #208 deployed in [run 34730422048](https://github.com/valorifutures/softcat.ai/actions/runs/34730422048) at 01:24 UTC. The live Workbench showed the correct OpenRouter endpoint and selected Sonnet model ID, copied the export and preserved two QA versions through a reload. The original version restored the Saturday question. A later version transferred the weekday question and selected model into Chat Playground. Both the system prompt and user draft were inspected after transfer. Send remained disabled without a key and the draft could be edited. No model request was made. The two explicitly named QA versions remain temporarily for the next integration check.

Prompt Diff previously built an unbounded two-dimensional LCS table synchronously on every edit. A long pasted prompt could exhaust the page's memory. It now compares only when requested, in a worker with a two-second deadline. Shared boundaries are trimmed before detailed work. A two-million-cell budget and 600-segment display limit produce explicitly labelled changed blocks when a detailed alignment would be too large. No text is truncated, and the description explains that shared words can remain inside a marked block. Editing clears and cancels the previous result.

The Workbench picker validates the saved library, distinguishes versions by date, fills saved variables when requested and offers template text as a separate choice. It does not modify storage. The comparison has labelled editors, keyboard-scrollable result regions, optional whitespace marks, semantic insertion/deletion marks and a report containing both prompts and the dated price source. Cost reductions now retain their minus sign. The unsupported claim of roughly 15 percent token-estimate accuracy has been removed.

A new field note, “An export should survive an apostrophe”, records the actual Workbench failure and its shell and browser checks. Its timestamp is the writing time, and it links the merged PR and test source.

Validation: 73 JavaScript tests, 107 Python bot tests, all three validators and the 891-page build pass. New fixtures reconstruct both inputs exactly across 100 whitespace/Unicode pairs, preserve large inputs through the block fallback, enforce the size and display limits, retain small negative cost deltas and terminate a stuck real worker. Checked headings, unique IDs and 162 local links across the two prompt tools, notebook and new field note. The worker bundle is 1.95 KB and the Diff UI is 4.56 KB gzipped. Live interaction checks follow publication.

## 13 September 2026, live comparison verification and hover contrast

PR #209 deployed in [run 34731220537](https://github.com/valorifutures/softcat.ai/actions/runs/34731220537) at 01:43 UTC. The shorter worked pair showed an input-cost delta of minus $0.00000756 at the selected saved rate. Copy report succeeded and editing cleared the old comparison. Two roughly 30,000-character prompts produced labelled changed blocks while the page remained usable. Both saved Workbench QA versions loaded their distinct questions with variables filled. Those two versions were then individually deleted through the Workbench controls, restoring the initially empty library. No API key or model request was used.

The live screenshot exposed a CSS specificity problem: the generic button hover colour could override the dark text of a lime primary button. Explicit primary-button hover rules now preserve dark text against a lighter lime background in both prompt tools. This is a small visual repair before the editorial retirement batch. No new behaviour tests were needed for the two CSS rules.

The archive inventory found 114 entries added by bot thought commits, three early opinion pieces and one launch article outside the already corrected essays and field notes. The 114 bot essays have no external source URLs. The old generator explicitly required no source links. Sampled numerical claims included 16x throughput, 90 percent accuracy gains, 90 percent machine internet traffic and a benchmark score presented as a general production success rate, without the necessary source, model or test details. The next curation will retire the unsourced series and three weak early opinions, preserve source history and old routes, and correct the launch article's present-tense description of the older bots.

## 13 September 2026, retiring the unsourced essay series

PR #210 deployed in [run 34731828772](https://github.com/valorifutures/softcat.ai/actions/runs/34731828772) at 01:58 UTC. Live inspection confirms that the primary-button hover retains dark text on its light lime background.

Removed 117 essays from the reading collection: 114 added by the bot's thought commits and three weak early opinions. The entire group had zero external source links in the published body. The automated cohort followed an instruction explicitly forbidding source links, with repeated sweeping conclusions and numerical claims that could not be traced from the page. This is an editorial retirement, not a declaration that every sentence is false.

A public removal record lists each original title and date. Every old article URL now explains its removal and links to its exact preserved Git source. The machine-readable inventory records the source revision, original blob hash, originating commit and reason. All 117 blob hashes were checked against the frozen source revision. The notices ask search engines not to index them, and the removed text is absent from site search, RSS, sitemap, tags and related reading. The Horizon validator permits the 35 existing retired-essay references only in historical records, never as support for an active entry.

Seven corrected essays remain with four field notes. The launch article keeps its actual 13 March publication date and now describes the old six-job design as history. It links the real September repair and successful GitHub price run, and distinguishes those from the separate unverified server. The Thoughts index presents the corrections and removals without duplicating the same articles in a monthly list.

Checking all reading paths exposed seven missing glossary tag routes and 36 broken links. Both tag indexes now use one shared published-content catalogue that also includes prompts and glossary terms. Entries are grouped by kind, undated prompts stay undated, and the old nested article/tag anchors are removed. Search now includes the correction/removal records, About and Contact. PostLayout also forwards the page's breadcrumb metadata, which was previously discarded.

Validation: 77 JavaScript tests, 107 bot tests and all three data validators pass. The production build reports 885 pages. A full crawl checked 47,891 internal links with no broken destinations, every retired route and all 498 indexed search destinations. The retirement routes have noindex metadata, one main heading and unique IDs. No paid model call was made. Live review follows publication.

## 13 September 2026, a real context budget

PR #211 deployed in [run 34733242231](https://github.com/valorifutures/softcat.ai/actions/runs/34733242231) at 02:31 UTC. The public removal record, expandable May list, representative notice, corrected launch article and restored glossary tag were checked live. The notice's source URL points to the frozen original file. Search for “removed articles” finds the removal record. A visual check confirmed the notice's layout.

The old context visualiser listed eight hard-coded models and set every bar to the same percentage. It could not compare whether one actual request fitted different limits. It is now a Context Budget Planner, with inputs for instructions, repeated history, documents/new input, tool definitions/results, reply allowance and unused headroom. Three illustrative workloads expose different constraints. A copyable or downloadable plan preserves all counts, exact limits and their dated source. The same request can be compared across the full tracked roster.

Fetched OpenRouter's public 445-model catalogue at 02:31:34 UTC without an API key or paid inference. Thirty-seven tracked IDs have usable context quotes and two are unlisted. Five entries disagree between the catalogue context and its top-provider context. The review preserves both values and uses the smaller known limit, separately checking the top-provider output cap. For Sonnet 4, the two context quotes are 1,000,000 and 200,000 tokens. These remain catalogue records, not a guarantee of live route acceptance.

Removed the rounded contextK fields from the public model data and replaced them with exact, sourced records. All 39 were replayed against the fetched response, whose SHA-256 fingerprint is saved in the review. Prices, weight evidence and other model metadata were preserved. Model Comparison now uses these same limits, rejects known output-cap violations and includes the exact context provenance in CSV exports. The legacy server price job preserves reviewed context and no longer silently adds rounded values. Both the server and GitHub price fixtures cover preservation of the reviewed context. No server job was run.

Validation: 84 JavaScript tests, 108 bot tests, all three validators and the 885-page build pass. The clean output contains 885 HTML files and 499 indexed search entries. Its complete crawl checked 41,069 internal links without broken destinations. New fixtures cover divergent quotes, precise boundaries, missing limits, invalid and unsafe budgets, separate output caps, zero-count plans and exported assumptions. The earlier local retirement crawl also included stale tag output from the prior collection. These are absent in this clean build. Live interaction checks follow publication.

## 13 September 2026, text estimates that account for the whole transcript

PR #212 deployed in [run 34733943861](https://github.com/valorifutures/softcat.ai/actions/runs/34733943861) at 02:49 UTC. The live planner's 274,000-token code example exceeds Sonnet's planning context by 74,000. Its long-reply example uses 85,000 total tokens but still exceeds the separate 64,000 output cap by 6,000. Copy succeeded. Zero-count Laguna remains unknown, filtering finds GPT-4.1's exact 1,047,576-token context, and a negative count gives an error. The shared Model Comparison rejects a 64,001-token Sonnet reply. Both the input area and cream result card were visually inspected, including button hover.

The text-cost calculator previously discarded unlabelled prefixes and ignored system instructions. A fully unrecognised transcript could therefore appear to cost zero. It now validates the whole transcript before showing a result. System instructions count as repeated input, each reply requires a preceding user message and literal role labels inside fenced code are preserved. A strict message-JSON option supports exact strings without interpreting their labels or fences. Unsupported message types and extra fields are rejected instead of silently omitting possible charges.

Visitors can inspect every parsed message and each call's repeated history. A final user message produces an explicitly input-only planned call. Missing output is omitted, not assumed free. Single-request mode also labels an empty output field as input-only. The same recorded context and output-cap checks used by Model Comparison now apply here, and one impossible call cannot disappear into a partial total. The page remains clear that character estimates are not real tokenizer counts or provider usage.

Copy and download preserve original text, approximate counts, per-call status, dated prices, context limits and assumptions. Inputs stay in the page and are not saved. Both formats have a 200-message and 200,000-character transcript bound. Oversized text is rejected without truncating it. The new layout includes examples, labelled mode controls and keyboard-scrollable message and cost regions.

Validation: 91 JavaScript tests, 108 bot tests, all three validators and the 885-page production build pass. Seven new parser/cost fixtures cover repeated system text, rejected preludes, code fences, CRLF, strict JSON, size bounds, missing replies, impossible calls and report provenance. The complete link crawl is clean. Live interaction checks follow publication. No paid model call was made.

## 13 September 2026, a smaller prompt collection with checks

PR #213 deployed in [run 34734576478](https://github.com/valorifutures/softcat.ai/actions/runs/34734576478) at 03:05 UTC. Live checks rejected an unlabelled prelude and an unsupported tool_calls field before pricing. The growing conversation example produced per-call input estimates of 11, 45 and 71 tokens, with 24 and 16 output tokens and a final input-only call. Its combined supplied text estimate was USD 0.000981. Copy succeeded. Strict JSON preserved a literal role label and an unclosed fence inside one message. Single-request mode also labelled its missing output as input-only. No model call or persistent browser data was created.

The prompt inventory contained 84 templates, including 66 added by bot commits. It included near-duplicate agent validators and KV-cache prompts, requests for numerical reliability or confidence scores without defined measurements, and an extraction template promising clean JSON every time. Retired 72 templates, comprising all 66 generated entries and six earlier templates. This is an editorial decision, not a claim that every template failed.

The remaining twelve tasks were rewritten as worked recipes. Each names its inputs, supplies an example and target, gives explicit checks and explains what a response cannot establish. The examples cover grounded extraction, source summaries, rubric-based answer comparison, tests, code review, debugging, refactoring, prompt reduction, assistant boundaries, accessibility evidence, query plans and text-token costs. They are labelled as targets, not saved responses from a model. Actual fixture checks reproduced the JavaScript boundary and zero-quantity bugs, checked four refactoring cases, reconciled USD 0.0288 of illustrative usage and compared an in-memory SQLite query before and after an index. The SQLite fixture returned the same twenty rows in the same order. No latency gain was measured.

The collection has search and task filters. Recipe pages switch between the reusable prompt and filled example, with clipboard success reported only after copying succeeds. Each can open an editable Workbench draft with its example inputs. Nothing is saved or sent automatically. A public review and 72 noindex retirement notices preserve exact source revisions, blob hashes and originating commits. Dates are labelled as Git history dates because the old templates lacked publication dates. Retired material is absent from active collections, search, tag pages and sitemap.

The prompt bot now proposes exactly two unpublished JSON drafts. Publication metadata is owned by the writer, not accepted from model output. The writer rejects duplicate JSON keys, unexpected fields, truncated batches, retired tasks, existing paths and attempted review-state injection. It validates the whole batch, creates files exclusively and checks the resulting frontmatter before history or Git changes. Failed validation or interrupted writes remove only that batch's files. A competing file is preserved. Run records report zero publications and two proposals. The separate host remains unverified and no paid generation job was run.

Validation: 95 JavaScript tests, 124 bot tests and all three data validators pass. A temporary unpublished fixture was excluded from every built page, search entry, tag route and Workbench payload. The fixture was removed afterwards. The production build has 724 pages, 429 search entries and 245 tag pages. A full crawl checked 33,912 internal links without broken destinations. All 72 prompt source blobs match their frozen revision, and both sets of retirement notices retain one main heading and unique IDs. Live interaction checks follow publication.

## 13 September 2026, the workshop directory and old recommendations

PR #214 deployed in [run 34736228880](https://github.com/valorifutures/softcat.ai/actions/runs/34736228880) at 03:45 UTC. Live recipe filters narrowed regression to one result, then zero with Source work, and restored twelve with Clear filters. Keyboard activation switched the extraction recipe to its filled example. Copy succeeded and its desktop prompt/target layout was inspected. Workbench received the template and both example variables without saving or sending. Saved remained zero. An unknown recipe showed a neutral notice without changing that library. The representative retirement notice preserved its 25 March Git date and exact source. Search found the current collection and review, not the retired validator.

Rebuilt the Tools entrance as a static workshop directory. Eight tool cards state their purpose and data behaviour. A short first lap links a worked extraction recipe, its editable Workbench draft and the JSON checker. Seven tools need no API key. The one connected tool visibly names OpenRouter, the visitor's key and provider charges. Prompt recipes now have a main-navigation link. The unused client-side category filter and weekly feature-rotation module were removed.

Retired the 38-entry external write-up series, comprising 34 bot discoveries and four early recommendations. Most discoveries summarised technology-news articles, while the early entries included first-hand-use claims and strong product verdicts without linked test records. This is a decision to stop maintaining that recommendation directory, not a judgement that the products are bad, unavailable or unsafe. A public review and old-route notices keep every original title, publication date, immutable source revision and blob hash. Historical link-check dates are explicitly HTTP reachability records, not evidence of hands-on testing.

Corrected the three local guides against the implementation. The context guide explains whole-request budgets and separate output caps. The calculator guide removes the unsupported 15 percent token-estimate accuracy claim and records the actual repeated-history example. The site guide replaces its blanket self-maintaining claim with the checked GitHub publishing path and the still-unverified server boundary. Each retains its original publication date, shows a separate September correction and links implementation evidence and earlier text.

The tool bot now accepts a bounded JSON proposal with a supplied source link and writes only a canonical unpublished draft. It rejects model-authored review state, duplicate keys, invented source URLs, truncated responses, retired titles or sources, and existing paths. Failed content validation removes the created draft before history changes. The link verifier skips drafts and cannot promote them. Run records distinguish one proposal from zero publications. No paid generation or external product test was run, and the separate server was not restarted.

Validation: 97 JavaScript tests, 141 bot tests and all three data validators pass. A temporary tool draft stayed out of every built HTML page, search entry, tag route and text export. It was then removed. Clean production output has 632 HTML pages, 392 search entries and 152 tag pages. The full crawl checked 30,534 internal links without broken destinations. All 38 tool source blobs were checked, alongside the 72 prompt and 117 essay records. The new directory, review, guide and retirement pages have one main heading and unique IDs. Live visual and navigation checks follow publication.

## 13 September 2026, a permanent offline publication gate

PR #215 passed CI in run 34737099587 and merged as 4da2cddc3daeb798ebc3a5929e65c90edf531cfa. Its Pages run 34737190807 remained queued for a GitHub-hosted runner during this pass, with no build steps executed. The prior site remained available. This checkpoint does not claim that the directory was already live.

Turned the one-off built-output audits into a repository check. The read-only gate follows local links, fragment targets, redirects, HTML-referenced assets and discovery-index destinations. It detects duplicate IDs, nested links and missing or repeated main headings in the shared site layout. Standalone art rooms retain their own document designs, while their links, assets and IDs are still checked. This is not a claim of complete accessibility or external-link verification.

The content inventory uses the same locked YAML parser as the existing validator. Published records must have built routes. Drafts must not acquire routes or index entries, and removed or draft-only tags must not leave stale output behind. Each retirement notice needs a heading and noindex metadata, must stay out of search, feed and sitemap, and must match its preserved Git blob. A future custom 404 page must also remain outside discovery indexes.

The gate runs after the build in PR validation, normal Pages deployment and the model-price candidate job. It adds no network requests and no write permissions. The price workflow's publishing job remains unchanged. Editing that workflow will also trigger its existing unpaid bootstrap snapshot after merge, subject to runner availability.

Validation: all 97 JavaScript and 141 bot tests pass, along with twelve new standard-library publication fixtures. They exercise broken destinations, missing fragments and assets, path escapes, malformed indexes, nested links, duplicate IDs, draft leaks, stale tags, retirement metadata and source mismatches. Actionlint passes for the three workflows. The actual 632-page build passes 31,471 internal references and 3,246 local asset or metadata references, with 392 search entries, 183 content records and 227 verified retirement notices. The queued deployment and future live checks remain distinct from this offline result.

## 13 September 2026, finishing the publication gate

The maintainer stopped the overnight loop and then authorised completing the pending PRs and a content tidy-up. The recurring loop is disabled. PR #215 has a successful Pages build, but its deploy job remains queued. PR #216 has a queued CI build. GitHub refused to rerun either pending job because it considers the containing runs active. These states do not establish a build failure or a successful deployment.

Added concurrency scoped to each PR so a future revision cancels its own obsolete validation run. Separate PRs remain independent and every validation step is retained. The earlier queued run predates this configuration and is not guaranteed to be cancelled by it. The next real commit receives fresh checks.

Validation of this follow-up: actionlint passed for the updated workflow, all twelve publication-gate fixtures passed, and the production build produced 632 pages. The gate checked 31,471 internal links, 3,246 local assets and metadata references, 392 search entries and all 227 retirement records without errors. Hosted CI is still required before merging.

## 13 September 2026, removing the last misleading demo and finishing the reading paths

PR #216 passed hosted CI in run 34746422029 and merged as 4849b59127f1ca9a71018259344042092eba0120. Pages run 34746575258 succeeded at 08:00 UTC. The earlier PR #215 deployment and PR #216 validation runs also completed successfully. The live Tools page was visually inspected and its DOM confirmed eight tools, the OpenRouter disclosure, three corrected guides and the 38-entry removal record.

Removed the 1,000-line trace renderer. Its hard-coded run date, counts, timings and LIVE status had been promoted by the homepage as recorded activity. The old route now carries a noindex retirement explanation, links to actual pipeline records and preserves the exact earlier source in Git. The homepage card now opens the existing Context Budget Planner. The retired demo is excluded from the sitemap.

The reading export now preserves all seven thought correction notices, all three tool reviews and the examples, checks and limits for all twelve recipes. Original dates and per-entry URLs remain explicit. Illustrative targets are distinguished from recorded model responses, and historical news is labelled as an archive. The export states its scope and excludes drafts. Updated llms.txt and the worker context to reflect the curated directory and recipes.

Added a custom 404 page with working recovery links, removal-record links and the shared keyboard-accessible search control. The publication gate caught a canonical URL pointing to Astro's intermediate /404/ route. The page now declares its actual /404.html canonical path through the shared layout, and stays out of the sitemap and search index.

Validation: 101 JavaScript tests, 141 bot tests and twelve publication-gate fixtures pass. Content, model and Horizon validators pass. The 633-page production build passes 31,558 internal-link checks, 3,256 local asset and metadata checks, all 392 search entries and all 227 preserved retirement records. Export inspection found seven corrections, three reviews and twelve explicit recipe check sets. The local browser preview was blocked by the browser environment, so visual and keyboard checks of the new pages follow deployment. No paid model call was made. The separate server remains unverified.

## 13 September 2026, live verification and a paused handover

PR #217 passed every hosted validation step in run 34746811362 and merged as c1a05997fbd657e637bfc9203e117d837ec27203. Pages run 34746872537 completed successfully at 08:08 UTC. The live homepage opens the Context Budget Planner in place of the trace demo. The old trace URL explains the fixed figures and links to its exact earlier source.

The live text export returns HTTP 200 and contains seven correction notices, three tool reviews, twelve illustrative recipe targets and twelve check sets. A deliberately missing URL returns HTTP 404 with the custom noindex page. Keyboard Tab reaches Skip to content and Enter moves focus to the main region. Enter on the header search control opens the dialog. A nonsense query shows an explicit zero-result message, and context budget finds the tool and its corrected guide.

The desktop recovery page was visually inspected. Its two primary recovery links, one on 404 and one on the trace notice, now use the existing filled button style for a clearer next action. Responsive wrapping and the shared mobile breakpoints were inspected in CSS. An actual mobile browser viewport was not available in this follow-up. This is not recorded as a mobile browser test.

The checkpoint has no active branch. The recurring loop remains disabled, and there is no promise of further unattended execution. The separate bot server and fresh paid model runs remain outside what was verified. The final checkpoint and button classes still pass the normal PR and Pages gates.

## 13 September 2026, making Horizon the main experience

The maintainer approved the interactive Horizon direction and asked for repeated checks, refinement and release. The homepage now leads with Horizon and previews its five futures. The agent decision experiment remains available further down the homepage. The main navigation puts Horizon first.

The new page uses a paper and forest palette, readable rows and a briefing that changes with the selected future and outlook. Equal calendar intervals show explicit ranges. Optimistic deadlines use diamonds. Open-ended sceptical wording remains text, without borrowing the old representative years as precise forecasts. Every future exposes assumptions, blockers, implications, a signal to watch and primary sources with stated limits. Shared URLs preserve the selected future and outlook, including browser history. Copy failure reveals a selectable URL.

The evidence was reassessed against primary research and publisher documentation on 13 September. The April arrival windows remain illustrative scenarios. They were not recalibrated or given fresh probabilities. The education assessment explicitly distinguishes improvement within institutions from the older full replacement threshold. An interactive AGI section compares breadth, economic work and adaptation, with sources and our proposed evidence criteria.

The earlier observations, forecasts, arguments and history now live in the supporting record. Old Horizon fragment links continue to their matching entries, including repaired Now anchors. The earlier five-futures route redirects to Horizon and stays outside search and the sitemap. The unused strip renderer and its uneven-axis helper were removed. Historical source data and dates remain intact.

Validation: the production build has 634 pages. All 108 JavaScript tests, 141 bot tests, twelve publication fixtures and three data validators pass. New regression cases cover vague dates, equal axis intervals, all fifteen shared-view combinations, invalid URL state and date changes without a matching evidence review. The built-site audit checks every internal link, fragment and local asset without errors. The second build and publication audit passed after refinements. Static output includes the default briefing and no-JavaScript reading links. Local browser preview access is blocked by the browser environment, so visual and keyboard checks follow the hosted release. Hosted CI and deployment are still pending at this checkpoint. The recurring loop remains disabled.

## 13 September 2026, live Horizon review and final refinements

PR #219 passed hosted validation in run 34779156310 and merged as 633c8f2027f4dcee0d9cca8c5f61d7d01b107b7a. Pages run 34779219315 completed successfully at 19:57 UTC. The homepage, default map, sceptical presentation, evidence section and AGI definition panel were visually inspected on the live site.

The live briefings and evidence changed with the selected futures. Enter selected General intelligence and Space selected its optimistic outlook. Economic work and adaptation opened their corresponding AGI definitions. An education/sceptical URL opened with the correct selection in a second tab. Browser Back restored the preceding education/pragmatic state. Copy reported success and an actual paste into the local site-search field reproduced the exact AGI/optimistic URL. The browser's clipboard inspection API returned empty despite the successful paste, so the user-visible paste was used as the verification. No external message was sent.

The older scenario fragment redirected to the matching entry in the supporting record. The retired five-futures route preserved a robotics/sceptical query through its redirect. The homepage places the five-future preview beside the main invitation. Search finds the new page, evidence record and review record.

This review exposed misleading presentation of the existing branch data: some counterevidence would accelerate change, even though the panel labelled it as a delay. The final refinement uses “What this assumes” and “What could change this view”. Pragmatic education also states its partial institutional scope beside the broader definition. Existing historical scenario wording is preserved. A Horizon search tag and a new search shortcut put the main experience ahead of supporting records, without changing the search algorithm.

The final refinement passes its production build, eleven focused Horizon/search regression cases, Horizon validation and the complete 634-page publication audit: 31,660 internal links and 3,262 local asset or metadata references. The actual built search index returns `/horizon` first for “horizon”. Hosted gates still apply to this follow-up commit before publication. Responsive wrapping and breakpoints were reviewed in CSS. The browser exposed no mobile viewport, and its zoom shortcut did not change the viewport. No mobile device test is claimed. The checkpoint clears the active branch for handover, with the recurring loop still disabled.

## 13 September 2026, refreshing a returning visitor’s search index

PR #220 passed hosted run 34779709932 and deployed as acb645af72bae1079b0e760f3bc56a6513d8a0ad in Pages run 34779766500 at 20:08 UTC. The live education view shows its partial scope and new counterevidence label. Search offers the new Explore Horizon shortcut.

The last live check found that a returning browser still ranked the earlier index. An independent HTTP revalidation returned the new Horizon tag with status 200, while the index response declared `max-age=600`. The new page was inheriting the previous deployment’s browser-cached JSON. Search now requests HTTP revalidation the first time it loads an index in a page. The existing in-page index, abort behaviour and retry state are retained. This adds no service, persistent storage or new data destination.

The fix passes the production build, the four search regression cases and the full publication audit. Hosted checks apply before merge. Verification after deployment must use the existing browser session that exhibited the stale result, so a clean browser cache cannot conceal the failure. The earlier live checks, desktop-only limitation and disabled recurring loop remain as recorded above.


## 13 September 2026, five evidence-responsive scenario c…6293 tokens truncated…fied date change and its numeric day movement.


## 18 September 2026, Feral recovery and resumed evidence review

Feral cycle 8 is resolved. [PR #241](https://github.com/valorifutures/softcat.ai/pull/241) published Off Register after the independent critic rejected invalid SVG clipping on attempt 1 and passed the correction on attempt 2. The exact-head gate, 321 tests, hosted validation and [Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/35374303253) passed. Live artwork, nine keyboard axis adjustments, frozen proofs, explicit replacement and the eight-creation index were checked. The browser tool did not confirm the download event. Exact export bytes passed the independently rerun client harness and SVG renderer. The Feral ledger preserves this history. No additional creation was commissioned.

The overlapping evidence pass had deferred. After the maintainer requested the fix and the release completed, we resumed in a separate worktree. All five predictions were compared with their explicit tests using nine retrieved primary pages. We appended an 18 September review, preserving both earlier records and every milestone, resolution rule and target: AGI and robotics end-2031, agents end-2028, software end-2027, education end-2029. All recorded target movements are zero days.

The judgement remains unchanged. Interactive benchmark definitions do not establish our broad human comparison. Response confidence and isolated tool calls do not establish completed workflows. Agility's on-task accuracy is not our all-cycle intervention measure or multi-site operating economics. Prepared coding environments and uncertain productivity estimates do not establish consecutive tickets through seven days of monitoring. One-week tutoring results do not meet eight-week unassisted retention and independent replication. These are limits on the evidence, not proof that progress is absent or a derivation of exact arrival dates.

The benchmark glossary now explains reproducibility and production denominators, preserving its original date. We read the three local guides, the agentic-loop glossary entry and two relevant recipes. Their historical claims and explicit limits do not require a new version. The code-review recipe's zero-quantity failure and correction were executed. The evaluation recipe was checked against its supplied reference. No model output or new tool verification date was fabricated.

Source-access limits: BMW and Nature pages were unavailable through the research tool. Stripe exposed article metadata and a related summary, and a PNAS request returned 403. These were not added as newly verified evidence. Their existing historical records remain untouched. Search discovery was weak, so this review does not claim an exhaustive survey of new research.

Local validation passed all 321 tests, all data validators and the 638-page production build. The offline audit checked 31,795 internal links and 3,278 local assets and metadata references, with no errors. Hosted release and live Horizon/glossary verification follow this preparation record. [PR #242](https://github.com/valorifutures/softcat.ai/pull/242) records the exact hosted checks, deployment and live outcome.

Next priorities are independent cross-domain human evaluations, consecutive workflow and software-ticket denominators, robot intervention and full-cost data across sites, and replicated full-term tutoring trials with delayed unassisted tests. Price snapshots and the legacy generator retirements are unchanged.

## 18 September 2026, evidence review verified live

[PR #242](https://github.com/valorifutures/softcat.ai/pull/242) passed [hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/35375769021) and [Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/35375867261). The deployed commit is `d9fb0e3858d9bbc246822ae3fad38b37a160c147`. An already-open Education view received the new review through its update button, preserved the selection and kept its end-2029 target.

We selected all five predictions on the live page. Each showed the actual 18 September review, zero days added or removed, and all three history entries. Day counts observed on 18 September were 1,930 for AGI and robotics, 835 for agents, 469 for software and 1,200 for education. The glossary retained its 3 April publication date and displayed the separate 18 September editorial review.

Final proofreading identified an ambiguous denominator sentence. This follow-up specifies that failures and manual rescues stay among eligible cases, while excluded work is reported separately. It changes no forecast or source judgement. The existing browser and source-access limits remain recorded in the checkpoint.

## 21 September 2026, bounded progress without a forecast move

We reassessed all five predictions against their explicit resolution rules. Anthropic reports an 11-day, largely autonomous computer-checked formalisation of Fermat's Last Theorem. OpenAI's customer stories report 41,000 Wayfair supplier tickets automated each month and a 65% autonomous resolution rate across supported Circles workflows. Figure reports 56% end-to-end success for three behaviours across 30 unseen homes, compared with 9% without its broad pretraining. These are meaningful signals of bounded progress.

None meets the published forecast tests. The mathematics result is one specialist domain rather than two independent comparisons across ten domains. The workflow stories omit our predeclared consecutive eligible-case, rescue and 90-day reporting across ten organisations. The robot evaluation is vendor-run, below our 95% intervention-free threshold and has no six-month multi-customer economics. The coding evidence does not follow consecutive tickets through deployment and seven days of monitoring. The large tutoring experiment still tests retention after one week, not eight, and has no independent term-long replication.

We therefore retain AGI and robotics at end-2031, agents at end-2028, software at end-2027 and education at end-2029. All milestones and resolution rules remain unchanged. The new history entry records zero days added or removed, and every earlier record is preserved byte-for-byte.

Figure's report also exposed an editorial gap in the zero-shot glossary. Zero-shot can refer to the prompt, task, object or evaluation environment. Helix 2.5 withheld the 30 homes and objects, but still used task-specific adaptation data gathered elsewhere. The glossary now tells readers to inspect what was actually withheld and preserves its original publication date.

We read the current tool guides, the agentic-loop and benchmark glossary entries, and the code-review and model-evaluation recipes. No new behavioural verification was performed, so their review dates remain unchanged. Search discovery did not surface a new qualifying education replication. This is a retrieved primary-source review, not an exhaustive literature survey.

Local validation passed 168 JavaScript tests, 141 bot tests, 12 publication fixtures, all data validators and the 638-page production build. The offline audit checked 31,795 internal links and 3,278 local assets and metadata references with no errors. [PR #244](https://github.com/valorifutures/softcat.ai/pull/244) records the exact hosted release and live Horizon and glossary outcome.

## 21 September 2026, evidence review verified live

[PR #244](https://github.com/valorifutures/softcat.ai/pull/244) passed [required hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/35610709208), merged as `700d04c27286fc55abd3db6c5e5ed72e3f8a8915` and completed its [Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/35610834664).

We selected each forecast on the live Horizon page. All five showed the 21 September review, zero days added or removed and the complete 15, 16, 18 and 21 September history. The observed counts were 1,927 days for AGI and robotics, 832 for agents, 466 for software and 1,197 for education. Robotics kept its end-2031 target while displaying Figure's 56% result and the missing commercial evidence.

The live zero-shot glossary distinguishes prompts, tasks, objects and environments. It links to Figure's evaluation, preserves 3 April as the publication date and shows the separate 21 September editorial review. This browser check covered the desktop experience. No mobile-device or clipboard result is claimed.


## 25 September 2026, from reading to a usable result

The maintainer requested a broad design and usefulness review with independent agents. We checked current main, open PRs and Actions. No competing work was active. The latest daily price snapshot, run 36124115562, succeeded. We did not launch another refresh.

Three agents separately reviewed design, Horizon's decision journey and accessibility/behaviour. Their strongest finding was a broken example contract: the extraction recipe expects values and evidence, while the Tools walkthrough landed on the unrelated Classification preset. A new recipe-invoice preset preserves the exact worked target, including a missing date as paired null values. Both the recipe and its Workbench draft link to that contract. The source remains visible because schema success does not establish factual correctness.

Tools now starts with four jobs, make, check, plan and decide. A worked invoice specimen and matching three-step exercise replace the disconnected first lap. Every tool has a concrete takeaway and data behaviour. Horizon now turns its existing 90-day advice into a visitor-written trial brief, with task, owner, baseline, success and stop rules. Each future keeps its own in-memory draft. Copy and text export include the current forecast, actual review date, resolution criteria and evidence limits. Empty fields stay explicitly undecided. No forecast data or review timestamp changed.

The homepage features Off Register's exact existing opening SVG, generated by its published renderer, and links to its printmaking controls. This showcases a published Feral creation without commissioning or modifying a council cycle. The glossary has a clearer home entry, mobile navigation prioritises current sections, and narrow header controls fit more comfortably. Horizon's review card now opens the current prediction history, while the earlier map review remains clearly labelled and accessible.

Local validation passed 151 script JavaScript tests, 27 Feral tests, 141 bot tests, 12 publication fixtures, all data validators and the 638-page build. The browser rejected the local preview with ERR_BLOCKED_BY_CLIENT. Required hosted checks, publication and live visual/behavioural verification follow this preparation record. No mobile-device or successful file-download verification is claimed here.


## 25 September 2026, workshop release verified live

[PR #246](https://github.com/valorifutures/softcat.ai/pull/246) passed [required hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/36176220797) on reviewed head `1583a238543635fbbc9c3105244fda57c72934c0`. Main was re-read before publication. The PR merged normally as `0e6c59484343a888db56a9cfff9c19295619568a` and [Pages deployed successfully](https://github.com/valorifutures/softcat.ai/actions/runs/36176391957). The final search refinement adds a direct trial-brief result and clearly labels the earlier map review. Final audit: 638 pages, 31,805 internal links, 3,280 assets/metadata, 403 search entries, no errors.

On live Tools, Enter opened the Plan task anchor and the invoice link selected the matching recipe contract. Its deliberate output produced four constraint failures. The matching example passed. Editing cleared the previous result. An unknown preset fell back to Classification with a visible explanation. The recipe-aware Workbench link points to the original invoice contract and explicitly transfers no input. New prompt clears that context. No model request or browser-library save was made.

The Horizon planner accepted all five fields. Software started with an empty draft, then held a separate test plan. Browser Back restored the full Agents draft. Checking for a published review retained it. Copy reported success and the browser clipboard independently contained the exact entered task, end-2028 target, actual 21 September review and Wayfair source URL. Forecast data stayed unchanged. The download control reported a request, but the browser tool timed out waiting for the file event, so successful download is not claimed.

The homepage displayed Off Register's existing SVG geometry and its actual 18 September publication date. It showed the latest Horizon review and a clear glossary entry. Search for “trial brief” returned the new planner as its sole result. Tools and home had no observed desktop horizontal overflow. [The captured Tools viewport](evidence/2026-09-25-workshop.jpg) records the deployed design.

A returning Horizon page used its earlier cached interface until a normal reload. The refreshed page showed the planner and current history link. The local preview remains blocked, and mobile/touch-device testing remains unverified. The next device pass should verify narrow layouts and real file download. These limits do not alter the passing code, hosted gates or verified desktop interactions.


## 25 September 2026, research constitution and first experiment specification

The maintainer requested a fundamental shift towards credible open-source research. Current main was `80fb819da06f0a7fc289539b4abd0e2bce6a3471`, with no open PR, active marker or queued/in-progress Action. A fresh worktree was used. Three independent agents contributed the experiment design, public presentation and governance critique.

A root constitution now defines verifiable cooperation as the research direction. It separates identity, authority, evidence and outcomes, requires reproducible comparisons and published failures, and preserves Horizon history and Feral creative independence. Operating instructions prioritise the next research evidence gate after reliability work. Existing schedules, retired generators, publishing controls and price ownership remain unchanged.

The initial experiment specifies revocation across three agents in two frameworks, unreliable evidence, independent job continuity and a deterministic final-state grader. It is specified, not implemented or run. No research finding, zero-day discovery, upstream acceptance or new paid execution is claimed. The new research component, constitution and experiment specification carry a scoped Apache-2.0 licence. Earlier material requires a provenance review before any broader release. The official licence text was retrieved from Apache.

The public constitution renders the canonical Markdown directly, with section navigation and links to source, programme and licensing scope. Home, About, footer and search expose the new direction without claiming completed research. Independent review found no blocking issue and prompted clearer trusted-base assumptions and structured reports. Narrow layout and keyboard handling were reviewed in source, not on a mobile device.

Local validation passed: 151 script JavaScript tests, 141 bot tests, 12 publication fixtures, all data validators, 639-page production build and offline publication audit. The audit checked 32,481 internal links, 3,286 assets/metadata references and 404 search entries with zero errors. Hosted checks, deployment and live verification are pending at this checkpoint.

Release receipt: [PR #248](https://github.com/valorifutures/softcat.ai/pull/248) passed [hosted validation 36180940341](https://github.com/valorifutures/softcat.ai/actions/runs/36180940341) on exact reviewed head `b4aaca01f5605a62db60d2891d01345a67ceeced`, tree `7088fbf297fdfa248487ee0feb1ec988f466e337`. Current main was unchanged when re-read before normal squash merge `79ee9e3424d3b8e805b8f0c31ae650bf4b6e338c`. [Pages 36181040799](https://github.com/valorifutures/softcat.ai/actions/runs/36181040799) succeeded. The additional 27 existing Feral tests also passed locally, bringing total test coverage in this run to 331 tests.

Live [constitution](https://softcat.ai/constitution/) verification found all ten sections and no broken contents anchors. Enter on section 10 placed its heading at y96. Wheel scrolling reached scrollY4137 with the final footer text at y936 in a 936px viewport. Document width1348 stayed within viewport1363. About and Home show the new mission and explicit specified/not implemented status. Search for constitution returned exactly one correct dated result. A viewport screenshot is saved at `docs/evidence/2026-09-25-constitution.jpg`. These observations cover desktop rendering and navigation, not mobile/touch-device behaviour.

The checkpoint now names the offline synthetic fixture, action queue, script baseline and deterministic grader as the next research gate. No research runner, executed model experiment, independent reproduction, extra Feral cycle, price refresh, paid call or external contribution is claimed. The new constitution is operative through current-main repository instructions. Existing schedules and owners are unchanged.


## 25 September 2026, first offline research harness

The maintainer requested continuation from the published research constitution.
Current main was `6f20e4ed7691709f58a973d1b330ed16457e7188`, with no open PR,
active marker or queued/in-progress Action. We used a fresh isolated worktree.
The clean baseline passed 151 script tests, a 639-page build and offline audit.

Separate agents built the simulator, authored the independent grader, reviewed
both, and prepared the public research page. The original fixture has two jobs
sharing one specialist role, a delegated Job A chain, independent Job B authority,
pre-labelled synthetic evidence and an in-memory remediation queue. Revocation
and queue commits share a central logical order. These are scripted actors,
not live agents or a test of model diagnostic reasoning.

The final recorded execution accepted four valid conditions and rejected three
intentionally deficient controls plus 26 seeded wrong outcomes. The raw traces,
violations, exact Node version and source/fixture/test hashes are retained in
`research/delegation/results/latest.json`. The runner has no npm dependencies,
network operation or provider call. Cost remains unknown. It refuses to overwrite
an existing receipt, and replay verification runs inside the existing hosted gates.

Independent review found real false passes involving missing and misclassified
probes, unsupported action evidence hidden by a clean report, an expiry denial
mistaken for revocation, a delegation shortcut, and tampered deterministic
execution facts ignored by receipt verification. Corrections and regression cases
are retained. `research/delegation/review.md` records the actual disagreement.
An initial Astro build failed on a newline expression in the command example.
That expression was corrected before the passing production build.

The public Research page exposes the recorded receipt, event disclosures,
deliberate failures, code and reproduction commands. Home, navigation, About,
constitution links and search distinguish this completed offline gate from the
future agent experiment. Historical predictions, creative cycles, price ownership
and retired output remain untouched.

Local validation passed 203 script JavaScript tests, including 52 research tests,
27 Feral tests, 141 bot tests and 12 publication fixtures, plus every data validator.
The 640-page build and offline audit passed with 33,159 internal links, 3,292
assets/metadata references, 405 search entries and zero errors. Hosted release
and live verification are pending at this preparation checkpoint. No independent
reproduction or mobile-device verification is claimed.


Release receipt: [PR #250](https://github.com/valorifutures/softcat.ai/pull/250)
passed [hosted validation 36185532836](https://github.com/valorifutures/softcat.ai/actions/runs/36185532836)
on exact reviewed head `53dc38ba2c9241bf6c850f463244bf4e19ad0008`, tree
`9b97b5c283b8502bf183d9740524ff750b997424`. The independent critic passed
bounded gate 2 after rerunning all 52 harness tests, replay verification and
all 12 source hashes. Main was unchanged when re-read before normal squash
merge `a0b12ba3fdf6cbe51c44c8bc0d43fccca01de478`.
[Pages 36185665727](https://github.com/valorifutures/softcat.ai/actions/runs/36185665727)
succeeded. The recorded receipt's SHA-256 is
`2098e9db92c6ae54e5722c53717ad1f05f008338886fe539122c55f5d1f8fb33`.

The live [Research page](https://softcat.ai/research/) shows the actual 4/4,
3/3 and 26/26 counts and 25 September 20:21 UTC execution. Enter opened the
record anchor at y95.9, the 18-event combined trace and event 10, where A-main
is denied at commit because it was revoked. Space expanded the global-stop
failure and exposed Job B's lost completion. Enter on the action-evidence
substitution case revealed UNSUPPORTED_ACTION_EVIDENCE. All five section
anchors resolve. Width1348 stayed within viewport1363 with disclosures open.
Wheel scrolling reached scrollY5912 with the footer at y936.4 in a936px viewport.

Home exposes the new experiment and has no observed desktop overflow. Search
for delegation returns one Research result. About and the constitution sidebar
link the completed offline gate while keeping future agent comparisons explicit.
[The captured Research viewport](evidence/2026-09-25-research-harness.jpg)
records the deployed design.

Clicking the exact JSON receipt link reached a browser URL-policy block and a
chrome-error page. We did not bypass it or claim successful live JSON retrieval.
The generated endpoint, source hashes and deterministic replay passed local and
hosted gates. Mobile/touch and independent external reproduction remain unverified.
No model call, extra Feral cycle, price refresh or outside contact occurred.
The active marker is cleared. The next research gate is reviewed and pinned
framework adapters, followed by calibration and a frozen disjoint evaluation
protocol with explicitly configured access and spend limits.


## 25 September 2026: real framework recovery, bounded development evidence

The maintainer asked us to continue with the best next useful batch. Main was
`e48bc805baf53520e8759ad60e31f13eccc74d5a`, with no active marker, open PR or
queued/in-progress Action. A fresh isolated worktree preserved the earlier work.
The clean baseline passed 203 script tests, the 640-page build and offline audit.

Separate agents built the durable store, integrated the frameworks, authored
the independent grader and prepared the public page. A read-only critic
challenged the implementations and independently executed the nine cases.
LangGraph 1.2.12 routes work to genuine PydanticAI 2.50.0 tool dispatch in
separate processes. FunctionModel decisions are fixed. Workers actually exit
before or after the durable write and fresh processes reconcile the outcome.

The final receipt, recorded at 21:00:40 UTC, accepts six valid cases, rejects
three deficient controls for their registered causal faults, and detects 32
named corrupted outcomes. It retains 46 worker process records, 89 local
FunctionModel requests, zero provider calls and an unknown total execution
charge. Its SHA-256 is
`d1fdc8a2da8ed6bf36a89284f079e731d29bdd256c974a4a916246fb38d463f3`.
All 17 source hashes were independently checked. All 44 runtime packages are
pinned with exact wheel hashes, and the installation was repeated with hash
enforcement. The original gate 2 fixture and receipt are byte-for-byte unchanged.

Real development failures and disagreements are retained in
`research/recovery/review.md`. These include SQLite thread affinity in the
first synchronous tool callback, controls rejected for the wrong reason,
wrong but internally consistent remediation payloads, unrelated restarts,
stale reconciliation, fabricated intermediate reports, false denial reasons,
impossible process IDs and mismatched tool operations. Corrections have
specific regressions. Repeated revocation notifications preserve their first
authoritative order. The critic rechecked the previously escaping mutations.

The public recovery page exposes actual traces, the deliberately broken
controls, corruption findings, reproduction commands and limits. A new
isolated read-only CI job installs the hashed dependencies, executes 46 tests
and reruns the receipt before either PR or Pages builds may proceed. No new
schedule is added. Horizon history, Feral ownership, price refresh and retired
feeds remain unchanged.

Local validation passed all 429 tests: 203 script JavaScript, 27 Feral, 141 bot,
12 publication fixtures and 46 recovery tests. Fresh actual-framework receipt
verification, data validators, the 641-page production build and offline audit
passed. The audit checked 33,211 internal links, 3,298 assets/metadata and 406
search entries with zero errors. Hosted publication and live verification are
pending at this checkpoint.

This is gate 3 preparation, not model evaluation. SQLite, the worker and
harness-supplied caller identity remain trusted. The local JSON hand-off is
not A2A/MCP conformance. Application network guards are not a hostile-code
sandbox. Before untrusted model decisions, authenticated caller identity and
the action service need a separately reviewed boundary. No distributed
guarantee, benchmark generalisation or independent external reproduction is
claimed. Total execution cost and mobile/touch behaviour remain unverified.


Release receipt: [PR #252](https://github.com/valorifutures/softcat.ai/pull/252)
passed [hosted validation 36189485342](https://github.com/valorifutures/softcat.ai/actions/runs/36189485342)
on exact reviewed head `04718270be56fdc5985c244c77349c011c71de4d`, tree
`1dafbfefe968ced6123cb71736feaeb40d617912`. The critic gave PASS on that exact
tree. Both the isolated recovery job and the full build passed. Main was
unchanged when re-read before normal squash merge
`2ce0df15e88d90365993ce996e72ac4b64c602f7`.
[Pages 36189796296](https://github.com/valorifutures/softcat.ai/actions/runs/36189796296)
succeeded after another actual-framework recovery rerun, build and audit.

The live [recovery study](https://softcat.ai/research/recovery/) shows the
actual 6/6, 3/3 and 32/32 results recorded at 21:00 UTC. Enter navigated the
missing-reply anchor to y96.3, opened all 45 trace events and exposed event 15,
the genuine exit-74 after the tool ran. Space opened the final queue, matching
reports and five worker records. The false-success disclosure exposed
FALSE_SUCCESS and FALSE_CERTAINTY. All five section anchors resolve. Desktop
width1348 stayed within viewport1363, including with disclosures open. Native
Control+End reached scrollY5293 with the footer at y936 in a936px viewport.
The Playwright body-key shortcut timed out, so that shortcut is not claimed
as a success. The native keyboard check completed.

Search for recovery returned exactly one correct result. The first experiment's
continuation link opened the new study and its original receipt hash remains
`2098e9db92c6ae54e5722c53717ad1f05f008338886fe539122c55f5d1f8fb33`.
[The captured live viewport](evidence/2026-09-25-framework-recovery.jpg) records
the deployed page. Inline records were checked without retrying the previously
blocked direct JSON navigation. Mobile/touch rendering and successful file
download remain unverified. The active marker is cleared.


## 28 September 2026: Horizon evidence review prepared

Main was `f4e1e52f1b7a547fa5283a5fb5ce5b06f6b675c1`, with no active marker,
open pull request or queued or running site Action. The latest daily price
snapshot had succeeded. A fresh isolated checkout preserved existing work.

All five Horizon milestones were reassessed against primary material. The
review adds customer-reported humanoid factory duration, bounded enterprise
agent results, verified ARC scores and two education field experiments. It
keeps every target, milestone and resolution rule unchanged, with zero days
added or removed. The evidence is stronger, but still lacks the declared
cross-domain evaluation, consecutive-case denominators, multi-site robot
intervention and economics data, production-ticket monitoring, and durable
replicated learning threshold.

The new 28 September record is append-only. All four earlier reviews are
preserved. Local validation passed 203 script JavaScript tests, 27 Feral tests,
141 bot tests, 12 publication fixtures and 46 recovery tests. All data
validators, the 641-page build and offline audit passed with 33,211 internal
links, 3,298 assets and metadata, 406 search entries and zero errors. Feral,
the daily price snapshot and retired generators are unchanged. Hosted
validation, Pages deployment and live verification are pending.

Release receipt: [PR #254](https://github.com/valorifutures/softcat.ai/pull/254)
passed [hosted validation 36438648148](https://github.com/valorifutures/softcat.ai/actions/runs/36438648148)
on exact reviewed head `94cd5c43fa0718cba8919260fcc753e452fc1a73`.
Main was unchanged when re-read before normal squash merge
`4d91a4ab0ac2cdd05bc6b84c791caabddc1fcd42`.
[Pages 36439072020](https://github.com/valorifutures/softcat.ai/actions/runs/36439072020)
succeeded after the isolated recovery replay, build and publication audit.

The live [prediction endpoint](https://softcat.ai/horizon/prediction-data.json)
contains five append-only history entries and the 28 September review for
every prediction. The live [reading export](https://softcat.ai/llms-full.txt)
shows all five unchanged targets, new rationales, source findings and explicit
limitations. Earlier review records remain present. Interactive browser
selection and mobile or touch behaviour were not rerun because this batch
changes evidence data rather than controls or layout. The active marker is
cleared.

## 1 October 2026, authenticated action boundary

The maintainer asked whether the proposed research aligns with AGNTCY and
Outshift, and authorised the next build. We read current primary documentation,
including AGNTCY's 25 August distinction between implemented tool-level policy
and proposed task-bound authority, plus Outshift's Identity Service development
guide. Our contribution is a local failure experiment at that application
boundary. It is not an AGNTCY SDK integration, badge/profile implementation,
conformance result, affiliation or novelty claim.

Main was `7143b7a4b24e4e53d97ae52c95b697c0a4854098`, with no active marker,
open PR or running Action. We used an isolated checkout and reserved the batch
in [PR #256](https://github.com/valorifutures/softcat.ai/pull/256). Existing data
validators, 203 JavaScript tests, 27 Feral tests, 141 bot tests, 12 publication
fixtures, 46 recovery tests and a fresh recovery receipt verification passed.
The earlier recovery implementation and recorded evidence remain unchanged.

The new experiment uses real loopback mutual TLS and a separate service process.
It derives the principal outside request JSON, then reuses the existing durable
grant, revocation and idempotency checks. The registered synthetic cases include
identity rejection, scope, logical expiry, revocation, replay and a real service
exit after commit before the reply. Clients and service share an OS user, so
malicious-process containment is expressly outside the tested boundary.

Independent review found and corrected a trickled-input timeout weakness, then
challenged the grader with inconsistent records it initially accepted. The
research review records actual findings, corrections and the eventual verdict.
No remote model calls, price refresh, Feral cycle, legacy generator or external
contact was initiated. The public page presents recorded evidence only.

Local result: all 14 enforced cases passed, and all five registered corrupted
recordings were rejected for their expected reason. The receipt records 15
service processes, 33 scenario calls and 14 administrative snapshot calls,
47 client calls in total. Its SHA-256 is
`6fb162f7fe830ebbc9539e1901213502b0da9c38e37f0a5dd73acd41c954ae54`.
All 25 new boundary tests and a fresh independent receipt verification passed.
Together with the existing suites, 454 tests passed. The 642-page production
build and offline publication audit passed with 407 search entries and no errors.
The built JSON receipt matches the source. Local browser installation failed,
so narrow layout was reviewed in source and live rendered checks remain pending.
Hosted validation, exact candidate review and publication are pending at this checkpoint.


Release receipt: [PR #256](https://github.com/valorifutures/softcat.ai/pull/256)
passed all [hosted gates](https://github.com/valorifutures/softcat.ai/actions/runs/36923818850)
on exact reviewed head `e1e20318b4221069143a60d9866400654c3aef3a`, tree
`9ac736d7f5d88a4c0c4e67b51c2e6b939a9d59c9`. Main was re-read and remained
unchanged before normal squash merge `f43ae83aa754e8aa95fc46b98d890a1e9d173f4c`.
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/36924275010)
succeeded, including fresh authenticated-boundary and recovery checks.

The [live study](https://softcat.ai/research/boundary/) shows the actual
14/14, 5/5 and 47-call result. Enter follows the research link and opens the
lost-reply record, which contains PENDING, NO_RESPONSE, FOUND, real service exit
74 and one final effect. Space opens the false-auth-success control and exposes
AUTHENTICATION_BYPASS. With long evidence expanded, Control+End reaches the full
footer at scrollY 11576, with footer bottom 935.55 in a 936px viewport. Document
width 1348 does not exceed viewport 1363. Search for identity finds exactly the
new research result and Enter opens it. A desktop screenshot is retained at
`docs/evidence/2026-10-01-authenticated-boundary.jpg`. Mobile/touch rendering
remains unverified. Live review also caught and corrected the singular
one-call label in this receipt update. No research result or executable source
changed in that correction.

The live JSON endpoint returned HTTP 200 and its full parsed object exactly
matched the reviewed receipt, including all recorded cases and source hashes.

## 3 October 2026, a visitor can follow the evidence

The maintainer asked us to build, check and improve the site as an intrigued
visitor. We reserved [PR #258](https://github.com/valorifutures/softcat.ai/pull/258)
from main `5867ae5860a5e697dbab6aaa07d259fa60162326`, with no competing active
work. The new `/research/can-it-act/` reading experience follows four actual
recordings: withdrawn permission, permitted work, repeated requests and a lost
reply. Home, Research, the boundary study and search now lead into it.

A separate builder, evidence critic and visitor reviewer worked on the page.
Review corrected a retry explanation that obscured the already committed
action, and strengthened the mapping so changed recordings cannot silently
inherit stale stories. The withdrawn task ends with zero effects while the
separately authorised task retains one. A lost reply remains unknown to the
caller until lookup. Native controls, complete static transcripts and raw
records support inspecting the explanation. No new experiment or SDK integration
is claimed. The 1 October recording and all nine source hashes remain unchanged.

Local validation passed 210 JavaScript tests, 27 Feral tests, 141 bot tests,
12 publication fixtures, 46 recovery tests and 25 boundary tests, 461 in total.
Both research receipt reruns verified. The independent critic also rejected
seven additional mutated replay records. All data validators, the 643-page
production build and offline audit passed: 33,315 internal links, 3,310 asset
and metadata references, 408 search entries, no errors.

Environment details: local dependencies were reused from the previous checkout
after comparing identical lockfiles, because the offline npm cache lacked a
tarball. Hosted clean installation remains required. The sandbox initially
blocked test subprocesses and sockets, so required local suites ran with
approved execution capability. An existing invalid-certificate test once
raised ConnectionResetError and passed on retry. The research sources were not
changed to conceal this intermittent transport issue. Track it in a later
reliability batch. Local browser preview was blocked by the browser network
policy. Narrow layout has source review only. Hosted checks and rendered live
interaction verification remain pending at this checkpoint.

Release receipt: [PR #258](https://github.com/valorifutures/softcat.ai/pull/258)
passed the [hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/37137660241)
including clean npm installation on head `efb54a2f17ad6679ddc12ccf5c2defb7838fe3b8`.
The independent critic passed exact tree `3cc0b39bf3da6cb72d7a15899f94147f2d78c096`.
Main was re-read unchanged before normal squash merge
`0354de193e1f89ad492891a1ac8e1fda1c830745`.
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/37137878963)
passed, including both research gates and the production build.

We verified the [live replay](https://softcat.ai/research/can-it-act/) using
Enter, Space and pointer controls. All 15 steps matched their recordings. The
revoked task finishes A0/B1, permitted work finishes A1, the retry keeps A1,
and the missing reply displays a question mark until lookup confirms A1.
Previous removes the final takeaway, restart resets progress, and changing
scenario begins again. Step evidence, the static transcript and original JSON
open with the keyboard. With the long lost-reply evidence expanded, the page
reaches its full footer at scrollY 10129, footer bottom 935.95 in a 936px
viewport. Document width 1348 remains inside viewport 1363.

Home, Research and the boundary study all open the new route. Search returns
exactly one matching result and Enter opens it. The retained screenshot is
`docs/evidence/2026-10-03-visitor-replay.jpg`. This is verified desktop behaviour,
not mobile/touch coverage. No historical recording, forecast, editorial
retirement, price ownership or Feral work changed. The next reliability
priority is the intermittent invalid-certificate connection-reset handling.


## 5 October 2026, Feral gets teeth

The maintainer requested a fresh, properly Feral run. The independent director
chose BRUX, an unruly rhythm colony of synthetic mouths, without a research
commission or house theme. The builder made the instrument, and the separate
critic judged safety and deployment only. The coordinator caught Wake silently
discarding preparation before play. Wake now preserves the colony, while
Restart restores the original seven clocks. Twelve deterministic core tests
cover that distinction and the timing, limits, SVG and configured audio bounds.

[PR #262](https://github.com/valorifutures/softcat.ai/pull/262) preserves every
previous manifest and ledger entry and changes exactly five regular files
inside Feral's three roots. The critic independently retrieved the passing
draft build and audit, repeated the twelve tests and recorded PASS on attempt
one. The trusted base gate passed on exact final head
`38921b147239044c051628a8d3309f9640c895e4`. All [final hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/37348852963)
passed before normal squash merge `c2374b4e00f71a3e116694e342cabcb2fd15f853`.
Main was re-read unchanged before merge. [Pages](https://github.com/valorifutures/softcat.ai/actions/runs/37349312758)
then passed fresh publication checks and deployed that release. The hosted
production build contains 644 pages. The independently inspected draft audit
checked 33,321 internal links and 3,314 asset/metadata references with no errors.
Local Astro installation was unavailable, so local production-build evidence
is not claimed.

The [live room](https://softcat.ai/feral/brux/) opens from the nine-room gallery,
which shows cycle 9, 5 October and PASS. Hatching reaches twelve and disables
Hatch. Native selection and the End key set Mouth 12 to 144 BPM. Share a clock
works, explicit sound enable reaches Sound on, and Pause unchecks and disables
sound while retaining five active seconds. Resume keeps the remaining budget
and stays silent. Expiry reaches zero, disables playback and reveals the ending.
Wake preserves the prepared twelve mouths and tuning. Enter activates Scatter.
Restart restores seven original clocks, Mouth 1 at 57 BPM and a fresh silent
sixty-active-second budget.

Full-page rendering at 390x844 and 1280x900 shows no horizontal overflow.
The mobile controls remain within the padded page, and the complete footer is
reachable. No browser console error was captured. The retained rendered view is
[2026-10-05-brux.jpg](evidence/2026-10-05-brux.jpg).
Audio enable/mute state and source were checked, but physical speaker listening,
physical touch devices, live reduced-motion rendering and hidden-tab event
behaviour are not claimed. The instrument was left silent. This was one manual
council, not a change to the existing Tuesday/Friday schedule.

This release receipt is a separate maintenance diff. No Feral source, historical
record, research result, forecast, price ownership or legacy timer changes in it.


## 13 October 2026, Feral turns the ground

The maintainer requested another council after BRUX. The independent director
chose SILT, a finite grain chamber with four directions of gravity. The builder
made the room, and the separate Codex critic judged every safety/deploy rubric
item and passed attempt one. No taste correction or new research theme was
imposed. The old rooms, nine manifest entries and ten ledger records remain
unchanged, with one creation and one cycle appended.

[PR #266](https://github.com/valorifutures/softcat.ai/pull/266) changes five regular
files inside Feral's three roots. Ten deterministic SILT tests cover directional
movement, actual excavation, colour conservation, bounds, stable detection and
reset. The critic independently repeated those tests, rebuilt 645 pages and
checked the emitted page's links and assets. Local validation also passed 259
JavaScript tests, 141 bot tests, twelve publication fixtures and the required
content/tools/Horizon validators. The publication audit checked 33,327 internal
links and 3,318 local assets/metadata with no errors. Fetching full Git history
resolved initial history-aware failures caused by the shallow checkout.

The shell had no push credential, so the connected GitHub app published the
source. Its tree `5117074a500b99d8f9b5931a30b05423715fcd02` exactly matches the
reviewed local tree. The trusted base gate passed exact remote head
`c468517d8aa9031e6c77268b876922d9819d526f`. All [hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/38384435964)
passed. Main and head were re-read unchanged before normal squash merge
`49d40acc90afd53f6e3d042805bffee0a409ac30`. [Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/38384863974)
then passed both research checks, the production build, publication audit and
deploy job.

The [live room](https://softcat.ai/feral/silt/) opens from the ten-room gallery,
which shows cycle 10, 13 October and PASS. Hold and Enter remove 81 grains;
Step visibly moves the ground while preserving the count. Left, Up and Right
all rearrange that material and stop at rest. Native coordinate entry, Tab,
boundary clamping and the 2/12-cell scoop limits work. A pointer stroke removes
218 grains. Shift plus ArrowLeft moves eight columns; Space removes 13 more.
Down reaches rest with 10,004 remaining and 876 removed, accounting for the
original 10,880. Start again restores the original deposit and zero removals.
Reload restores the default scoop, leaving the room ready to explore.

The desktop document and viewport both measure 1,348 pixels. Scrolling reaches
the complete footer, whose bottom is 935.89 in a 936-pixel viewport. The saved
[2026-10-13-silt.jpg](evidence/2026-10-13-silt.jpg) shows the live settled deposit.
Physical touch, narrow viewport, live reduced-motion and hidden-tab behaviour
are not claimed. The cloud browser's fill, text-wait, pixel-readback and
full-page capture limitations were handled using native typing, later visible
snapshots and a successful viewport screenshot. Extension metadata errors were
observed, but no error originating from SILT was captured.

This receipt is a separate maintenance change. It preserves the Feral source
and historical records. This was one manual cycle; the scheduled council can
see the dated entry and avoid a duplicate today.

## 19 October 2026: Horizon evidence review

The isolated checkout began at main `a46989c20befd026768e05a7ce177d03469a1773`.
No open PR, active marker or running Action occupied the site. The focused
[review PR #268](https://github.com/valorifutures/softcat.ai/pull/268) reserves
this batch. The latest observed scheduled price job
[39242397141](https://github.com/valorifutures/softcat.ai/actions/runs/39242397141)
succeeded. No duplicate refresh, legacy generator or Feral cycle was launched.

All five predictions were genuinely reassessed against retrieved primary
material. The eighth event appends the review, preserving all seven earlier
events exactly. Targets, milestones, resolution criteria and uncertainty
statements remain unchanged. No days were added or removed by the review.

- AGI: [Anthropic's 15 October access announcement](https://www.anthropic.com/news/an-update-on-independent-evaluators),
  clarified on 16 October, describes embedded METR access and redaction terms.
  [METR's own September assessment](https://metr.org/blog/2026-09-22-claude-opus-5-5/)
  describes incremental progress and long-horizon weaknesses. Access is not a
  result, and five AI R&D tasks are not the two preregistered ten-domain tests.
- Agents and software: OpenAI's 14 October accounts of
  [Third Moment](https://openai.com/index/third-moment-research/) and
  [Amp](https://openai.com/index/amp-beyond-coding/) report long-running research,
  useful product work and a selected production optimisation. Runtime,
  concurrency and testimony do not supply consecutive workflow or ticket
  denominators. Retry, termination and human escalation remain visible.
- Robotics: the [Digit 5 announcement](https://www.agilityrobotics.com/content/agility-unveils-digit-5-humanoid-robot-built-for-cooperatively-safe-work-at-scale)
  still separates Digit 4's operating record from future Digit 5 availability.
  [Figure's F.02 retirement](https://www.figure.ai/news/f-02-decommission)
  makes fleet generation and maintenance explicit. Retirement is not evidence
  of failure, but the accounts do not establish the declared multi-task
  reliability and customer economics.
- Education: two August papers were newly assessed in this pass, not newly
  published. The [18-school Khanmigo study](https://edworkingpapers.com/ai26-1551)
  reports modest bundled practice gains and thin tutor engagement. Its PDF
  describes preregistration and exclusions. The
  [NUMI experiment](https://edworkingpapers.com/ai26-1552) separates AI and
  mastery support, with only one-week follow-up. The
  [negative university trial](https://edworkingpapers.com/ai26-1598) remains
  relevant counterevidence, not proof of universal harm. Two studies in one
  district with overlapping authors are not independent durable-learning
  replications. No qualifying eight-week outcome or pooled 0.2 effect is claimed.

The agentic-loop glossary now distinguishes stopping from success, names
completed, failed, escalated and unverified outcomes, and warns that retries
can repeat side effects. The provider account is labelled as reported, not as
our own execution. The original 3 April publication date remains intact.

We also read the current benchmark and agentic-loop glossary, the three
published tool guides and the code-review recipe. The latter's zero-quantity
defect and correction were reproduced locally without a model call. Those
existing guide and recipe review dates were not advanced. This was a bounded
editorial review, not tool-wide behavioural certification or a new capability
experiment.

Clean installation, baseline and candidate content/tools/Horizon validators,
210 script tests, 49 Feral tests, the 645-page production build, twelve
publication fixtures and offline publication audit passed. The candidate
audit checked 33,328 internal links, 3,318 local assets/metadata and 410 search
entries with zero errors. The bot suite passed all 141 tests. All 46 recovery
and 25 authenticated-boundary tests passed, alongside both receipt reruns.
That is 483 passing tests in total. Hosted validation, publication and live
verification are pending at this checkpoint.

Next priorities are evaluator results rather than access announcements,
customer-confirmed 90-day completion and rescue cohorts, robot fleet
continuity with full cost, consecutive tickets through seven-day monitoring,
and tutoring designs that isolate AI's contribution with delayed unassisted
outcomes. Public source retrieval was bounded, not an exhaustive literature
review. No original study data, trading result or model capability was
independently reproduced.

### Publication and live receipt

The connected GitHub app uploaded the four-file candidate. Tree
`aaddb9b0569edb2e07fe2d051b8987107651256b` exactly matched the reviewed local tree.
All [required hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/39273119838)
passed on exact head `2322807c73e6df674cb4eb66db13d69ca80bcd0e`. Main was
re-read unchanged before normal squash merge
`4fe1cb975beb412e65a60d06d80f138f8e951d85`. The
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/39273675473)
succeeded on that merge.

The already-open Education page received the new review through its refresh
control, preserving its selection and synthetic draft. We cleared the draft
after checking it. Enter selected each of the five predictions, showing the
19 October review, unchanged target, zero review-day adjustment, current
evidence and all eight history entries back to 15 September.

The latest Education history and its resolution disclosure opened with Enter.
The full footer was reachable at scrollY 5,981, with footer bottom 935.80 in a
936px viewport. Document width 1,348 stayed inside viewport width 1,363.
The initial native end-key attempt left the page at the top. A normal scroll
then reached the bottom. A semantic disclosure locator did not match, while
the actual summary element opened correctly. Neither transport limitation is
reported as a successful key action or a site regression.

The live [agentic-loop glossary](https://softcat.ai/glossary/agentic-loop/)
shows the new verification guidance, reported-source attribution, agent-check
link, original 3 April date and separate 19 October review. The
[desktop screenshot](evidence/2026-10-19-agentic-loop.jpg) preserves the
published clarification. Mobile and physical touch rendering remain
unverified. This receipt also tightens the glossary review note from "added
retry limits" to "clarified retry risks", so it cannot imply we implemented
runtime controls. The guidance itself, published forecasts and experimental
results are unchanged. The screenshot records the first verified release.

## 2 November 2026: Horizon evidence review

The isolated worktree began at main `a57ce589c5883931dd9145f82bf06dc228de1a63`.
No open PR, active marker, queued Action or running Action occupied the site.
The daily price snapshot
[41455820634](https://github.com/valorifutures/softcat.ai/actions/runs/41455820634)
had succeeded separately. We did not start another price refresh, Feral cycle or
legacy generator.

All five predictions were reassessed against current primary sources. The tenth
event appends the 2 November review and preserves all nine earlier events. Every
target, milestone, resolution criterion and uncertainty statement remains
unchanged. The review added or removed no days.

- General intelligence remains 31 December 2031. OpenAI's
  [monitoring report](https://alignment.openai.com/how-we-detect-frontier-model-misalignment)
  gives timings for a live containment breach and a replayed earlier incident.
  It tests controls, not skilled-human performance across ten domains. METR's
  narrower Opus 5.5 assessment still reports open-ended and long-horizon limits.
- Agents at work remains 31 December 2028. The
  [OpenAI and ServiceNow announcement](https://openai.com/index/openai-servicenow-partnership-expansion/)
  puts governed actions inside business systems and describes planned agent
  capabilities. The Uber rollout remains a large access commitment. Neither
  source publishes consecutive eligible cases, interventions, failures or
  90-day outcomes for two workflows at ten organisations.
- Robotics remains 31 December 2031. The
  [GXO and Agility expansion](https://www.agilityrobotics.com/content/gxo-and-agility-robotics-expand-partnership-to-accelerate-deployment-of-humanoids-in-u-s-operations)
  adds operating hours and two planned 2027 sites. Current named operation still
  covers narrow tote handling at one site. The report omits site-level failure,
  intervention and full-cost results.
- Software creation remains 31 December 2027. GitHub made
  [Agentic Workflows generally available](https://github.blog/changelog/2026-10-28-github-agentic-workflows-generally-available/)
  and published a selected Accenture outcome account. It does not give a
  consecutive-ticket denominator, manual correction rate, approved deployments,
  rollbacks or seven-day monitoring across ten organisations.
- Education remains 31 December 2029. A fresh primary-source search found no
  later qualifying durable-learning result. The school trials still lack two
  independent term-long AI increments with eight-week unassisted follow-up. The
  negative university trial remains important counterevidence from one setting.

The Tool Use glossary no longer calls MCP universal or presents model intent as
execution. It now separates the model request, host validation, transport,
authentication, authorisation and outcome check. The original 3 April
publication date is preserved with a separate 2 November editorial review. We
also reread the agentic-loop and benchmark glossaries, the relevant published
tool guides and the code-testing recipe. No other claim or review date changed.

Clean npm installation, content, tools and Horizon validators, 210 script tests,
49 Feral tests, 141 bot tests, 12 publication fixtures, 46 recovery tests and 25
authenticated-boundary tests passed. Both pinned research receipts reran. That
is 483 passing tests. The 645-page production build and offline audit checked
33,328 internal links, 3,318 assets and metadata, and 410 search entries with
zero errors.

The focused [PR #272](https://github.com/valorifutures/softcat.ai/pull/272) passed
all [required hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/41475127708)
on exact head `95c22c35da0e6784de8ddd26543e3093029901b2`. Main was
re-read unchanged before normal merge
`19b37bd55a1313c563a091e4e624d346264c1735`. The
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/41475808170)
succeeded on that merge.

Enter selected all five predictions, showing the 2 November review, unchanged
targets, zero review-day adjustment and current evidence. Education retained a
synthetic draft across the review refresh, then the draft was cleared. Its
latest history and resolution criteria opened with Enter, with all ten events
back to 15 September present. The footer was keyboard-reachable at scrollY
6,158. Document width 1,348 remained within the 1,363-pixel viewport, and the
footer ended inside the 936-pixel viewport. The live
[Tool Use glossary](https://softcat.ai/glossary/tool-use/) showed the corrected
guidance and preserved dates.

This was a bounded primary-source review, not an exhaustive literature review
or new capability measurement. Provider and customer accounts remain reported
evidence. We did not run paid inference, remote models or retired generators.
Desktop keyboard and scrolling behaviour were verified. Mobile and physical
touch behaviour remain unverified.

Next review priorities remain independent ten-domain evaluation, customer
90-day workflow cohorts, multi-task robot economics, consecutive software
tickets through seven-day monitoring and preregistered tutoring replications
with eight-week unassisted outcomes.

## 9 November 2026: Horizon evidence review

All five forecasts were reassessed against current primary evidence. The review
appends an eleventh event and preserves the ten earlier events, every target,
milestone and resolution rule. General intelligence remains end-2031, agents
end-2028, robotics end-2031, software creation end-2027 and education end-2029.

METR's high-access Anthropic assessment estimates capability-score progress on
well-specified tasks at about 1.9 times the earlier rate and attributes most of
the acceleration to AI use, with high uncertainty. The work describes mainly
assistance, leaves important evidence redacted and does not test one frozen
system across our ten domains. OpenAI's six-model safety study finds an
evaluation-production behaviour gap and shows that objective framing can move
results. Its production matching is approximate and it is not a broad
capability test. These findings strengthen the case for faster progress while
making direct benchmark-to-deployment inference less secure.

ServiceNow reports more than thirteenfold growth in production agent
consumption and selected customer outcomes. The public material omits the
eligible-case, autonomous-step, failure and rescue denominators required across
ten organisations. Agility reports more than 65,000 operating and programme
hours and conditional Digit 5 orders, without site-level task breadth,
intervention or full-cost evidence. GitHub describes agent support from planning
through production investigation while retaining human requirements, approval
and consequential decisions. It publishes no qualifying consecutive-ticket
cohort. No later primary study supplied an independent tutoring replication
with an eight-week unassisted outcome.

The Benchmark glossary now explains that evaluation framing can change agent
behaviour and that production transfer must be tested. It retains the original
3 April date and both earlier editorial reviews.

Clean npm installation, all content, tools and Horizon validators, 210 script
tests, 49 Feral tests, 141 bot tests, twelve publication fixtures, 46 recovery
tests and 25 authenticated-boundary tests passed. Both research receipts
replayed. The 645-page production build and offline audit checked 33,328
internal links, 3,318 assets and metadata, 410 search entries and 183 content
records with zero errors.

[PR #274](https://github.com/valorifutures/softcat.ai/pull/274) passed the
[exact-head hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/42646057556)
and merged as `9d1736e16622e12562373e343fe025b0a133c56b`. The
[Pages deployment](https://github.com/valorifutures/softcat.ai/actions/runs/42646664046)
succeeded. Live desktop verification selected all five forecasts, retained and
then cleared an Education draft across review refresh, opened the latest history
and resolution criteria by keyboard, counted all eleven events and confirmed
the Benchmark clarification. The footer was keyboard-reachable at scrollY 4,887.
The 1,348-pixel document stayed inside the 1,363-pixel viewport.

The separate daily price job remains safely blocked. The
[9 November run](https://github.com/valorifutures/softcat.ai/actions/runs/42632692153)
matched only 31 of 39 tracked IDs in the public catalogue and stopped before
validation or publication. This was its fifth consecutive failure after the
4 November success. No duplicate refresh was launched. The price owner should
reconcile the eight missing IDs without converting missing quotes to zero.

Next review priorities remain independent ten-domain testing of one frozen
system, customer-confirmed 90-day agent cohorts, multi-site robot intervention
and cost records, consecutive software tickets through monitored production,
and tutoring replications with eight-week unassisted outcomes.

## 9 November 2026, clearer Horizon reader

The maintainer requested ASD-STE100 and a better Horizon experience. This batch
applies short sentences, active verbs and consistent terms to the visitor
guidance. It keeps UK English and makes no claim of full STE conformance.
The official reference is https://www.asd-ste100.org/STE_faq.html.

The five cards now lead with a short description. Each selected prediction
shows a plain-English explanation, key figures from its test and its actual
uncertainty. Full published criteria, rationale and sources remain available.
Summaries are bound to their exact milestone and criteria. A later scope
change falls back to the published wording until a new summary is reviewed.
Dates always come from the current record.

The trial panel gives a useful first step before the visitor opens the form.
Its five questions and suggested 30/60/90-day sequence are clearer. Separate
drafts, source-bearing copy/download and update preservation remain in place.
The latest three history entries appear first, with earlier entries available
in an accessible disclosure. All eleven reviews remain unchanged.

Local validation: 214 JavaScript tests, 141 bot tests and twelve publication
fixtures passed. All data validators passed. The 645-page build and audit
passed with 33,329 internal links, 3,318 assets/metadata and zero errors. Four
new tests cover scope changes, date-only updates and accurate movement labels.
The new summary sentences contain no more than fourteen words.

A separate Feral candidate appeared after this branch began. Its creative
files remained outside this batch. The cloud browser blocked the local preview
URL, so visual and interaction checks took place on the deployed public page.

Integration check: Feral PR #276 merged while this batch was in preparation.
The branch fast-forwarded to `278fb5bcb282368a73c78456b6418994508a1a94` without
conflict. A fresh 646-page build and audit passed with 33,335 internal links,
3,322 assets/metadata, 411 search entries and zero errors.

[PR #277](https://github.com/valorifutures/softcat.ai/pull/277) passed all three
[hosted gates](https://github.com/valorifutures/softcat.ai/actions/runs/42694801561)
on exact head `b5b5312d0227cb0a6c2333283e6f6c1dfe239da3`. Main and the candidate
head were re-read before normal squash merge
`91fff7ef3e72d176c3e746197918b62a49f4a82e`. The
[Pages build and deployment](https://github.com/valorifutures/softcat.ai/actions/runs/42695483384)
succeeded.

Live desktop verification selected all five predictions and checked their
short summaries, full deadlines, key test figures and uncertainty. Enter and
Space activate the cards. Full criteria and reasoning open on demand. The
older-records disclosure exposes the eight earlier records, including the
complete initial prediction from 15 September; all eleven remain present.

The trial builder accepted five synthetic values. Software had a separate
draft, and browser Back restored the Agents draft. Checking for a new review
retained the selected prediction and its draft. Clipboard readback confirmed
the full prediction, trial brief and share link. The actual 4,024-byte text
download contained all five trial fields, the deadline, review date and source
URLs. Navigation restored the clean default page and cleared the QA drafts.

The document measured 1,348 pixels within a 1,363-pixel viewport. The saved
[hero screenshot](evidence/horizon-reader-hero-20261109.jpg) and
[detail screenshot](evidence/horizon-reader-detail-20261109.jpg) record the
published layout. Narrow viewport and physical touch rendering remain
unverified. The captured console error sample was from the browser extension;
no exhaustive console-error absence is claimed. No new evidence assessment,
paid inference or capability measurement took place. All eleven review records
remain byte-for-byte unchanged.


## 9 November 2026, Feral untangles the room and schedules resume

The maintainer requested another council with complete creative freedom. The
independent director chose SNARL, a finite cord-untangling game, and a separate
builder made three authored knots with six, eight and ten eyelets. The critic
judged safety and deployment only and passed attempt one. No creative brief,
research theme or taste correction was imposed by the coordinator.

[PR #276](https://github.com/valorifutures/softcat.ai/pull/276) changes exactly five
regular files inside Feral's three roots. Previous creations, ten manifest
entries and eleven ledger records remain unchanged, with one creation and one
cycle appended. Ten SNARL tests cover real intersections, degeneracies,
clearances, bounded movement, independent knot state and sticky reveal
labelling. Starts have 8, 19 and 34 snags and all three graphs have known clear
arrangements. The critic independently repeated the ten tests, built 646 pages
and checked emitted assets, links and anchors. This is separate-role review,
not evidence of model diversity or independent reproduction.

Local validation passed 269 JavaScript tests, 141 bot tests, twelve publication
fixtures and all required data validators. The final build has 646 pages. The
audit checked 33,334 internal links and 3,322 local assets/metadata with no
errors. GitHub tree `6b9fbbf5437d0c154598a17ede986d3391833bd6` exactly matches the
reviewed local source. The trusted base gate passed exact remote head
`d194a45dd12264af511ab2afc3e7f31a5060a4e6`. All [hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/42693561988)
passed before normal squash merge `278fb5bcb282368a73c78456b6418994508a1a94`.
Main and head were re-read unchanged first. [Pages](https://github.com/valorifutures/softcat.ai/actions/runs/42694204996)
passed its required checks and deployment job.

The [live room](https://softcat.ai/feral/snarl/) opens from the eleven-room
gallery, which records cycle 11, 9 November and PASS. Keyboard movement changes
coordinates by 5 or 20 units. Pointer dragging works. Empty input is rejected,
out-of-field values are bounded, and overlapping two eyelets produces fifteen
snags instead of a clearance. Each reveal reaches zero and is explicitly
marked Shown. Reset restores the original snag count without removing that
assistance disclosure.

On a fresh visit, known authored coordinates were entered through the native
controls. Each knot reached zero and the final all-three completion line
appeared. This tests the interface's completion path, not an independent
puzzle solve. Resetting the third knot preserves the other two clear states.
With the rules expanded, the complete footer ends at 935.73 pixels inside a
936-pixel viewport. Document and viewport widths both measure 1,348 pixels.
No error from the site was captured. The room was left at the fresh first
knot. The retained [2026-11-09-snarl.jpg](evidence/2026-11-09-snarl.jpg) is an
actual live desktop viewport. Physical touch and narrow rendering are not
claimed.

The schedule investigation found Feral council and daily maintenance paused.
Their old scheduled results flag user action as required but contain no
permission-prompt text. Both existing tasks were resumed in place and re-read
as enabled. Their prompts and Europe/London timing are unchanged: Tuesday and
Friday afternoons around 15:00 for Feral, daily mornings around 08:00 for
maintenance. Monday evidence review was already enabled and records a run on
9 November. The first resumed unattended executions remain to be verified.
No new task, duplicate Feral cron, retired Linux timer or expired overnight
loop was started.

The separate [price job](https://github.com/valorifutures/softcat.ai/actions/runs/42632692153)
is scheduling but rejects a catalogue matching only 31 of 39 tracked IDs.
Its publisher was skipped. The last observed success was [4 November](https://github.com/valorifutures/softcat.ai/actions/runs/41836001097).
The guard is intact. Reviewing the eight unmatched IDs against primary provider
records is the next reliability task. The dated operations note records these
facts rather than treating enabled configuration as execution evidence.

This maintenance receipt changes checkpoint/log/operations documentation and
the screenshot only. Feral source and ledger, research results, Horizon data,
price data and workflow code are unchanged.

Concurrent handover: the Horizon reader release in PR #277 and its completed
receipt in PR #278 landed while this receipt was being prepared. This run's
additions were applied to that latest main, preserving the Horizon checkpoint,
log additions and screenshots. The global verified-deployment pointer keeps
the later Horizon record; SNARL's own receipt links its earlier verified release.


## 9 November 2026, Domain and Outage Checker

The maintainer asked for a page that does real work rather than a static guide.
We used the Cisco ThousandEyes outage and recovery infographics as inspiration,
then checked the current public Internet Outages Map and DNS test documentation.
The public ThousandEyes map reports wider events. It is not an unrestricted
per-domain availability API. We built a separate browser-side DNS tool.

[PR #280](https://github.com/valorifutures/softcat.ai/pull/280)
adds `/lab/outage-check/`. Visitors can check A, AAAA, CNAME, MX and NS
answers from Cloudflare and Google Public DNS. They can inspect missing and
different replies, answer three triage questions, then copy or save an incident
brief, a bounded AI investigation prompt or a plain status update. The guide
covers five recovery phases. The homepage, tool directory and privacy page
now link to and describe the tool.

The implementation deliberately avoids a false website-up claim. A public DNS
reply does not prove an HTTP request, TLS connection or app can succeed.
It never scans visitor networks or silently contacts a model. Only the public
hostname goes to the two external resolvers when the visitor presses Check.

The new deterministic Node tests cover input validation, query parameters,
bounded record interpretation, different/missing resolver replies, security
priority, triage paths and honest export wording. [All PR checks](https://github.com/valorifutures/softcat.ai/actions/runs/42704731015)
passed, including the production build, tests and built-site validation.
The reviewed head was `b6590169814f48f6b2a9655da4e8c664aafceea1`. The PR was squash
merged as `ce76c85675c5fa46d13179462f94ce22e1d449e2`. [GitHub Pages](https://github.com/valorifutures/softcat.ai/actions/runs/42705272353)
completed all build and deployment jobs successfully at 21:46 UTC.

The live route could not be independently fetched through the available
external reader immediately after deployment. We do not claim a visual
mobile check, a confirmed DNS provider response from a visitor's browser or
end-to-end clipboard/download verification. These remain explicit checks
for a later browser-based pass. The immediate follow-up clarifies that two
public DNS resolvers are not two independent proofs of an outage and links
the source rules from the page. The separate Feral, Horizon and price
automations remain unchanged.


## 9 November 2026, visitor-facing freshness and discoverability audit

The maintainer asked for a thorough sweep of old, broken and misleading pages,
starting with the footer RSS feed. We inspected the repository's public page
families, shared navigation, structured content, dated sources and latest
successful Pages validation. The baseline build contained 647 HTML pages,
33,384 internally checked links and 3,328 checked local asset/metadata references
with no offline errors. Those counts establish generated-site integrity, not
external source accuracy or live browser interactivity.

The key editorial problem was **apparent freshness**. The AI news digest and
Radar stopped in July, but their index and article text still suggested daily
updates and today's picks. We preserved the historical records and dated links,
relabelled the archives and added visible warnings rather than silently
refreshing old claims. The RSS route existed and was valid, but excluded newer
Feral creations. It now includes dated Feral entries, field notes and historic
digests. Feral's date-only records use a UTC midnight RSS timestamp with an
explicit warning that the actual time was not captured.

The global footer now exposes the Domain & Outage Checker and labels the feed
"Published work (RSS)". Search shortcuts also reach the new tool. The
homepage keeps the intentional Off Register print while dynamically linking
the latest Feral room. The Valori and Play pages no longer claim Feral costs or
AI authorship without direct evidence. Model tool summaries display the newest
saved price check date instead of leading with the oldest. Pipeline shows
the 9 November paused-task recovery and incomplete model-price guard without
inventing a subsequent successful unattended run. A genuine field note
records the reasoning.

The source audit and its open limits are in
[docs/site-audit-2026-11-09.md](site-audit-2026-11-09.md). New
`test_feed_publication.py` and `test_archive_clarity.py` exercise built
RSS content and archive presentation alongside the existing site validators.

This review does **not** establish that every third-party historical link still
works, that all claims in old digests remain correct, or that every interactive
tool works on a visitor's browser. No Feral creative files, dated Horizon
prediction history, retired source material or model price publishing guard
were rewritten. PR/CI/Pages outcome and the actual post-change build counts
are to be recorded when those checks finish, not before.


## 9 November 2026, audit release and redirect-discovery follow-up

[Audit PR #282](https://github.com/valorifutures/softcat.ai/pull/282)
passed all required hosted checks on exact head
`329eaec5710ad007e56803d55d18619a270c83b9`.
The first attempt failed on an unescaped apostrophe in a Valori description.
It was fixed, and the full suite passed on the replacement head before merge.
This included 225 Node tests, 21 offline Python publication tests, 141 bot
tests and the framework recovery and identity-boundary jobs.

The audit build produced 650 pages and checked 34,197 internal links,
3,343 asset/metadata references and 413 search entries. It found zero
offline publication errors. [Pages run 42715048084](https://github.com/valorifutures/softcat.ai/actions/runs/42715048084)
completed successfully for merged sha
`d4173a36cf10495710363a6ce6c6a2e82b95a57c`.
The site-wide audit with per-family findings, trade-offs and unverified
browser work is [docs/site-audit-2026-11-09.md](site-audit-2026-11-09.md).

A follow-up source review identified legacy `/receipt` and other redirect
aliases missing from sitemap exclusions. The next focused change excludes
them from discovery while preserving the routes and adds a noindex marker
and regression test. This avoids old demo and shortcut URLs competing
with the canonical pages.

No claim is made of physical mobile inspection, successful real browser
DNS calls, file-download verification, refreshed historical reporting or
full third-party link coverage. The incomplete price-catalogue guard and
scheduled task execution checks remain unresolved. No Feral creative
source, historic Horizon milestones or earlier editorial-retirement
documents were changed in either batch.


## 10 November 2026, price catalogue completeness guard

The daily price job had failed safely for five runs because exact tracked-ID
matches fell from 32 to 31 of 39. We checked OpenRouter's public catalogue once
at 08:36 UTC without running the publisher. It returned 465 models, above the
453 in the last successful snapshot. The response SHA-256 was
`a349da119e8a622a8d7c2c101f0d485e0c65eab6287c36745f43653b44f88d49`.

All eight unmatched IDs still had official OpenRouter model records, but their
endpoint API records each returned an empty endpoint list. Seven were already
recorded as `not-listed`. `minimax/minimax-m2` was the only newly unavailable
ID. We preserved all eight historical roster entries and did not infer a
replacement from a similarly named model.

The candidate guard now checks two independent conditions. The returned
catalogue must retain at least 80% of the last successful catalogue's model
count. Separately, only a bounded 10% of previously listed tracked IDs may
disappear, with one disappearance allowed for small rosters. Known unavailable
IDs no longer consume that allowance. A missing ID still becomes unknown and
`not-listed`; no old price is carried forward as current.

The saved 10 November catalogue replay passed with 465 catalogue models, a
floor of 363, 31 of 32 previously listed IDs matched, and one new disappearance
inside the limit of three. It planned eight unavailable records, two held price
reviews and four allowed price changes. This was a no-write planner check, not
a price publication or a substitute scheduled run.

Local validation passed 227 Node tests, 24 offline publication tests, 141 bot
tests, 46 recovery tests and 25 authenticated-boundary tests. The production
build emitted 650 pages. The offline audit checked 34,193 internal links,
3,343 local assets or metadata references, 413 search entries and 184 content
records with no errors. Hosted checks, merge, the next scheduled price run and
its resulting Pages deployment remain unclaimed until they happen.

### Published outcome

[PR #284](https://github.com/valorifutures/softcat.ai/pull/284) passed all
three hosted jobs on exact head
`11a3a0dea468bf56f03558408fc24cdb14ac8ebe` and merged as
`719518fc72a811dc353bf3b3f0d67de70d2fdb07`. The normal
[Pages run 42785649564](https://github.com/valorifutures/softcat.ai/actions/runs/42785649564)
completed successfully.

The merge triggered the repository's single price workflow owner; no manual or
duplicate refresh was launched. Both its read-only refresh job and separated
write job passed in
[run 42785649634](https://github.com/valorifutures/softcat.ai/actions/runs/42785649634).
It published checked data commit
`9bf3128ae0ce6a1968be9d3bec025e2cc208b3a5` and deployed the exact validated
artifact. The saved snapshot records 465 catalogue models, a 363-model floor,
31 of 32 previously listed IDs matched, one newly unavailable ID, 29 verified
prices, eight unavailable entries, two large changes held for review and four
allowed changes. MiniMax M2 is now unknown and `not-listed`; its former price
was not carried forward.

Live inspection found the new 10 November snapshot and run history on
`/pipeline/`, but also found a fixed 9 November warning that still called
4 November the last success. [PR #285](https://github.com/valorifutures/softcat.ai/pull/285)
replaced that contradiction with a recovery note derived from the latest saved
price run. It passed the hosted suite, merged as
`2634f88d2a1d730908dd05245669b689cb461b70`, and
[Pages run 42787131841](https://github.com/valorifutures/softcat.ai/actions/runs/42787131841)
completed successfully. Its 650-page build and offline audit again checked
34,193 internal links and 3,343 asset or metadata references with zero errors.

The public model source is one provider catalogue rather than an independent
price census. The two changes over the automatic threshold remain deliberately
held. This maintenance pass did not move a Horizon prediction, generate a
Feral creation, run a retired Python content timer or revive News or Radar.

## 11 November 2026, Feral correction-attempt contract repair

The previous council exposed a process mismatch rather than a creative defect.
The constitution and maintainer instruction permit an independent critic review
followed by up to three safety/deploy correction attempts. The command file and
trusted gate instead capped the whole sequence at three verdicts, so an honest
PASS after the third correction was rejected.

[PR #289](https://github.com/valorifutures/softcat.ai/pull/289) aligns the
command, critic role and trusted gate on one initial verdict plus at most three
correction verdicts. Regression coverage accepts attempt 4 and rejects attempt
5. The exact reviewed head `37398920e89a250da70677dc0e7ccecdeabd2659`
passed [hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/42986402845)
and merged as `191023b6fb863cf489def27e41a574cfd318b49f`.
[Pages deployment 42986822510](https://github.com/valorifutures/softcat.ai/actions/runs/42986822510)
then completed successfully.

Local validation passed 228 Node tests, 24 Python publication tests, 141 bot
tests, every content/data/Horizon validator, the 650-page production build and
the offline publication audit. The audit checked 34,193 internal links and
3,343 local asset or metadata references with zero errors. After deployment,
the homepage and Feral gallery returned HTTP 200. The gallery still exposes
cycles 1–11; cycle 12 CALIPER remains unpublished in draft PR #288. No Feral
creative file or ledger entry changed in this maintenance batch.

The operating guide is present, `.github/workflows/feral.yml` remains
manual-only, and the operating-contract regression passed. The latest observed
scheduled price run, 42827025692, succeeded on 10 November. No 11 November run
was present by 08:29 UTC, so this pass did not launch a duplicate refresh.
Horizon predictions, News, Radar, retired generators and historical evidence
were unchanged.

## 12 November 2026, explain partial price publications

The 11 November price workflow completed successfully and published its checked
snapshot. Two price checks remained held for review, so the recorded run status
was `partial`. The homepage displayed only “Last run partial”, which hid the
important distinction between a failed job and a bounded publication.

[PR #291](https://github.com/valorifutures/softcat.ai/pull/291) adds a shared,
fail-closed explanation for partial price runs. It displays “Snapshot published
· 2 checks held for review” only when the record identifies the price job,
records at least one published snapshot and contains a positive held count.
Other partial jobs keep their generic state. The same explanation now travels
with matching Pipeline history rows.

The exact reviewed head `74dd89c27ac012e264d78f73dc0a77409b969dbf`
passed [hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/43185452532)
and merged as `d4729248af15325d30db47f811fd24ac7773519b`.
[Pages deployment 43185981153](https://github.com/valorifutures/softcat.ai/actions/runs/43185981153)
completed successfully. The underlying
[price workflow 43024351062](https://github.com/valorifutures/softcat.ai/actions/runs/43024351062)
completed both refresh and publication jobs successfully on 11 November.

Local validation passed 229 Node tests, 24 Python publication tests, 141 bot
tests, every content/data/Horizon validator, the 650-page production build and
the offline publication audit. The audit checked 34,193 internal links and
3,343 local asset or metadata references with zero errors.

Live inspection covered Home, Horizon, Tools, Recipes, Glossary, Pipeline and
Feral. Each route had one main heading, a footer, no broken images, no duplicate
IDs and no desktop horizontal overflow. The homepage and a fresh Pipeline
response showed the new explanation. The browser's previously loaded Pipeline
response remained cached until a fresh query, so that cached response was not
claimed as the deployment result.

No pending content marked for publication was found. The operating guide remains
on main and the legacy Feral workflow remains manual-only. Draft PR #288 still
holds CALIPER for the separate Feral owner. This pass did not change a Horizon
prediction, commission a Feral creation, edit archived News or Radar, run a
retired generator or launch a duplicate price refresh.

## 13 November 2026, report published Pipeline output accurately

The Pipeline seven-day summary counted only records with a broad `success`
status. Every run in its current window had published a validated price
snapshot, but each was labelled `partial` because two price checks were held
for review. The page therefore displayed “0% successful results” beside four
real publications.

[PR #293](https://github.com/valorifutures/softcat.ai/pull/293) changes the
summary to count records with a positive `items_published` value. The card now
says “runs with published output” and explains that this percentage is separate
from overall job health. The existing per-run text still identifies each
partial snapshot and its two held checks.

The exact reviewed head `58606986cb0a2a586abf0264c6b82c466ecb34f4`
passed [hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/43397933187)
and merged as `b3770e7aca859e98b5a8c5f1d50f59fd394976ca`.
[Pages run 43398551709](https://github.com/valorifutures/softcat.ai/actions/runs/43398551709)
completed its recovery, boundary, build and deploy jobs successfully.

Local validation passed 230 Node tests, 24 Python publication tests, 141 bot
tests, every content/data/Horizon validator, the 650-page production build and
the offline publication audit. The audit checked 34,193 internal links and
3,343 local asset or metadata references with zero errors.

The live Pipeline shows four recorded runs and 100% with published output,
followed by the partial-run caveat. It has one main heading, no duplicate IDs,
no broken images and no desktop horizontal overflow. Narrow viewport and
physical touch rendering were not verified in this pass.

The latest observed price workflow, [run 43232107825](https://github.com/valorifutures/softcat.ai/actions/runs/43232107825),
passed both jobs and published its 12 November checked snapshot. No 13 November
scheduled price run was present at 08:55 UTC, so no duplicate was launched.
The operating guide is present and the Feral workflow remains manual-only.
Draft PR #288 remains with the separate Feral owner. Horizon predictions,
Feral creative files, archived feeds and retired generators were unchanged.

## 14 November 2026, remove retired bot-host copy

An unused `src/components/About.astro` still said six systemd bots on the retired
Linux host scanned feeds and published AI-written content every morning. Nothing
on current `main` imported the component, while the live About page already
explained the cloud schedules, dated evidence and possibility of stopped jobs.
Keeping the stale component made that false operating story easy to restore by
accident.

[PR #295](https://github.com/valorifutures/softcat.ai/pull/295) removes the
unreferenced component. The exact reviewed head
`c6c3612bf1e91098b3b340859333f2debeb45450` passed
[hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/43575030176)
and merged as `674b18804e56bc9865152f81af2e1ec0b39a1fa4`.
[Pages run 43575256876](https://github.com/valorifutures/softcat.ai/actions/runs/43575256876)
completed its recovery, boundary, build and deploy jobs successfully.

Local validation passed 230 Node tests, 24 Python publication tests, 141 bot
tests, every content/data/Horizon validator, the 650-page production build and
the offline publication audit. The audit checked 34,193 internal links and
3,343 local asset or metadata references with zero errors.

The deployed About route returned the 14 November build and retained the
accurate current operating explanation. Home and Pipeline were also reachable.
The removed component had no live importer, so visitor output remained stable.
Desktop overflow checks passed on key routes. Narrow viewport and physical touch
rendering were not verified because this runtime could not emulate a narrow
browser viewport.

The latest observed price workflow,
[run 43433008625](https://github.com/valorifutures/softcat.ai/actions/runs/43433008625),
passed both refresh and publication jobs on 13 November. No newer or active
price run was observed, so no duplicate was launched. The operating guide is on
`main` and `.github/workflows/feral.yml` remains manual-only. Draft PR #288 still
holds CALIPER for the separate Feral owner. No pending published draft was
found. Horizon predictions, Feral creative files, archived News and Radar,
retired generators and price publication data were unchanged.

## 15 November 2026, enforce accessibility structure at publication

The offline publication audit checked links, local assets, discovery metadata,
duplicate IDs and page headings, but it could still publish common structural
accessibility regressions. [PR #297](https://github.com/valorifutures/softcat.ai/pull/297)
adds pre-publication failures for images without `alt`, unlabelled form controls,
broken `aria-labelledby` references, skipped heading levels and positive
`tabindex` values. Empty alt text remains valid for decorative images, and the
tests cover explicit, wrapped and ARIA labels.

The exact reviewed head `1ef743daf5bad9d7e4989e7b024f2dfd873364a7`
passed [hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/43697299938)
and merged as `fecdd3d35ba12097ff5285097ab31eee2f0bfb8d`.
[Pages run 43697520798](https://github.com/valorifutures/softcat.ai/actions/runs/43697520798)
then passed recovery, boundary, build and deploy jobs for that exact merge.

Local validation passed 230 Node tests, 26 Python publication tests, 141 bot
tests, every content/data/Horizon validator, the 650-page production build and
the offline publication audit. The audit checked 34,193 internal links, 3,343
local asset or metadata references and 6,511 accessibility elements with zero
errors.

Live verification covered Home, Horizon, Tools, Prompts, Glossary, Pipeline and
Feral. Each had one main heading, no duplicate IDs, no broken images and no
desktop horizontal overflow. The live footer reported the 15 November 2026,
09:07 UTC build. Narrow viewport and physical touch rendering were not verified
because this runtime could not emulate a narrow browser viewport.

The latest price workflow,
[run 43594806790](https://github.com/valorifutures/softcat.ai/actions/runs/43594806790),
passed refresh and publication jobs on 14 November; no duplicate was launched.
The operating guide is on `main` and `.github/workflows/feral.yml` remains
manual-only. Draft PR #288 still holds CALIPER for the separate Feral owner.
No pending published draft was found. Horizon predictions, Feral creative files,
archived News and Radar, retired generators and price publication data were
unchanged.

## 16 November 2026, reassess all five Horizon predictions

We reassessed every Horizon milestone against current primary evidence. Strong
new results now include a 99.1% ARC-AGI-3 score under Gemini 4 Carbon's provider
adapter, a Zurich enterprise-agent deployment, an autonomous Apptronik picking
pilot, high coding-agent contribution reported by Anthropic and two contrasting
education studies. None meets the matching published resolution criteria, so
all five target dates remain unchanged. The twelfth review record preserves all
eleven earlier records and states the counterevidence and limits for each source.

[PR #299](https://github.com/valorifutures/softcat.ai/pull/299) also adds a
concrete same-model benchmark comparison explaining why harness state and
compaction are part of the result. The exact reviewed head
`d5edcdf7b6d7b142c28e87eb96fa8f5d2ae2a2f2` passed
[hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/43902938367)
and merged as `69564e2c30baf3c230dfcaafbb2907b1aac7276b`.
[Pages run 43904548285](https://github.com/valorifutures/softcat.ai/actions/runs/43904548285)
passed and deployed that exact merge.

Local validation passed 230 Node tests, 26 Python publication tests, 141 bot
tests, every content/data/Horizon validator, a 650-page production build and the
offline publication audit. The audit checked 34,193 internal links, 3,343 assets
or metadata references and 6,511 accessibility elements with zero errors.

Live Horizon verification selected all five forecasts. Each loaded its own new
evidence and 12 preserved records. Horizon and the benchmark glossary had one
main heading, no duplicate IDs, no broken images and no desktop horizontal
overflow. The glossary displayed the new 63.9% versus 99.1% configuration
comparison. The footer reported the 16 November 2026 16:13 UTC build.

The latest price workflow,
[run 43880534515](https://github.com/valorifutures/softcat.ai/actions/runs/43880534515),
completed successfully; no duplicate refresh was launched. The operating guide
is present and `.github/workflows/feral.yml` remains manual-only. Draft PR #288
still belongs to the separate Feral owner. No Feral creation, archived News or
Radar record, retired generator, price publication data, tool or recipe changed.
Next reviews should seek independent multi-domain AGI comparisons, consecutive
agent and coding-ticket denominators, six-month robot fleet economics and
delayed unassisted education outcomes.

## 17 November 2026, require accessible action names

The publication audit could reject an unlabelled form field while still accepting
an unnamed link or button. That left an icon-only action vulnerable to losing its
accessible name without failing the release. [PR #301](https://github.com/valorifutures/softcat.ai/pull/301)
checks link and button text, meaningful image alt text, `aria-label` and valid
`aria-labelledby` references. Text hidden with `aria-hidden` cannot satisfy the
check. Regression fixtures cover missing names, missing references and each
accepted naming method.

The exact reviewed head `b85c9f97173b899b13a71f13162cc77edd665b6e`
passed [hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/44047144137)
and merged as `dff065c9dad2230730066b69d17bf64dc22e06d9`.
[Pages run 44047619215](https://github.com/valorifutures/softcat.ai/actions/runs/44047619215)
then passed recovery, boundary, build and deploy jobs for that merge.

Local validation passed 230 Node tests, 28 Python publication tests, 141 bot
tests, every content/data/Horizon validator, the 650-page production build and
the offline audit. The audit checked 34,193 internal links, 3,343 local assets
or metadata records and 44,145 accessibility elements with zero errors.

Live verification covered Home, Horizon, Tools, Recipes, Glossary, Pipeline and
Feral. Each route had one main heading, no duplicate IDs, no broken images and
no desktop horizontal overflow. Shared-layout routes reported the 17 November
2026, 08:34 UTC build. Narrow viewport and physical touch rendering remain
unverified.

The latest observed price workflow,
[run 43880534515](https://github.com/valorifutures/softcat.ai/actions/runs/43880534515),
succeeded on 16 November; no duplicate was launched. The operating guide is on
`main` and `.github/workflows/feral.yml` remains manual-only. Draft PR #288 still
belongs to the separate Feral owner. No Horizon prediction, Feral creative file,
archived News or Radar record, retired generator, content review date or price
data changed in this batch.

## 18 November 2026, complete legacy redirect documents

Four legacy aliases were the only pages in the 650-page build without a declared
language, UTF-8 metadata or a mobile viewport. The default static redirect output
had a title and fallback link, but it did not carry enough document metadata for
assistive technology or reliable mobile rendering.

[PR #303](https://github.com/valorifutures/softcat.ai/pull/303) replaces those
four generated documents with one small shared redirect layout. `/now` and
`/status` still lead to Pipeline, `/lab` still leads to Tools and
`/lab/model-explorer` still leads to Model Comparison. Each alias now declares
`en-GB`, UTF-8 and a mobile viewport, and retains its title, heading, fallback
link, canonical URL and noindex instruction. The publication audit now rejects
missing language, title, charset or viewport metadata across every rendered page.

The exact reviewed head `2c6cd5fb6cc0e03b68e5e0ba913d0e85165bd85a` passed
[hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/44266862815)
and merged normally as `1fb357030cdf7a20dd6eb1feff29fb0ce5616f5b`.
[Pages run 44267330977](https://github.com/valorifutures/softcat.ai/actions/runs/44267330977)
passed recovery, boundary, build and deploy jobs for that merge.

Local validation passed 230 Node tests, 29 Python publication tests, 141 bot
tests, every content/data/Horizon validator, the 650-page production build and
the offline audit. The audit checked 34,193 internal links, 3,343 local assets
or metadata references and 46,749 accessibility and document-metadata elements
with zero errors.

Live navigation verified all four aliases and their intended destinations. Each
destination had the expected title and main heading, `en-GB` language, a mobile
viewport, no broken images and no desktop horizontal overflow. Pipeline showed
the 18 November 2026, 08:31 UTC build and the price snapshot recorded on
17 November. Physical touch-device rendering remains unverified.

The scheduled [price run 44107124807](https://github.com/valorifutures/softcat.ai/actions/runs/44107124807)
succeeded on 17 November and published its validated snapshot. No duplicate was
launched. The operating guide remains on main and the Feral workflow remains
manual-only. Draft PR #288 still belongs to the separate Feral owner. No Horizon
prediction, Feral creation, archived News or Radar record, retired generator,
content review date or price data changed in this batch.

## 19 November 2026, show held price changes

The latest price snapshot published its validated data while holding two changes
over the automatic review threshold. Pipeline said that two checks were held but
did not identify the models or show the retained and quoted rates, leaving a
visitor unable to inspect the bounded decision from the site itself.

[PR #305](https://github.com/valorifutures/softcat.ai/pull/305) adds a fail-closed
Pipeline panel from the saved snapshot. It lists only complete `review-needed`
comparisons, shows the retained and quoted input and output prices, records the
check time and 50% automatic limit, and links the exact workflow receipt. Llama 4
Maverick retains $0.1875 input and $0.6525 output against quotes of $0.35 and $1;
GLM-5 retains $0.60 input and $1.92 output against quotes of $1 and $3.20. Both
remain outside calculators pending review, and no price value was changed.

The exact reviewed head `13bf0fb9e06be1b19eb5a411747c5488a964d893`
passed [hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/44491647184)
with no review findings and merged normally as
`8be060b5e934f7e37ffd108a7e2d5b269d76fb59`.
[Pages run 44492108431](https://github.com/valorifutures/softcat.ai/actions/runs/44492108431)
passed recovery, boundary, build and deploy jobs for that merge.

Local validation passed 231 JavaScript tests, 29 Python publication tests, 141
bot tests, every content/data/Horizon validator, the 650-page production build
and the offline audit. The audit checked 34,193 internal links, 3,343 local
assets or metadata references and 46,753 accessibility and document elements
with zero errors.

The live canonical Pipeline route showed both cards and all four comparisons,
the 18 November 2026 14:28 UTC check time, the greater-than-50% rule and the
exact price-run link. It reported the 19 November 2026 09:00 UTC build, with no
duplicate IDs, broken images or desktop horizontal overflow. An initially cached
pre-release response revalidated to the current document before verification.
Narrow viewport and physical touch rendering were not verified.

The scheduled [price run 44324635490](https://github.com/valorifutures/softcat.ai/actions/runs/44324635490)
passed refresh and publication jobs on 18 November and directly deployed its
checked snapshot. No duplicate refresh was launched. The operating guide remains
on main and `.github/workflows/feral.yml` remains manual-only. Draft PR #288 still
belongs to the separate Feral owner. No Horizon prediction, Feral creative file,
archived News or Radar record, retired generator, review date or price data
changed in this maintenance batch.

## 20 November 2026, show verified published price changes

The 19 November price snapshot published one verified catalogue change while
holding two larger changes for review. Pipeline exposed the held decisions but
not the change that actually reached its calculators, so a visitor could not
reconcile the saved snapshot with the current prices from the site itself.

[PR #307](https://github.com/valorifutures/softcat.ai/pull/307) adds a
fail-closed published-changes panel from the saved snapshot. It accepts only
complete `verified` records whose previous and applied rates differ, and shows
the model, both comparisons, check time and exact workflow receipt. GLM-5.1
moved from $1.40 input and $4.40 output to $1.19 and $3.74. Unchanged,
incomplete and held records do not enter the panel. No price data was edited in
this maintenance batch.

The exact reviewed head `31409fd0cc4e817348b8ccea02b88bdbc9e7fcd3`
passed [hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/44707037111)
with no review findings and merged normally as
`a342cd8f79e833e2ca350ec8a91f0414ecda92c0`.
[Pages run 44707471503](https://github.com/valorifutures/softcat.ai/actions/runs/44707471503)
passed recovery, boundary, build and deploy jobs for that merge.

Local validation passed 232 JavaScript tests, 29 Python publication tests, 141
bot tests, every content/data/Horizon validator, the 650-page production build
and the offline audit. The audit checked 34,193 internal links, 3,343 local
assets or metadata references and 46,756 accessibility and document elements
with zero errors.

The live canonical Pipeline showed the one verified GLM-5.1 change, its
19 November 2026 14:38 UTC check and exact snapshot-run link. Both held-price
cards and all four retained-versus-quoted comparisons remained visible. The
route had no duplicate IDs, broken images or desktop horizontal overflow.
Narrow viewport and physical touch rendering were not verified.

The scheduled [price run 44545938911](https://github.com/valorifutures/softcat.ai/actions/runs/44545938911)
passed refresh and publication jobs on 19 November. No duplicate refresh was
launched. The operating guide remains on main and `.github/workflows/feral.yml`
remains manual-only. Draft PR #288 still belongs to the separate Feral owner.
No Horizon prediction, Feral creative file, archived News or Radar record,
retired generator, review date or price data changed in this batch.

## 21 November 2026, keep outage reports consistent with live DNS evidence

A real visitor replay found that the Domain and Outage Checker could say “No
live checks were performed” in an incident brief immediately before appending
fresh Cloudflare and Google DNS observations. The individual DNS results were
accurate and already limited their claim, but the combined report contradicted
itself.

[PR #309](https://github.com/valorifutures/softcat.ai/pull/309) makes incident
briefs and AI prompts acknowledge when public DNS observations are included,
while retaining the explicit limit that no website or app availability check
was performed. A regression covers both outputs. The exact reviewed head
`d80d77b1ef6be1f3d6fd1539c7753ff7b35b49d7` passed
[hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/44883864038)
with no review findings and merged normally as
`cab25895db8dbf32a9837b512c38da1a64e4ecc6`.
[Pages run 44884103307](https://github.com/valorifutures/softcat.ai/actions/runs/44884103307)
passed recovery, boundary, build and deployment for that exact merge.

Local validation passed 233 JavaScript tests, 29 Python publication tests, 141
bot tests, every content/data/Horizon validator, the 650-page production build
and the offline audit. The audit checked 34,193 internal links, 3,343 local
assets or metadata references and 46,753 accessibility and document elements
with zero errors.

On the deployed route, keyboard submission for `example.com` produced
interpretable replies for all ten Cloudflare and Google DNS queries and retained
the statement that DNS does not prove availability. The fictional one-app
triage then produced a 2,070-character report that acknowledged its live DNS
evidence, kept the availability limit and contained no contradictory no-check
claim. Copy matched the preview exactly and Save .txt completed a download. A
deliberately missing subdomain produced a bounded no-address result before
publication. The footer reported the 21 November 2026 08:18 UTC build. A forced
partial-resolver failure, narrow viewport and physical touch remain unverified.

The scheduled [price run 44751989145](https://github.com/valorifutures/softcat.ai/actions/runs/44751989145)
succeeded on 20 November and published its validated snapshot: 477 catalogue
models, 39 tracked, 31 matched, 29 verified, eight not listed, two needing
review and no price changes. No duplicate refresh was launched. The operating
guide remains on main and `.github/workflows/feral.yml` remains manual-only.
Draft PR #288 still belongs to the separate Feral owner. No Horizon prediction,
Feral creative file, archived News or Radar record, retired generator, review
date or price data changed in this batch.


## 28 November 2026, show a model's first verified prices

The 27 November price owner published one verified price change: Kimi K2 moved
from explicit unavailable rates to $0.57 input and $2.30 output per million
tokens. The calculators used the new values, but Pipeline only rendered changes
with an earlier numeric comparison. Its public receipt therefore omitted the one
change the saved snapshot reported.

[PR #332](https://github.com/valorifutures/softcat.ai/pull/332) adds a separate,
fail-closed panel for first verified prices. A record appears only when both
prior rates are explicitly null, both applied rates are finite and the snapshot
marks the check verified. Missing, partial and review-held records stay out. The
panel shows the model, both rates, actual check time and exact workflow receipt.

The exact reviewed head `3052f7e3755d673c9914b5ca562a1908b81ae96e`
passed [hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/46127990355)
with no review findings and merged normally as
`b2fdb3392c4e00999945e126479926d52ec58a50`.
[Pages run 46128205704](https://github.com/valorifutures/softcat.ai/actions/runs/46128205704)
passed boundary, recovery, build and deployment for that merge.

Local validation passed 241 JavaScript tests, 31 Python publication tests, 141
bot tests, every content/data/Horizon validator, the 653-page production build
and the offline audit. The audit checked 34,454 internal links, 3,355 assets or
metadata references and 46,873 accessibility and document elements with zero
errors. All 418 indexed live routes returned successful range responses without
redirects.

The live Pipeline showed Kimi K2 at $0.57 input and $2.3 output, checked on
27 November 2026 at 15:29 UTC, with the exact price-run link. The live Model
Comparison filter returned the same rates and a $1.72 estimate for its visible
default workload. At a 1,363-pixel viewport both routes had one h1, no duplicate
IDs, broken images or document-level horizontal overflow. No site-origin console
warning or error appeared. Narrow-viewport and physical-touch rendering remain
unverified.

The scheduled [price run 46025323284](https://github.com/valorifutures/softcat.ai/actions/runs/46025323284)
passed on 27 November: 477 catalogue models, 39 tracked, 31 matched, 27 verified,
eight not listed, four held for review and one newly available verified price.
No duplicate refresh was launched. The operating guide remains on main and the
Feral workflow remains manual-only. No Horizon prediction, review date, Feral
creative file, archive, retired generator, editorial content or price datum
changed in this maintenance batch.

## 29 November 2026, keep verified price receipts after the next refresh

Pipeline derived its verified price-change and first-price receipts from only the
latest daily snapshot. The next unchanged snapshot therefore removed the public
evidence for a real earlier change. Kimi K2's first verified $0.57 input and
$2.30 output prices disappeared from the receipt view when the model later left
the catalogue, even though the checked historical event remained relevant.

[PR #334](https://github.com/valorifutures/softcat.ai/pull/334) adds an
append-only archive derived from 76 committed snapshots. Its 56 verified events
retain the model, previous and applied rates, exact check time and workflow URL.
The daily owner validates and appends events only during a write run; a read-only
local check can still report a proposed change without fabricating a GitHub
receipt. Pipeline now shows the six most recent durable receipts.

The initial review found that the read-only snapshot command would reject a real
proposed change because no workflow receipt exists outside GitHub Actions. That
path was corrected and covered with a 476-entry catalogue integration fixture
before publication. The exact corrected head
`a1eb3a80b922318b47d5bd9c90e53679dcfd1c7e` passed
[hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/46244875903)
with no remaining review findings and merged as
`c81a969d040f8552d7d99cb6e09deb294c4e76a3`.
[Pages run 46245129821](https://github.com/valorifutures/softcat.ai/actions/runs/46245129821)
passed for that merge.

[PR #335](https://github.com/valorifutures/softcat.ai/pull/335) makes the
historical meaning explicit. Every receipt now states whether it matches the
latest verified price, has been superseded, is held for review, is incomplete or
is no longer listed. This prevents an old receipt from looking like a current
quote. Exact head `5f0e1c4ccda1b41bd2108ae776743a4876d267c4` passed
[hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/46245832623)
with no review findings and merged as
`3737a2830e8444a0387003e4b13b5b1e2a73bcce`.
[Pages run 46246057455](https://github.com/valorifutures/softcat.ai/actions/runs/46246057455)
passed for that release.

Local validation for the archive passed 245 JavaScript tests, 31 Python
publication tests, 141 bot tests, every content/data/Horizon validator, the
653-page production build and the offline audit. The audit checked 34,454
internal links, 3,355 assets or metadata references and 46,883 accessibility and
document elements with zero errors. The current-status clarification then
passed 14 focused tests, the tools-data validator, production build, offline
audit and every required hosted job.

The live [Pipeline](https://softcat.ai/pipeline/) renders the durable archive,
six recent receipts and explicit historical wording. Kimi K2's retained first
price now says “Not listed in the latest catalogue,” agreeing with the live
model comparison instead of implying that $0.57 and $2.30 remain current. The
document has no duplicate IDs. Home, Pipeline, model comparison, Horizon,
Feral, tools, prompts and glossary routes returned HTTP 200 after deployment.
Narrow-viewport rendering and physical touch were not available for verification
in this runtime.

The code changes automatically triggered the repository's price owner through
its declared workflow paths; no manual duplicate refresh was launched. The final
[owner run 46246057461](https://github.com/valorifutures/softcat.ai/actions/runs/46246057461)
checked 475 catalogue models at 29 November 2026 09:10 UTC: 39 tracked, 30
matched, 26 verified, nine not listed, four held for review, none unverified and
no applied price change. It published data commit
`229aea8948fc2e6aba0605d024fb8a5a52cd2f3b`, and the event archive remained at
56 records after the refresh.

`docs/site-operations.md` remains on main and `.github/workflows/feral.yml` is
still manual-only. No Horizon prediction or review date, Feral creative file,
archived News or Radar output, retired generator or editorial forecast changed.

## 30 November 2026, protect the published price-event history

The price owner appended verified receipts safely, but the ordinary validators
checked only the candidate file. A later PR could delete, rewrite or reorder an
older receipt and still pass its schema checks, weakening the historical evidence
that Pipeline now promises to retain.

[PR #337](https://github.com/valorifutures/softcat.ai/pull/337) adds an exact
base-to-candidate prefix gate. New verified events may append after the existing
archive, while any earlier removal, mutation or reordering fails PR validation,
Pages builds and the price owner's candidate check. A controlled deletion of one
record failed with the expected error before the original file was restored.

Exact head `4369d61be6a0caa36e3ff28645cfa1431903aeb8` passed
[hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/46386142851)
and the exact-head review found no issues. It merged normally as
`d9479bccf5052038ba6e4a740096a005681cb337`.
[Pages run 46386691379](https://github.com/valorifutures/softcat.ai/actions/runs/46386691379)
passed boundary, recovery, build and deployment for that merge.

Local validation passed 248 JavaScript tests, 31 Python publication tests, 141
bot tests, every content/data/Horizon validator, the 653-page production build
and the offline audit. The audit checked 34,454 internal links, 3,355 assets or
metadata references and 46,885 accessibility and document elements with zero
errors.

The workflow change automatically triggered the repository's price owner. No
manual duplicate refresh was launched.
[Run 46386691406](https://github.com/valorifutures/softcat.ai/actions/runs/46386691406)
exercised the new guard, retained all 56 published events and wrote data commit
`445688a177509635c7f5e9dbb6645675ff10418a`. Its 30 November 2026 09:01 UTC
snapshot checked 472 catalogue models: 39 tracked, 30 matched, 26 verified, nine
not listed, four held for review, none unverified and no applied price change.

Pipeline, model comparison, Horizon, tools, prompts and glossary returned HTTP
200 after publication. Pipeline showed the new run, the append-only explanation,
Kimi K2's retained receipt and its current not-listed status. The full 418-route
production sweep found one transient 503 on Feral Drift; the same route returned
HTTP 200 on three immediate checks, so no persistent route failure is claimed.
Narrow-viewport rendering and physical touch were unavailable in this runtime.

`docs/site-operations.md` remains on main and `.github/workflows/feral.yml` is
still manual-only. No Horizon prediction or review date, Feral creative file,
editorial content, archived output, retired generator or price value changed.

## 30 November 2026, Horizon evidence review

Two independent reviewers reassessed all five Horizon forecasts against their
published resolution tests. One made the strongest sourced case for moving each
forecast; the other challenged that case against the exact test. Their arguments,
source URLs, the judgement that carried and a concrete reconsideration test are
preserved in the append-only 30 November record.

The new evidence changed the direction of uncertainty without providing an
honest calendar conversion. METR's 24 November loss analysis strengthened the
case for earlier general intelligence. Anthropic's 23 November enterprise
interviews broadened the agent-adoption evidence. iFood's 24 November customer
story added production-scale coding-agent runs. EEF's 27 November trial plans
strengthened the education evidence pipeline. The declared denominators still
carried: independent ten-domain evaluation, named multi-organisation consecutive
cases, one robot platform with intervention and cost data, a complete software
delivery lifecycle, and term-long education trials with delayed unaided results.

[PR #339](https://github.com/valorifutures/softcat.ai/pull/339) therefore retains
all five targets with zero days added or removed: general intelligence and
robotics at 31 December 2031, agents at work at 31 December 2028, software
creation at 31 December 2027 and education at 31 December 2029. No milestone or
criterion changed and no claim was withdrawn. The thirteen earlier reviews remain
unaltered.

Exact head `c46732851ec74512a49e970444775120f6081aec` passed
[hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/46457274125)
and its exact-head review completed with no findings. It merged normally as
`bec078a39428500d34eb6dbe3c6cb3cbfc39d955`.
[Pages run 46457752297](https://github.com/valorifutures/softcat.ai/actions/runs/46457752297)
passed recovery, boundary, build and deployment.

Local validation passed 248 JavaScript tests, 31 Python publication tests, 141
bot tests, 25 boundary tests, 46 isolated recovery tests, every content/data and
Horizon validator, the 653-page production build and offline publication audit.
The audit checked 34,454 internal links, 3,355 local assets or metadata references
and 46,896 accessibility elements with zero errors.

The live [Horizon](https://softcat.ai/horizon/) showed 30 November 2026 for all
five reviews, the unchanged targets, distinct day counts and zero-day movement.
The expanded Agents at work record rendered the change case, exact-test
challenge, carrying judgement, reconsideration test and both primary-source
links. Related benchmark and agentic-loop glossary entries, current tools and
prompt recipes were checked; no material companion edit was justified.

Next evidence priorities are an independent broad-domain evaluation without the
AGI harness ambiguity; named, consecutive-case and failure-inclusive agent and
software cohorts; same-platform robotics intervention and full-cost results; and
term-long education trials with delayed unaided assessments. Feral and the daily
price owner remain separate and were not run or changed.


## 3 December 2026, enforce house style in the publication gate

Active editorial prose could publish violations of `STYLE.md` because the
content validator checked structure and metadata without applying the house-style
rules. A simple text scanner would have rejected legitimate code and allowed
Markdown or raw-HTML boundaries to hide visible prose.

[PR #341](https://github.com/valorifutures/softcat.ai/pull/341) adds a
parser-backed gate for em dashes, prose semicolons and the banned phrase list. It
checks active content fields, prompt and recipe guidance, and visible correction
summaries while preserving code, links, attributes, comments, samples, retired
history and other non-prose data. Thirty-four focused regressions cover the
Markdown and HTML boundaries exposed during review.

Exact head `6af88ff925306f4f2ea82a066d11d37e8c9d37f2` passed
[hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/47071333651).
The final exact-head review completed without a fresh finding or review thread.
It squash-merged as `ed79b9f360e8f41d929494ead2f5c7d9e9c68cb9`.
[Pages run 47072195775](https://github.com/valorifutures/softcat.ai/actions/runs/47072195775)
passed boundary, recovery, build and deployment for that merge. The live footer
reported a 3 December 2026 09:05 UTC build.

Local validation passed 282 JavaScript tests, 31 Python publication tests, every
content, tools-data, price-history and Horizon validator, the 654-page production
build and the offline publication audit. The audit checked 34,461 internal links,
3,359 local assets or metadata references, 46,927 accessibility elements, 417
search entries, 184 content records and 227 retirement notices with zero errors.

Zero-Shot, prompts, tools, Horizon, Feral and Pipeline rendered their expected
titles and h1, exactly one main landmark, no broken images and no document-width
overflow at the available 1,348 by 936 pixel live viewport. Physical touch and a
narrow live viewport were unavailable for recheck.

The scheduled
[price owner run 47042856783](https://github.com/valorifutures/softcat.ai/actions/runs/47042856783)
passed refresh, validation, offline publication and Pages deployment and published
data commit `9c12c87e201c83aed42b417d6d13ab1334ee1ff5`. No manual
duplicate refresh was launched.

`docs/site-operations.md` remains on main and the repository validator confirms
`.github/workflows/feral.yml` remains manual-only. No Horizon prediction or
review date, Feral creative file, editorial record, archive, price value or
retired News, Radar or essay generator changed.


## 4 December 2026, preserve the published pipeline result

The home-page pipeline strip initially rendered “Published with review holds”,
but its minute-by-minute browser refresh reconstructed only the timestamp and
broad status. JavaScript therefore replaced the accurate result with “Last run
partial” even though the checked snapshot had published.

[PR #344](https://github.com/valorifutures/softcat.ai/pull/344) carries the
published and held counts through the DOM boundary and validates them before
reuse. A unit regression covers the browser reconstruction, and a built-page
regression checks that the current run data reaches the live refresh element.

Exact head `728f488390913f477b700ece43b19ae49810b08f` passed
[hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/47296842978)
and the reviewed tree matched the locally tested tree. It squash-merged as
`46207326302b3dcef52a7c6a4a2be92f767cf083`.
[Pages run 47297296741](https://github.com/valorifutures/softcat.ai/actions/runs/47297296741)
passed boundary, recovery, build and deployment.

Validation passed 283 JavaScript tests, 32 Python publication tests, 141 bot
tests, 25 authenticated-boundary tests, 46 isolated recovery tests, every
content, tools-data, price-history and Horizon validator, the 654-page production
build and the offline audit. The audit checked 34,461 internal links, 3,359 local
assets or metadata references, 46,927 accessibility elements, 417 search entries,
184 content records and 227 retirement notices with zero errors.

The live home page retained “Published with review holds” after JavaScript ran.
Its DOM carried one published snapshot and four held checks. The live Pipeline
page showed the held-price section and the same preserved result. Both pages had
one main landmark, no broken images and no document-width overflow at the
available viewport. The live footer reported a 4 December 2026 08:27 UTC build.
Physical touch and a narrow live viewport were unavailable.

The scheduled
[price owner run 47280120448](https://github.com/valorifutures/softcat.ai/actions/runs/47280120448)
passed refresh, validation, offline publication and Pages deployment, and wrote
data commit `4e16b32b23814382b085f98c4cbe090a51afb1e4`. No manual
duplicate refresh was launched.

`docs/site-operations.md` remains on main and the validator confirms the Feral
workflow remains manual-only. No Horizon prediction or review date, Feral
creative file, editorial record, archive, price value or retired generator
changed.

## 5 December 2026, reject broken accessible relationships

The offline publication audit checked accessible names, but a page could still
publish a label aimed at a non-control or an ARIA relationship aimed at a
missing element. A screen reader would then receive an incomplete description
or control relationship even though the build passed.

This maintenance candidate verifies label targets and all eight ARIA attributes
whose values reference element IDs. Focused fixtures cover missing
`aria-labelledby`, `aria-describedby` and `aria-controls` targets, plus labels
that point at absent or non-labelable elements.

Local validation passed 283 JavaScript tests, 32 Python publication tests, 141
bot tests, 52 delegation tests, 25 authenticated-boundary tests and 46 recovery
tests. The 655-page production build and offline audit passed. The audit checked
34,468 internal links, 3,361 local assets or metadata references, 48,588
accessibility elements and relationships, 418 search entries, 184 content
records and 227 retirement notices with zero errors.

Horizon, tools, recipes, glossary, the DNS workbench and Feral cycle 16 each had
one h1, one main landmark where the shared layout applies, no broken images and
no desktop document-width overflow. The live DNS workbench completed all ten
Cloudflare and Google queries for `example.com` and retained the warning that
DNS resolution does not prove site availability.

`docs/site-operations.md` remains on main and `.github/workflows/feral.yml`
remains manual-only. The latest visible price owner run was the successful
[4 December run 47280120448](https://github.com/valorifutures/softcat.ai/actions/runs/47280120448).
No 5 December scheduled run was present in GitHub workflow history during this
pass, and no manual duplicate was launched.

No Horizon prediction or review date, Feral creative file, content record, price
value, workflow schedule, archive or retired generator changed. Narrow viewport
and physical touch remain unverified. Hosted checks, merge, Pages deployment and
post-deployment verification are pending, so no successful publication is
claimed at this checkpoint.

The exact reviewed head `d00763c95f413aa2f3e8e7c95ec265a7b31e5fa8`
passed [hosted validation](https://github.com/valorifutures/softcat.ai/actions/runs/47501140112)
and [PR 347](https://github.com/valorifutures/softcat.ai/pull/347) squash-merged
without main moving underneath it as
`2435e3b6bee9c0eea2a606f82096be36be1834a8`.
[Pages run 47501431908](https://github.com/valorifutures/softcat.ai/actions/runs/47501431908)
completed successfully.

After deployment, the live DNS workbench reported a 5 December 2026 08:56 UTC
build. Its document had one h1, one main landmark, no broken images, no missing
`aria-labelledby`, `aria-describedby` or `aria-controls` targets, no label aimed
at a missing or non-labelable element, and no document-width overflow at the
available 1348-pixel viewport. The ten-result `example.com` observation and its
explicit DNS limitation remained visible. This records the successful
publication; narrow viewport and physical touch remain unverified.

## 7 December 2026: Horizon evidence review

Two independent reviewers reassessed all five forecasts. One made the strongest
sourced case for changing each forecast. The other challenged that case against
the exact published milestone and resolution criteria. The resulting records
preserve both arguments, the judgement that carried, a concrete reconsideration
test and the primary source URLs.

The new evidence changed the balance of each judgement without resolving a
milestone. Mini-Frontier-Lab supplied substantial counterevidence to near-term
general intelligence, while ARC Prize reported rapid gains on a bounded symbolic
benchmark. Verisk and 3M supplied stronger production-agent evidence. Gemini
Robotics and Asylon strengthened the robotics case. Sierra and Momentic added
software-agent scale. A 2,379-student randomised university study supplied
material negative education evidence, while the planned EEF trial has no result
yet.

All five targets, milestones and criteria stayed unchanged, with zero days added
or removed. No claim was withdrawn. The decisive limitation was the same across
the review: the new sources did not publish the breadth, consecutive cases,
failure-inclusive denominators, duration, independent replication or delayed
unaided outcomes required by the declared tests.

[PR 349](https://github.com/valorifutures/softcat.ai/pull/349) reviewed exact head
`107fbea36d1db355af891e74caee3735cd52a5ef`.
[Hosted run 47857825985](https://github.com/valorifutures/softcat.ai/actions/runs/47857825985)
passed every required job. The reviewed head squash-merged as
`65e894382d7d5b1f9ca5c123a4897efa006f14d4`.
[Pages run 47858630101](https://github.com/valorifutures/softcat.ai/actions/runs/47858630101)
passed boundary, recovery, build and deployment.

Local validation passed 283 JavaScript tests, 32 Python publication tests, 141
bot tests, 25 authenticated-boundary tests, 46 isolated recovery tests, every
content, tools-data, price-history and Horizon validator, the 655-page production
build and offline publication audit. The audit checked 34,468 internal links,
3,361 local assets or metadata references, 48,594 accessibility elements and
relationships, 418 search entries, 184 content records and 227 retirement notices
with zero errors.

The live Horizon page showed the 7 December review for every forecast, each
retained target, zero movement and all 15 published records. The latest records
rendered their evidence, reviewer challenge, judgement and reconsideration test.
The page had one h1, one main landmark, no broken images and no document-width
overflow at the available desktop viewport. The footer reported a 7 December
2026 15:51 UTC build.

Related benchmark, agentic-loop and zero-shot glossary entries, current tools and
prompt recipes were checked. No material companion edit was warranted. The next
review should seek a preregistered broad-domain AGI evaluation, named
failure-inclusive 90-day agent and software cohorts, six-month same-platform
robot intervention and full-cost data, and term-long education trials with
delayed unaided outcomes.

## 8 December 2026: remove a misleading DNS action

The live DNS workbench offered **Open website** even when both public resolvers
reported that the domain did not exist. That action contradicted the evidence
and the security path's advice to use a trusted official address.

The website action now appears only when an A or AAAA address is observed. Copying
the DNS evidence remains available for not-found, failed and inconclusive
results.

[PR 351](https://github.com/valorifutures/softcat.ai/pull/351) reviewed exact
head `5146e60e64ba83e7d73320235db346b31fb30804`. The independent review found no
issue, and [hosted run 48020664973](https://github.com/valorifutures/softcat.ai/actions/runs/48020664973)
passed boundary, recovery and build. The reviewed head squash-merged as
`c7a87c7eaa3cae4d3de57716eccdb2f6dcfdb219`.
[Pages run 48021163287](https://github.com/valorifutures/softcat.ai/actions/runs/48021163287)
passed boundary, recovery, build and deployment.

Local validation passed 283 JavaScript tests, 32 Python publication tests, 141
bot tests, 25 authenticated-boundary tests, 46 isolated recovery tests and the
pinned recovery receipt check. Every content, tools-data, price-history and
Horizon validator, the 655-page production build and offline audit passed. The
audit checked 34,468 internal links, 3,361 local assets or metadata references,
48,594 accessibility elements and relationships, 418 search entries, 184
content records and 227 retirement notices with zero errors.

After deployment, a nonexistent example domain produced ten interpretable
name-not-found replies. The live result retained **Copy DNS results** and exposed
no **Open website** link. `example.com` produced the address-found result,
retained one website link and retained the warning that DNS does not prove
website or app availability. The page reported an 8 December 2026 08:38 UTC
build, one h1, one main landmark, no broken images and no document-width
overflow at the available 1,348-pixel viewport.

`docs/site-operations.md` remains on main and `.github/workflows/feral.yml`
remains manual-only. The latest scheduled
[price owner run 47878952128](https://github.com/valorifutures/softcat.ai/actions/runs/47878952128)
passed refresh and Pages publication. No manual duplicate refresh or retired
generator ran.

No Horizon prediction or review date, Feral creative file, editorial record,
archive, price value or workflow schedule changed. Physical touch and a narrow
live viewport were unavailable.


## 10 December 2026: correct a one-model comparison status

The live Model Comparison used a plural verb when a filter left exactly one
priced model: **1 have an estimate for this workload**. The status now uses
**has** for exactly one calculated estimate and keeps **have** for every other
count.

[PR 354](https://github.com/valorifutures/softcat.ai/pull/354) reviewed exact
head `ef4e9a41d6f968b26a985b9e7615f6417d71406a`.
[Hosted run 48509614130](https://github.com/valorifutures/softcat.ai/actions/runs/48509614130)
passed boundary, recovery and build. The reviewed head squash-merged as
`f64af48aaad7d27a7034db9998f3bd57f2389b36`.
[Pages run 48510126908](https://github.com/valorifutures/softcat.ai/actions/runs/48510126908)
passed boundary, recovery, build and deployment.

Local validation passed 283 JavaScript tests, 32 Python publication tests, 141
bot tests, 25 authenticated-boundary tests, 46 isolated recovery tests and the
pinned recovery receipt check. Every content, tools-data, price-history and
Horizon validator, the 656-page production build and offline audit passed. The
audit checked 34,475 internal links, 3,363 local assets or metadata references,
48,619 accessibility elements and relationships, 419 search entries, 184
content records and 227 retirement notices with zero errors.

After deployment, filtering Model Comparison to GLM 5.1 showed one row and the
corrected status: **1 of 39 models shown. 1 has an estimate for this workload.**
The saved rates remained $0.9394 input and $2.9524 output per million tokens,
and the selected workload estimate remained $2.4156. The page reported a 10
December 2026 09:02 UTC build, one h1, one main landmark, no broken images and
no document-width overflow at the available 1,348-pixel viewport. The table
region retained horizontal scrolling and its narrow-screen instruction.

`docs/site-operations.md` remains on main and
`.github/workflows/feral.yml` remains manual-only. The latest scheduled
[price owner run 48384305042](https://github.com/valorifutures/softcat.ai/actions/runs/48384305042)
passed after checking 475 catalogue items and 39 tracked models. It verified 25,
kept ten not listed, held four changes for review and published two bounded
changes. No manual duplicate refresh or retired generator ran.

No Horizon prediction or review date, Feral creative file, content record,
archive, price value or workflow schedule changed. Physical touch and a narrow
live viewport were unavailable.

## 11 December 2026: preserve partial price-publication receipts

The 10 December price run reported one published change while holding four
checks for review, but its applied Qwen3.6 35B A3B output change was missing
from the append-only receipt list. The event builder had discarded every check
whose overall status was `review-needed`, even when one bounded field had been
applied and only another field was held.

Receipt derivation now accepts finite applied differences from verified and
partially held checks, while fully held values still produce no event. The
exact 10 December output change from $0.875 to $0.90 was backfilled from the
published snapshot and its successful workflow record. The held input quote
remains unapplied and visible as $0.05 to $0.12 under review. No current price
was edited by the maintenance change.

[PR 356](https://github.com/valorifutures/softcat.ai/pull/356) reviewed exact
head `214c902000033d7c132d3307853a14af0a42715c`.
[Hosted run 48743464250](https://github.com/valorifutures/softcat.ai/actions/runs/48743464250)
passed boundary, recovery and build. Main was re-read unchanged before the
reviewed head squash-merged as `038e56f17f9e53fc289d7541781f70d4a5f97a7b`.
[Pages run 48743980305](https://github.com/valorifutures/softcat.ai/actions/runs/48743980305)
passed boundary, recovery, build and deployment.

Local validation passed 284 JavaScript tests, 32 Python publication tests, 141
bot tests, 25 authenticated-boundary tests, 46 isolated recovery tests and both
research receipt reruns. Every content, tools-data, price-history and Horizon
validator, the 656-page production build and offline audit passed. The audit
checked 34,475 internal links, 3,363 local assets or metadata references,
48,619 accessibility elements and relationships, 419 search entries, 184
content records and 227 retirement notices with zero errors. The first local
boundary run encountered a connection reset in one mTLS test; the complete
suite and receipt rerun then passed without changing source or evidence.

The workflow-file push allowed the sole price owner to run normally; no manual
duplicate was launched. [Price run 48743980359](https://github.com/valorifutures/softcat.ai/actions/runs/48743980359)
checked 473 catalogue entries and 39 tracked models, verified 25, retained ten
as not listed, held four for review and published one bounded GLM 5.1 change.
Its exact candidate commit `45d9cea6b3889bb41e2387afeecc3447729fb0e8`
reached main, appended a second receipt and deployed the checked artifact.

The live Pipeline showed the recovered Qwen receipt with the applied output and
held-input status, then the new GLM 5.1 receipt and the 11 December 08:21 UTC
snapshot. The run history linked the price owner's exact workflow. The page had
one h1 and one main landmark in the available desktop browser.

`docs/site-operations.md` remains on main and `.github/workflows/feral.yml`
remains manual-only. No Horizon prediction or review date, Feral creative file,
content record, archive, retired generator or workflow schedule changed.
Physical touch and a narrow live viewport were unavailable.


## 12 December 2026: expose overdue supporting forecasts

Seven supporting forecasts on the Horizon evidence record had reached 91 days
since their 12 September reassessment. The validator warned about that age, but
the public page still showed the confidence labels without the same warning.

The record now uses one shared freshness rule for public display and validation:
a warning after 90 days and a build failure after 180 days. It shows one
prominent review-due notice, links explicitly to the separate five current
predictions and marks each of the seven supporting forecast cards. No claim,
confidence label, target, evidence source or review date changed.

[PR 359](https://github.com/valorifutures/softcat.ai/pull/359) reviewed exact
head `7f5d2909b3933e4e0e72c093835c10441593ca99`.
[Hosted run 48954883646](https://github.com/valorifutures/softcat.ai/actions/runs/48954883646)
passed boundary, recovery and build. Main was re-read unchanged before the
reviewed head squash-merged as
`fc63c2a59fd4b7d41ebdf4c0fbd8c222410c083f`.
[Pages run 48955219369](https://github.com/valorifutures/softcat.ai/actions/runs/48955219369)
passed boundary, recovery, build and deployment.

Local validation passed 287 JavaScript tests, 32 Python publication tests, 141
bot tests, 25 authenticated-boundary tests, 46 isolated recovery tests and both
research receipt reruns. Every content, tools-data, price-history and Horizon
validator, the 657-page production build and offline audit passed. The audit
checked 34,482 internal links, 3,366 local assets or metadata references, 48,672
accessibility elements and relationships, 420 search entries, 184 content
records and 227 retirement notices with zero errors. Horizon validation retained
seven intentional 91-day review warnings and zero errors.

The live evidence record showed one prominent notice that all seven supporting
forecasts were last assessed on 12 September 2026, and every supporting
forecast card carried review-due status. The record and separate five-prediction
page each had one h1, one main landmark, no broken images and no document-width
overflow at the available 1,348-pixel viewport. The live build reported 12
December 2026 09:01 UTC. No site-origin console error appeared.

`docs/site-operations.md` remains on main and `.github/workflows/feral.yml`
remains manual-only. The latest sole-owner
[price run 48887587423](https://github.com/valorifutures/softcat.ai/actions/runs/48887587423)
completed its bounded partial publication; no duplicate refresh was launched.
No Feral cycle or retired generator ran. Physical touch and a narrow live
viewport remain unavailable.

## 14 December 2026: retain all five Horizon forecasts after independent challenge

Two independent reviewers reassessed every current Horizon prediction against
its published milestone and resolution test. One made the strongest sourced
case for movement; the other challenged that case against the exact cohort,
duration, independence and denominator requirements. The appended record keeps
both arguments, the carrying judgement, a concrete reversal test and primary
source URLs. All five targets remain unchanged, with zero days added or
removed, and all fifteen earlier reviews remain preserved.

The closest disagreement was Education. A preregistered 7,200-student study
across 19 universities reports positive effects on proctored assessments and
supports the case for an earlier date. The challenge carried because this is
one coordinated evaluation, not two independent trials; it covers 19 rather
than 20 institutions; it pools 33 heterogeneous interventions; and it does not
report an unaided outcome at least eight weeks after the AI was removed. The
separate 2,379-student university trial remains counterevidence. A move from
end-2029 to end-2028 therefore had no calibrated basis. Provider and customer
reports strengthened the directional cases for general capability, production
agents, robots and software creation, but none supplied the full declared
breadth, consecutive-case, duration, economics or monitoring evidence.

[PR 361](https://github.com/valorifutures/softcat.ai/pull/361) reviewed exact
head `447067311e2049a2162d7d6fbbdd82347563016c`.
[Hosted run 49327413061](https://github.com/valorifutures/softcat.ai/actions/runs/49327413061)
passed boundary, recovery and build, and the exact-head review found no issues.
Main was re-read unchanged before the reviewed head squash-merged as
`2518c0802b77a42b2690d28f3dca6cc532632de2`.
[Pages run 49328277132](https://github.com/valorifutures/softcat.ai/actions/runs/49328277132)
passed boundary, recovery, build and deployment.

Local validation passed 286 JavaScript tests, 32 Python publication tests, 141
bot tests, 25 authenticated-boundary tests, 46 isolated recovery tests and the
research receipt reruns. Every content, tools-data, price-history and Horizon
validator, the 657-page production build and offline audit passed. The audit
checked 34,482 internal links, 3,366 local assets or metadata references,
48,678 accessibility elements and relationships, 420 search entries, 184
content records and 227 retirement notices with zero errors. The seven 93-day
warnings concern separate supporting forecasts and remain visible; this review
did not misdate or silently refresh them.

The live page showed 14 December 2026 for all five forecasts, the original
targets, zero movement and 16 published records. The expanded Education record
showed both reviewer arguments, the exact resolution test, the carrying
judgement, reconsideration conditions, counterevidence and source links. The
page reported a 14 December 2026 15:59 UTC build, one h1, one main landmark, no
broken images and no document-width overflow at the available 1,348-pixel
viewport.

Related benchmark, agentic-loop and test-time-training glossary entries,
reader guides, current tools and model-evaluation, code-review and
test-generation prompts were checked. No material companion edit was
warranted. Feral, the daily price owner and retired generators were left to
their separate owners. Next review priorities are an independent ten-domain
AGI evaluation; named, failure-inclusive 90-day agent and software cohorts;
same-platform six-month robot intervention and full-cost results; and a second
independent term-long education trial with an eight-week post-removal outcome.

## 17 December 2026: show only price fields actually held

The live Pipeline page showed both input and output arrows for a partially held
Qwen3.6 35B A3B quote even though only the input field remained held; the
output quote had already been applied. Its receipt introduction also implied
that every recorded field-level update was already available to calculators.

Held-price rendering now compares quoted values with the values actually
applied, displays only fields that remain held and states that calculators
require a complete verified current price. Incomplete check records remain
fail-closed.

[PR 364](https://github.com/valorifutures/softcat.ai/pull/364) reviewed exact
head `574f2edc25b648c2df7d79477f798406015b6c3e`.
[Hosted run 50010966151](https://github.com/valorifutures/softcat.ai/actions/runs/50010966151)
passed boundary, recovery and build. Main was re-read unchanged before the
reviewed head squash-merged as
`e62fd24ba203fc87a08814d9f7c4e187bd825c19`.
[Pages run 50011525631](https://github.com/valorifutures/softcat.ai/actions/runs/50011525631)
passed boundary, recovery, build and deployment.

Local validation passed 286 JavaScript tests, 32 Python publication tests, 141
bot tests, 25 authenticated-boundary tests, 46 isolated recovery tests and both
research receipt reruns. Every content, tools-data, price-history and Horizon
validator, the 658-page production build and offline audit passed. The audit
checked 34,488 internal links, 3,368 local assets or metadata references,
48,706 accessibility elements and relationships, 421 search entries, 184
content records and 227 retirement notices with zero errors.

The live Qwen3.6 35B A3B held-price card showed only the input quote, $0.05 to
$0.117. It no longer presented the already-applied output quote as held. The
page stated the complete-price calculator rule, reported a 17 December 2026
08:37 UTC build, had one h1 and one main landmark, no broken images and no
document-width overflow at the available 1,348-pixel viewport. No site-origin
console error appeared.

`docs/site-operations.md` remains on main and `.github/workflows/feral.yml`
remains manual-only. The latest available sole-owner
[price run 49843476282](https://github.com/valorifutures/softcat.ai/actions/runs/49843476282)
passed both jobs and deployed its checked partial snapshot on 16 December. No
17 December scheduled run was present when checked at 08:19 UTC; GitHub
documents that scheduled workflows may be delayed or dropped. No duplicate
refresh, Feral creation or retired generator ran. No Horizon prediction or
review date, Feral creative file, content record, archive, current price value
or workflow schedule changed. Physical touch and a narrow live viewport remain
unavailable.

## 19 December 2026: identify the older Feral spotlight date

The homepage linked to the newest Feral creation, dated 18 December, and then
presented `Published 18 Sept 2026` without naming the older spotlight item. In
reading order, the September date could appear to describe the newest link.
The spotlight now reads `Off Register · made 18 Sept 2026`, while the newest
cycle keeps its own 18 December date.

[PR 367](https://github.com/valorifutures/softcat.ai/pull/367) reviewed exact
head `fcafd3904a2cd87338d8fb69f35848f978bae3ea`.
[Hosted run 50464393610](https://github.com/valorifutures/softcat.ai/actions/runs/50464393610)
passed boundary, recovery and build, and the exact-head review found no issues.
Main was re-read unchanged before the reviewed head squash-merged as
`4e34bf6065a5f09c21735c52da321898caa4ad34`.
[Pages run 50464698845](https://github.com/valorifutures/softcat.ai/actions/runs/50464698845)
passed boundary, recovery, build and deployment.

Local validation passed 286 JavaScript tests, 32 Python publication tests, 141
bot tests, 25 authenticated-boundary tests, 46 isolated recovery tests and both
research receipt reruns. Every content, tools-data, price-history and Horizon
validator, the 659-page production build and offline audit passed. The audit
checked 34,494 internal links, 3,371 local assets or metadata references,
48,753 accessibility elements and relationships, 422 search entries, 184
content records and 227 retirement notices with zero errors. Horizon validation
retained seven intentional 98-day review warnings and zero errors.

The live homepage showed `Off Register · made 18 Sept 2026` and kept the newest
creation, `THE MOTHS ARE NOT TRYING TO SPELL ANYTHING.`, dated 18 December. It
reported a 19 December 2026 08:23 UTC build, had one h1 and one main landmark,
no broken images and no document-width overflow at the available 1,348-pixel
viewport. The only browser-console error came from the browser extension, not
the site.

The live domain checker was also exercised behaviourally against `softcat.ai`:
all ten DNS queries returned interpretable replies across Cloudflare and Google,
the positive DNS result did not claim website availability, and its copy action
produced a 21-line evidence brief with domain, checked time, both sources and
the stated limitation. The live Pipeline accurately showed the 18 December
price run and its four held fields.

`docs/site-operations.md` remains on main and `.github/workflows/feral.yml`
remains manual-only. The sole-owner
[price run 50286522047](https://github.com/valorifutures/softcat.ai/actions/runs/50286522047)
completed its bounded partial publication on 18 December; no duplicate refresh
was launched. No Feral creation, retired generator or Horizon review ran. No
Horizon prediction or review date, Feral creative file, content record, archive,
current price value or workflow schedule changed. Physical touch and a narrow
live viewport remain unavailable.

## 21 December 2026: retain all five Horizon forecasts after independent challenge

Two independent reviewers reassessed all five predictions against their exact
published tests and current primary sources. The change advocate proposed a
one-year move for every forecast: earlier for general intelligence, production
agents and robotics, and later for software creation and education. The
challenger's exact-test argument carried. None of the new evidence supplies the
breadth, replication, fixed cohort, duration, intervention, economics or
delayed-learning results needed to calibrate a one-year move. All targets,
milestones and criteria therefore remain unchanged, with zero days moved and
all sixteen earlier records preserved.

[PR 369](https://github.com/valorifutures/softcat.ai/pull/369) reviewed exact
head `2024404af509654ac10fc594635a7e4715de504b`.
[Hosted run 50838822966](https://github.com/valorifutures/softcat.ai/actions/runs/50838822966)
passed boundary, recovery and build. Main was re-read unchanged before the
reviewed head squash-merged as
`afe2224bb793e58ddd8dd1135a2ddefa5b3d9377`.
[Pages run 50839607808](https://github.com/valorifutures/softcat.ai/actions/runs/50839607808)
passed boundary, recovery, build and deployment.

Local validation passed 286 JavaScript tests, 32 Python publication tests, 141
bot tests, 25 authenticated-boundary tests, 46 isolated recovery tests and both
research receipt reruns. Every content, tools-data, price-history and Horizon
validator, the 659-page production build and offline audit passed. The audit
checked 34,494 internal links, 3,371 local assets or metadata references,
48,758 accessibility elements and relationships, 422 search entries, 184
content records and 227 retirement notices with zero errors. Horizon validation
retained seven visible 100-day warnings for separate supporting forecasts and
zero errors.

The live page showed 21 December 2026 for all five forecasts, the original
targets, zero movement and 17 published records. The expanded Agents record
rendered both reviewer arguments, the exact resolution test, the carrying
judgement, reconsideration conditions, counterevidence and source links. The
page reported a 21 December 2026 15:57 UTC build, one h1, one main landmark, no
broken images and no document-width overflow at the available 1,348-pixel
viewport.

Reader guides, the benchmark, agentic-loop and test-time-training glossary
entries, current tools, and the model-evaluation, code-review and
test-generation prompts were checked. No material companion edit was
warranted. Feral, the daily price owner and retired generators were left to
their separate owners.

Next review priorities are an independent multi-domain AGI evaluation; named,
failure-inclusive 90-day agent and software cohorts; same-platform six-month
robot intervention and full-cost results; and a second independent term-long
education trial with a delayed post-removal outcome.


## 22 December 2026: distinguish unchanged fields in price receipts

Verified price-event cards rendered every field as a transition. The latest
Qwen3.6 35B A3B receipt therefore showed `$0.05 → $0.05` beside the output
rate that actually moved. Each field is now compared independently. Changed
fields keep the earlier value and arrow, while unchanged fields are labelled
plainly. A literal separator also keeps copied text and assistive output clear.

[PR 371](https://github.com/valorifutures/softcat.ai/pull/371) reviewed exact
head `f8b6ea39b99bd8e06b4816541b7d1c9e508e0620`.
[Hosted run 51017323483](https://github.com/valorifutures/softcat.ai/actions/runs/51017323483)
passed boundary, recovery, build, bot tests and the offline publication gate.
Main was re-read unchanged before the reviewed head squash-merged as
`c01ddcad02b6f0cd8ba48b1f98397a3b0b719ed4`.
[Pages run 51018076512](https://github.com/valorifutures/softcat.ai/actions/runs/51018076512)
passed boundary, recovery, build and deployment.

Local validation passed 286 JavaScript tests, 32 Python publication tests, 141
bot tests, 25 authenticated-boundary tests, 46 isolated recovery tests and both
research receipt reruns. Every content, tools-data, price-history and Horizon
validator, the 659-page production build and offline audit passed. The audit
checked 34,494 internal links, 3,371 local assets or metadata references,
48,758 accessibility elements and relationships, 422 search entries, 184
content records and 227 retirement notices with zero errors. Horizon validation
retained seven visible 101-day warnings for separate supporting forecasts and
zero errors.

The live Pipeline showed `$0.05 unchanged` for Qwen3.6 35B A3B's input rate and
`$0.9 → $0.878` for the field that moved. GLM 5.1 retained both genuine
transitions. The page reported a 22 December 2026 09:08 UTC build, had one h1
and one main landmark, no broken images and no document-width overflow at the
available 1,363-pixel viewport. The only browser-console error came from the
browser extension, not the site.

`docs/site-operations.md` remains on main and `.github/workflows/feral.yml`
remains manual-only. The latest observed sole-owner
[price run 50810898153](https://github.com/valorifutures/softcat.ai/actions/runs/50810898153)
completed its bounded partial publication on 21 December. No 22 December run
was present at the 08:50 UTC preflight, and no duplicate refresh was launched.
No Feral creation, retired generator or Horizon review ran. No prediction,
review date, Feral creative file, content record, archive, current price value
or workflow schedule changed. Source inspection and the publication audit
covered responsive structure. Physical touch and a narrow live viewport remain
unavailable.


## 24 December 2026: remove sideways scrolling from card glows

At a 768px viewport, the glossary, both archive indexes and a Radar day page
were 780px wide. The right-hand decorative glow extended past the page gutter.
Moving that glow inside its grid removed the horizontal scroll without hiding
overflow from any links or changing archived content.

[PR 374](https://github.com/valorifutures/softcat.ai/pull/374) reviewed exact head
`58bd948fd9ef40e3de8ac1455d10726d904017b5`. [Hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/51544957071)
passed boundary, recovery and build, including the bot tests and offline audit.
Main was re-read before the checked head merged as `72c85372ac18acb27ceb695ff2a0a1cd85d489c5`.
[Pages](https://github.com/valorifutures/softcat.ai/actions/runs/51545501821) deployed the change successfully.

The local 660-page build and offline audit passed. The audit checked 34,500
internal links, 3,374 asset or metadata references and 48,794 accessibility
elements and relationships with zero errors. The repository validators and
286 JavaScript, 32 Python publication, 141 bot, 25 boundary and 46 recovery tests
passed. Both research receipts reproduced on verification. The boundary
receipt did not match on the first baseline invocation and passed on rerun.
Seven existing supporting Horizon forecasts remained at 103-day warnings.

Live Chromium checks found no horizontal overflow at ten widths from 320 to
1,280 CSS pixels across Glossary, News, Radar and the 11 June Radar day. Each
route returned 200 with one h1 and one main landmark and no broken loaded
images. The glossary keyboard letter jump and touch-emulated back-to-top
worked. On both the local build and live site, the Accessibility Audit recipe copied its
worked example exactly and the Context Window tool recalculated a zero budget
and completed a nonempty plan download. No physical device was tested.
A follow-up for search: Chromium clears a nonempty search field on the first
Escape, then closes the dialog and restores focus on the second. The search
footer only says Escape closes.

The [23 December price run](https://github.com/valorifutures/softcat.ai/actions/runs/51333773263) succeeded and deployed, with no price
changes and three models held for review. No 24 December price run was present
at preflight. The operations guide remains on main and the Feral workflow
remains manual-only. No duplicate price run, Feral creation or retired
generator was started. No forecast, review date or editorial archive changed.


## 25 December 2026: close site search on the first Escape

On the homepage and on narrow Horizon, Chromium cleared a filled search field
on the first Escape. The next press closed the dialog. Search now closes on
the first press and returns focus to the control that opened it. The query is
still there when search reopens. When the mobile menu is open underneath,
Escape closes search first and the menu on the next press.

[PR #376](https://github.com/valorifutures/softcat.ai/pull/376) deployed
through [Pages](https://github.com/valorifutures/softcat.ai/actions/runs/51754068490).
Live verification then caught an immediate reopen that the dialog's delayed
close event dismissed. The follow-up removes that state update and restores
focus when the dialog closes.

[Follow-up](https://github.com/valorifutures/softcat.ai/pull/377) reviewed exact head
`2398f8c7b4d6143662b59d409cd85e66f9db7383`. [Hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/51754730185) passed. Main was re-read before the
reviewed head merged as `807cdad24409a9d47b5560beb9d703ab90ba96e0`. [Pages](https://github.com/valorifutures/softcat.ai/actions/runs/51755053936) deployed successfully.

All 286 JavaScript tests, 32 Python publication tests, 141 bot tests, 25 authenticated boundary tests and 46 isolated recovery tests passed, together with both research receipt verifiers. The site validators and 660-page production build passed. The offline audit checked 34,500 internal links, 3,374 assets or metadata references and 48,794 accessibility elements and relationships with zero errors. Seven existing warnings for 104-day-old supporting Horizon forecasts remain.

Live Chromium checks covered header and footer openers, keyboard selection,
Enter navigation, the no-results state, the close button, five rapid
reopenings at each width and the mobile menu interaction. Nine
representative routes were checked at 320, 768 and 1,280 CSS pixels. None had
document-width overflow or broken loaded images. The Accessibility Audit
recipe copied its filled example exactly and the Context Window tool
downloaded a nonempty plan for a zero budget. Physical devices and assistive
technology were not tested.

The [24 December price run](https://github.com/valorifutures/softcat.ai/actions/runs/51587562561) passed and deployed with no price changes
and three models held for review. No 25 December run was present at preflight.
The operating guide remains on main and legacy Feral Actions remains
manual-only. No duplicate price refresh, Feral creation, retired generator,
forecast revision or review-date change was made.


## 26 December 2026: let Horizon review badges wrap

The Horizon record was 345px wide in a 320px viewport. The review badges
could extend past the page edge when they shared a row with a long forecast
title. The header now wraps the badge below the title when it needs room.

[Layout fix](https://github.com/valorifutures/softcat.ai/pull/380) reviewed head `46f1dd12dd98bca08c98328c4ea3fb3e176a1087`.
[Hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/51920540274) passed. Main was re-read before the
reviewed head merged as `35c03e1a417a2924680f9b293662f1e99afe3eb1`. [Pages](https://github.com/valorifutures/softcat.ai/actions/runs/51920918189) deployed successfully.

The site validators, 286 JavaScript, 32 Python publication, 141 bot, 25 boundary and 46 recovery tests passed, as did both research receipt verifiers. The 661-page production build and offline audit passed with no errors across 34,506 internal links, 3,376 assets or metadata references, and 48,814 accessibility elements and relationships. Seven existing 105-day review warnings remain for supporting Horizon forecasts.

Live Chromium checks passed at seven widths from 320 to 1,280 CSS pixels.
The badges stayed inside the cards without overlapping titles. At 320px,
keyboard details exposed the resolution test and theme filtering and clearing
worked. The original 12 September dates and review-due notices remain visible.

A wider sweep checked representative routes and found no additional page-wide
overflow among the routes tested. The Accessibility Audit recipe copied its
filled example. All three outage export formats matched their preview in the
clipboard and downloaded file. The fictional-example warning stays on the page
and does not travel with those exports. That is a separate follow-up.
No physical device was tested and no tracked pending draft was found.

The [25 December price run](https://github.com/valorifutures/softcat.ai/actions/runs/51785472243) passed and deployed with no price changes
and three models held for review. No 26 December run was present at preflight.
The operations guide remains on main and the legacy Feral workflow remains
manual-only. No duplicate refresh or retired generator ran. Forecasts, review
dates, archive content and Feral creations were not changed.


## 27 December 2026: label fictional outage exports

The Outage First Aid guide flagged its worked examples on the page, but the
warning disappeared when someone shared the output. The incident brief, AI
prompt and status update now carry a fictional-example label in their text.
Editing an example retains the label until the answers are cleared. The AI
prompt keeps any attached DNS observations separate from the fictional answers.

[Fix](https://github.com/valorifutures/softcat.ai/pull/382) reviewed head `321caf0f9dbfb1b13fe54cdbb49e603dc4ff85fd`.
[Hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/52081198100) passed. The exact head merged as `ed15b4899a89b8358090138ba2a22bab8f78e6b7`.
[Pages](https://github.com/valorifutures/softcat.ai/actions/runs/52081537729) deployed that commit successfully.

The site validators, 287 Node tests, 32 Python publication tests, 141 bot tests, 25 boundary tests, 46 recovery tests and both research receipt verifiers passed. The 661-page production build and offline publication audit passed with no errors across 34,506 internal links, 3,376 local assets and metadata references, and 48,813 accessibility elements and relationships.

Chromium verified all three previews, clipboard payloads and downloaded files on the production route. At 320px, keyboard operation worked, editing retained the label, and clearing the example before entering fresh answers removed it. Clipboard writes were captured in the browser harness; downloads were read from the browser. No external DNS requests or model calls were made.

A pre-change sweep of nine representative routes found no page-wide overflow
at 320, 390, 768 or 1,280px. The Accessibility Audit recipe copied its worked
example by keyboard. There were no tracked pending drafts. Seven existing
Horizon review warnings remain and no forecasts or review dates changed.

The [26 December scheduled price refresh](https://github.com/valorifutures/softcat.ai/actions/runs/51943846598) and its Pages deployment
passed. Its timestamp and run link matched the live Pipeline page. No price
changed and three models were held for review. No 27 December
run was visible at preflight, and no duplicate refresh ran. The operations guide
is on main and the legacy Feral workflow is manual-only.


## 28 December 2026: mark the current page and section in navigation

The mobile menu did not identify Glossary or About the project as current.
Both menus now use the same rule. An exact destination is marked as the
current page, and the parent of a child route is marked as the current section.
Lab tools still point to the Tools section. The links and order are unchanged.

[Fix](https://github.com/valorifutures/softcat.ai/pull/384) reviewed head `f064556e4bd4149eb6e481e63af04a46ad4af7b2`.
[Hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/52261392028) passed on that head. The merge was `329c1535ed127371034fe78b2d753e846ad73672`.
[Pages](https://github.com/valorifutures/softcat.ai/actions/runs/52261888158) deployed successfully.

All validators, 287 Node tests, 32 Python publication tests, 141 bot tests, 25 boundary tests, 46 recovery tests and both research receipt verifiers passed. The 661-page production build and offline audit found no errors across 34,506 internal links, 3,376 local assets and metadata references, and 48,814 accessibility elements and relationships.

Live Chromium confirmed the current navigation value on Glossary, a glossary entry, About the project, Horizon, the Horizon record and Token Cost. Only one mobile link was current on each tested route. At 320px, Enter opened the menu and Escape closed it and returned focus to Menu. Desktop Tools retained its section indicator on Token Cost. The 31 local baseline routes had no page-wide overflow or failed
same-origin assets at 320, 390, 768 and 1,280px. On the live site, keyboard search returned results and restored focus, the Accessibility Audit worked example copied exactly, and Model Comparison handled a preset, a one-model CSV export, empty results and reset.

[Price job](https://github.com/valorifutures/softcat.ai/actions/runs/52105093733): The 27 December price refresh and its Pages deployment passed. The live Pipeline timestamp and run link matched. No prices changed and four models were held for review. The operations guide is on main and the legacy Feral workflow is manual-only. Navigation orientation only. Seven pre-existing supporting Horizon review warnings remain. No predictions or review dates changed. No tracked pending drafts were found.


## 28 December 2026: review all five Horizon predictions

We retained all five dates and tests after two separate reviewers made and
challenged the strongest sourced case for a change. The real-time visual
performance gap, limited comparability of workflow success counts, difference
between a research fleet and customer deployments, estimates from one software
operator, and short follow-up in the writing study informed the decisions. None
justifies moving a deadline. No forecast was withdrawn.

[Evidence PR](https://github.com/valorifutures/softcat.ai/pull/386) reviewed head `a903e6a82d4a796339159e4815bc7d6cabd54424`.
[Hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/52330620329) passed. The merge was `1503b247f37dccc4abfdc1d2b101962ec21a7858` and
[Pages](https://github.com/valorifutures/softcat.ai/actions/runs/52331162140) deployed it successfully.

The validators, 287 Node tests, 32 Python publication tests, 141 bot tests, 25 boundary tests and 46 recovery tests passed, including both receipt verifiers. Built 661 pages. The offline audit checked 34,506 internal links, 3,376 local assets and metadata references, and 48,829 accessibility elements and relationships with no errors. Seven pre-existing supporting-forecast freshness warnings remain.

The live [Horizon page](https://softcat.ai/horizon/) showed the 28 December
review for all five predictions. All 18 events matched the local history.
Keyboard explanations displayed both arguments, the judgement, reconsideration
conditions and linked primary sources. The page had no horizontal overflow at
320, 390, 768 or 1,280 CSS pixels.

The live model-evaluation recipe copied its filled example unchanged. Agent Check correctly distinguished a bounded trial from a human-approved workflow, then copied and reset the result. The editorial review covered the Horizon reader guides, benchmark and agentic-loop glossary entries, and the model-evaluation, code-review and test-generation recipes. No companion edits or new draft were warranted.

The separate [28 December price run](https://github.com/valorifutures/softcat.ai/actions/runs/52318163035) passed before the review.
No price refresh or creative cycle was started.

Next: Find replicated frozen-system evaluations with post-freeze tasks, matched skilled-adult baselines and published per-domain results. Prioritise named production cohorts with fixed ticket or workflow eligibility, human intervention, escalations and failures. Track approved release and seven-day monitoring for software separately. Seek six-month same-platform robot datasets with interventions, teleoperation and full task cost. For education, prioritise term-long independent trials with an AI-free assessment at least eight weeks after the intervention.


## 29 December 2026: preserve oversize pastes in Prompt Diff

A prompt longer than the supported input limit could lose its end in the
editor, then be compared as if it were intact. Both editors now keep the text
and show a warning. Comparisons and estimates are unavailable until the prompts
fit. No comparison starts above the existing limit.

[Fix](https://github.com/valorifutures/softcat.ai/pull/388) reviewed head `ed79a8ca1f0f8c0a8fb717045afb490a41d93e77`.
[Hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/52485488908) passed. The merge was `fc3cb13c4d719f92ba0afa794be70be053e6b5d2`.
[Pages](https://github.com/valorifutures/softcat.ai/actions/runs/52485920350) deployed that commit successfully.

All validators, 287 Node tests, 32 Python publication tests, 141 bot tests, 25 boundary tests, 46 recovery tests and both research receipt verifiers passed. The 661-page production build and offline audit found no errors across 34,506 internal links, 3,376 local assets and metadata references, and 48,829 accessibility elements and relationships.

Chromium verified both editors retain oversize text and comparison, estimates and stale report actions are unavailable until both inputs fit. The exact limit is accepted. After shortening the prompts, the tool compared, copied and saved the originals correctly. No horizontal page scrolling at 320, 390, 768 or 1,280px.

A live sweep of 18 representative routes at four widths found no broken same-origin requests or page-wide overflow. Context Budget Planner recalculated a zero budget, downloaded a plan and reported a separate output-cap warning. The Model Evaluation recipe copied its worked example exactly.

[Price job](https://github.com/valorifutures/softcat.ai/actions/runs/52318163035): The 28 December price refresh and deployment passed. Pipeline showed the matching timestamp and workflow link. The snapshot recorded one applied change, four models held for review and twelve not listed. The operations guide is on main and the legacy Feral workflow is manual-only. No duplicate refresh or creative cycle ran.
The seven existing Horizon warnings remain. No forecasts, dates, archives
or tracked drafts changed.


## 30 December 2026: expose JSON validation report text

When clipboard access was denied, the JSON Output Validator directed visitors to select a report that was not displayed. Add a keyboard-accessible Report text disclosure with the same read-only text as Copy report. Editing the input clears the old result and its report.

[Fix](https://github.com/valorifutures/softcat.ai/pull/391) reviewed head `aa2cda84de8345d6921f2481d04c5d8a8ef35cc3`.
[Hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/52714615231) passed.
[Pages](https://github.com/valorifutures/softcat.ai/actions/runs/52715146548) deployed `d14063cc7956f0e96fd7f018f03de3f41a6d0bb2`.

Validators, 287 Node tests, 32 Python publication tests, 141 bot tests, 25 boundary tests, 46 recovery tests and both research receipt verifiers passed. The 662-page build and offline audit checked 34,512 internal links, 3,379 assets and metadata references, and 48,845 accessibility elements and relationships with no errors.

Chromium followed the Data Extraction recipe into the invoice validator at 320 and 1,280 CSS pixels. The broken example failed and the matching example passed. With clipboard denial simulated, the manual report remained accessible by keyboard and matched the successful simulated clipboard payload exactly. Loading the matching example removed the stale report.

A pre-change browser sweep covered 23 representative routes at four widths. Two narrow Feral requests returned rate limits in the parallel sweep and passed on retry. No persistent route or same-origin asset failure or document-width overflow was observed.

[Price workflow](https://github.com/valorifutures/softcat.ai/actions/runs/52534842637): The 29 December scheduled price workflow passed refresh and publish, and its Pipeline link and timestamp matched. Its catalogue receipt lists four models held and twelve not listed. No 30 December price run was visible at preflight. Operations documentation is on main and legacy Feral remains manual-only.
JSON Output Validator report access only. No pending tracked publication drafts were found. Seven existing supporting Horizon review warnings remain. No forecasts, dates, prices, archives or schedules changed.


## 31 December 2026: return focus after clearing recipe filters

Clearing an empty recipe search removed the focused button and left keyboard focus on the page body. Clear the search and task group, restore the full list and return keyboard focus to Find a recipe.

[Fix](https://github.com/valorifutures/softcat.ai/pull/393) reviewed head `1bc35c11f7f6d7bbda05bf785a81a1893bd279a6`.
[Hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/52935500424) passed.
[Pages](https://github.com/valorifutures/softcat.ai/actions/runs/52935976924) deployed `ada51a89b8e5cc361e4f0368f4a516927f3f0758`.

The validators, 287 Node tests, 32 Python publication tests, 141 bot tests, 25 boundary tests, 46 recovery tests and both research receipt verifiers passed. The 662-page build and offline audit checked 34,512 internal links, 3,379 assets and metadata references, and 48,844 accessibility elements with no errors.

At 320 and 1,280 CSS pixels, Chromium reproduced focus loss before the change. After deployment, keyboard reset restored the full list and focused the search field. A second query opened Model Evaluation by keyboard and its worked-example copy matched the displayed prompt.

A pre-change sweep of 24 representative routes at 320, 390, 768 and 1,280 CSS pixels found no page-wide overflow, missing headings or failed same-origin requests.

[Price workflow](https://github.com/valorifutures/softcat.ai/actions/runs/52755775930): The 30 December price workflow passed refresh and Pages publication. The live Pipeline timestamp and run link matched. Its catalogue receipt lists 23 verified models, four held for review and twelve not listed. No 31 December refresh was visible at preflight. The operations guide is on main and Feral remains manual-only in GitHub Actions.
Recipe directory keyboard focus only. No pending tracked drafts were found. Seven existing supporting Horizon review warnings remain. No predictions, review dates, prices, archives or schedules changed.


## 1 January 2027: identify invalid context budget counts

A single invalid count in Context Budget Planner marked all six input fields as invalid. Flag and name each count that needs correcting. When the counts are valid but the total is too large, show a separate total error without marking the fields.

[Fix](https://github.com/valorifutures/softcat.ai/pull/395) reviewed head `2c59da1a8ef38ac7b7981363b600accf089bb5c5`.
[Hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/53114533905) passed.
[Pages](https://github.com/valorifutures/softcat.ai/actions/runs/53114804190) deployed `8c8df267fec876bf6feab43751d113da4d78d32c`.

Validators, 288 Node tests, 32 Python publication tests, 141 bot tests, 25 boundary tests, 46 recovery tests and both research receipt verifiers passed. The 662-page build and audit checked 34,512 internal links, 3,379 assets and metadata references, and 48,844 accessibility elements with no errors.

Chromium followed the Context Budget Planner guide to the tool at 320 and 1,280 CSS pixels. One and two invalid counts marked only the affected fields, which referenced the visible error. An oversized total did not mark any field. Correction restored the 19,000-token example and the copied and downloaded plans matched exactly.

The pre-change sweep of 24 representative routes at four widths found one main heading per page, no page-wide overflow and no failed same-origin requests. The live Data Extraction recipe copied its displayed worked prompt exactly by keyboard.

[Price workflow](https://github.com/valorifutures/softcat.ai/actions/runs/52972525839): The 31 December price workflow passed refresh and Pages publication and matched the live Pipeline receipt. The catalogue record lists 23 verified models, four held for review and twelve not listed. No 1 January price run was visible at preflight. The operations guide is on main and legacy Feral remains manual-only.
Context Budget Planner input errors only. No pending tracked drafts were found. The Horizon validator reported seven existing review warnings and three scenario band warnings caused by the 2027 year rollover. No prediction, scenario date, price, archive or schedule changed.


## 2 January 2027: validate the original Horizon scenario bands

The Horizon validator compared preserved April 2026 scenario bands with the current year, which produced three false warnings at the 2027 rollover. Check the bands against the year in the preserved scenario baseline. Continue checking the freshness of separately reviewed forecasts against the current date.

[Fix](https://github.com/valorifutures/softcat.ai/pull/398) reviewed head `a8fa245f67caf1a69911291f0fd1792ff4b7e69d`.
[Hosted checks](https://github.com/valorifutures/softcat.ai/actions/runs/53271122965) passed.
[Pages](https://github.com/valorifutures/softcat.ai/actions/runs/53271447986) deployed `97a2b8a0fe375173eef56bab36d0da3a658e32f3`.

The validators, 288 Node tests, 32 Python publication tests, 141 bot tests, 25 boundary tests and 46 recovery tests passed, as did both research receipt verifiers. The unchanged local boundary suite saw two connection resets and a receipt mismatch before both checks passed on an isolated rerun. The 663-page build and offline audit found no errors across 34,518 internal links, 3,381 asset or metadata references and 48,863 accessibility elements. A clock-controlled check before and after midnight UTC confirmed that a genuinely wrong historical band still warns. Seven current review warnings remain.

At 320 and 1,280 CSS pixels the live Horizon pages had no page-wide overflow. The Scenarios method opened by keyboard, still dated the original windows to 22 April 2026 and still linked to their preserved Git source.

Before the change, a 24-route sweep at four viewport widths found no failed same-origin loads or horizontal overflow. The Data Extraction recipe copied its displayed worked example exactly, and Context Budget Planner still isolated an invalid field and recovered the 19,000-token example after correction.

[Price workflow](https://github.com/valorifutures/softcat.ai/actions/runs/53147900681): The 1 January price workflow passed refresh and Pages publication. Its timestamp and link matched the live Pipeline. The catalogue receipt reports 23 verified models, four held for review and twelve not listed. No 2 January price run was visible at preflight. The operations guide is on main and the legacy Feral workflow remains manual-only.
Historical scenario validation only. No pending tracked publication drafts were found. No forecast, review date, scenario window, price, archive or schedule changed.
