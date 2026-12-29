---
name: feed-diversity
description: "Diagnose repeated items, creator saturation and stale recommendations across pagination. Use for feed diversity, deduplication or an overly repetitive ranking model."
---

# Feed diversity and repetition

**How do you stop a recommendation feed from repeating itself?** Remove ineligible and duplicate items first. Then apply a small diversity rule to an already ranked candidate pool and measure the relevance cost.

## Trace the existing path

Capture ordered eligible IDs, canonical IDs for reposts, creator, topic, cursor, seen window and the previous page tail in a synthetic replay. Compare retrieval diversity with what actually reached the viewport.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| Blocked, unsafe or duplicate candidate | Drop it before any scoring adjustment | Safety and explicit hides are hard constraints |
| Several similar creators at the top | Take one per creator first, preserving relevance order within each pass | A second pass can fill sparse inventory |
| Too few distinct candidates | Relax only the soft creator limit or end the feed | Never resurface a hidden item to fill space |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Maintain stable item identity across diffable snapshots or SwiftUI lists. Carry a session-scoped seen set and cancel stale page requests on refresh.
- **Android** · Use stable canonical keys in Compose or RecyclerView. Scope the seen window to the feed query and reject responses from an old Paging generation.

## Deliver

Supply a before-and-after ranking trace, hard filters, relaxed constraints and a sparse inventory replay. Report a retrieval bottleneck if the initial pool lacks variety.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Instagram** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/instagram). The Instagram topic connects social proximity with ad placement. Keep sponsored inventory labeled and separate from the organic ranking test.

[Google ML guide to re-ranking](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking) · [Google Play user data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Trends** · Compare useful saves and hides with viewed positions. Compute distinct sources locally for the first ten items and send a bounded count only when allowed. Include empty feeds.

Map `feed_candidates`, `feed_impression`, `feed_feedback` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
