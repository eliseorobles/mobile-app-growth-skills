---
name: widget-adoption
description: "Design iOS WidgetKit and Android home screen widget discovery, pinning, preview timing and refresh behavior. Use for widget adoption, stale tiles or setup prompts."
---

# Home screen widget adoption

**When should an app suggest a widget?** Offer a preview after the user repeats a task the widget can shorten. Show what becomes visible on the home screen and how fresh it will be.

## Trace the existing path

Find a frequent glance or shortcut. Trace the widget’s data source, last refresh, account changes, sensitive fields and deep link. Determine which install signals the host actually provides.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| No safe preview, unsupported host or already configured | Skip the pitch | No benefit justifies exposing private data |
| Repeated successful task with a current snapshot | Offer a dismissible preview and platform-specific instructions | The user can judge the saved effort |
| Expired snapshot or signed-out account | Replace values with a safe placeholder and link to refresh | An old balance can mislead |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Use WidgetKit timelines and shared, scoped snapshots. Show system gallery instructions where appropriate. Never promise a silent install or an exact refresh time.
- **Android** · Check launcher support for requestPinAppWidget before offering it. Treat the request as distinct from confirmation and provide manual steps where needed.

## Deliver

Provide a preview, snapshot expiration rule, host fallback and signed-out test. Distinguish a setup tap from a confirmed widget action.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Duolingo** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/duolingo). The Duolingo listing motivates a question about routines. A shortcut for repeated work is our proposed experiment. The listing does not establish a specific widget prompt.

[WidgetKit](https://developer.apple.com/documentation/widgetkit/creating-a-widget-extension) · [Android app widgets](https://developer.android.com/develop/ui/views/appwidgets)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Funnel** · Measure completed widget actions per eligible assignment over 14 days. Show unknown pin outcomes separately. Exclude background refreshes from activity.

Map `widget_preview`, `pin_outcome`, `widget_action_done` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
