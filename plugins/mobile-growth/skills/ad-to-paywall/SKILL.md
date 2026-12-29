---
name: ad-to-paywall
description: "Trace a campaign from deep link or deferred attribution through onboarding to an eligible paywall. Use for ad promise mismatch, unexpected destinations or missing referral context."
---

# Ad to paywall matching

**How should an ad click change the first paywall?** Carry the advertised use case into the first task. Resolve the price and access separately from trusted store state.

## Trace the existing path

Compare the actual creative, landing URL, association files, install fallback, attribution callback and first in-app destination. Record where delayed attribution can overwrite an active session. Treat every external parameter as untrusted.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| Invalid route, expired campaign or unknown source | Use the ordinary entry path | Never route arbitrary URLs or grant access from a query string |
| Recognized intent before interaction | Preview the promised task and check offer eligibility separately | Relevance can survive missing discount eligibility |
| Attribution arrives after progress | Preserve navigation and record an allowed diagnostic only | Changing the screen mid-task costs trust |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Use an associated domain and validate host, route and purpose after Universal Link resolution. Keep direct opens usable without tracking consent.
- **Android** · Verify App Links and handle new intents as well as cold launch. Make the routing intent single-use across activity recreation.

## Deliver

Map ad promise to validated route, fallback, first value and eligible offer. Include a cold launch, a warm launch and an ineligible advertised promotion.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Dicero** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/dicero). Dicero’s public listing concerns ad optimization. Validate the path users actually experience separately from attribution reports.

[Universal Links](https://developer.apple.com/documentation/xcode/supporting-universal-links-in-your-app) · [Android App Links](https://developer.android.com/training/app-links) · [Apple tracking and privacy](https://developer.apple.com/app-store/user-privacy-and-data-use/)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Funnel** · Compare entry to promised output within 24 hours by approved campaign family. Preserve missing-attribution traffic as its own bucket. Do not read full URLs.

Map `entry_resolved`, `demo_started`, `promised_task_done` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
