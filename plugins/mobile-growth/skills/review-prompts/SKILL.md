---
name: review-prompts
description: "Audit native StoreKit and Google Play review requests, review gating, quota behavior and rating prompts. Use for custom star dialogs or asking for reviews after a task."
---

# App Store and Google Play review prompts

**When should an app ask for a rating?** Request a native review at a neutral pause after meaningful use. Keep support open to everyone and remove sentiment screening.

## Trace the existing path

Locate every rating dialog, remote flag, support branch, satisfaction question and store link. Look for a path that sends high scorers to a store and everyone else to support. Remove that branch rather than adjusting its threshold.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| First run, interruption, recent request or active modal | Skip the automatic request | The user should be able to finish the task |
| Meaningful use and quiet transition | Call the native review API once if locally eligible | The store decides whether a card appears |
| Explicit rate action | Use a suitable store listing link independent of the automatic flow | A quota-limited API can produce no visible UI |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Use the supported StoreKit review API for the deployment target. Apply App Review 5.6.1 and avoid custom review prompts. Do not infer a rating from a request.
- **Android** · Use the Play In-App Review flow with a valid activity. Avoid any opinion question before the card. Continue normal navigation regardless of completion or quota.

## Deliver

List every prompt path, remove rating gates, specify a persistent cooldown and test a silent API response. Keep feedback collection independent.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Tinder** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/tinder). The Tinder topic concerns ranking photos. Use it as a counterexample to scoring people for review eligibility. No claim about Tinder’s review prompts is implied.

[Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [StoreKit review requests](https://developer.apple.com/documentation/storekit/requesting-app-store-reviews) · [Google Play In-App Review](https://developer.android.com/guide/playcore/in-app-review)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Funnel** · Use eligibility to next task within 24 hours. Keep API attempts diagnostic. No event indicates a displayed review or submitted stars.

Map `review_eligible`, `review_api_requested`, `next_task_finished` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
