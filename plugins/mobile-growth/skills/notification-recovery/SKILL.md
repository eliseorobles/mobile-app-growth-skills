---
name: notification-recovery
description: "Audit push permission denial, missing reminders, disabled notification channels and re-opt-in from settings. Use when reminders stop arriving or prompts repeat."
---

# Notification opt-in recovery

**How can users restore reminders after denying notifications?** Wait for a user to request a concrete reminder. Check app preferences, OS authorization and channel status separately. Leave an in-app alternative.

## Trace the existing path

Inspect every permission caller, preference store, channel, token registration and scheduled send. Simulate OS denial, an explicit in-app opt-out, a muted category and a device with provisional delivery. Check whether marketing and requested reminders are separate.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| No deliberate request or category opted out | Keep silent and preserve the opt-out | A valid token is not consent |
| User asks for reminders and permission is requestable | Explain the exact reminder, then use the native prompt | The user can evaluate a specific benefit |
| Blocked by OS or channel | Offer a user-initiated settings link and an in-app reminder list | Repeated system requests cannot fix every denial |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Refresh UNNotificationSettings on foreground. Keep provisional and fully authorized states distinct. App Review 4.5.4 requires explicit promotional opt-in and an opt-out.
- **Android** · Check POST_NOTIFICATIONS where applicable and channel importance separately. Use app or channel settings as appropriate and recheck after returning.

## Deliver

Produce the permission state table, localized copy for the settings link, an opt-out path and an on-resume test. Never send a real notification during an audit.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Duolingo** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/duolingo). The Duolingo topic concerns return frequency. Treat notification permission as a user preference. Measure whether a reminder helped complete a task.

[Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Apple notification permissions](https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications) · [Android notification permissions](https://developer.android.com/develop/ui/views/notifications/notification-permission)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Funnel** · Compare explicit request to useful task in seven days. Treat settings return as optional and segment by initial permission. Do not substitute device tokens for people.

Map `reminder_requested`, `settings_returned`, `reminder_task_done` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
