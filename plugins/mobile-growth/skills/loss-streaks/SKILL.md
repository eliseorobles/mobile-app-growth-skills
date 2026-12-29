---
name: loss-streaks
description: "Design optional assistance after repeated failures, difficulty spikes or player frustration. Use for game retention, practice modes, fair matchmaking and hints."
---

# Game loss streak recovery

**How should a game respond to repeated losses?** Offer optional help at a clear break. Keep opponent strength, score and difficulty independent of spend and ad value.

## Trace the existing path

Trace level start, attempt ID, end reason, disconnects, retries, hint availability and any links between ad demand, purchase state and challenge generation. Separate competitive, practice and solo rules.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| Disconnect or duplicate result | Deduplicate and preserve the prior count | Network failure says little about skill |
| Several distinct losses on the same challenge | Offer a free hint or clearly labeled practice mode at the results screen | Assistance remains voluntary |
| Competitive match or declined help | Preserve ranked rules, respect dismissal and offer an ordinary exit | Players should know who they face |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Persist the last processed attempt ID and checkpoint before scene changes. Route VoiceOver focus to results and keep retry and exit accessible.
- **Android** · Separate the result reducer from animation callbacks. Recreate a paused screen without counting another loss and label practice before entry.

## Deliver

Specify reset rules, a free assistance path, and a deterministic replay that holds the challenge constant across spend and ad states.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Clash Royale** · Ayo Omolewa’s [written investigation](https://ayoships.com/breakdowns/clash-royale). Omolewa used match histories and a classification heuristic to investigate apparent bots after losses. That association cannot establish intent. Label any practice opponent explicitly.

[Android accessibility](https://developer.android.com/guide/topics/ui/accessibility/principles) · [AdMob interstitial placements](https://support.google.com/admob/answer/6201362?hl=en)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Funnel** · Start at the first eligible loss streak per challenge. Measure seven-day unassisted clears for all assigned players. Keep hint acceptance optional and split practice from ranked attempts.

Map `attempt_closed`, `help_choice`, `independent_clear` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
