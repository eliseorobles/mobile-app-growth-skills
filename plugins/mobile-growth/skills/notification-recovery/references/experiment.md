# Notification opt-in recovery experiment

Wait for a user to request a concrete reminder. Check app preferences, OS authorization and channel status separately. Leave an in-app alternative.

## Test one change

Among users who explicitly enable a reminder with delivery blocked, compare the settings path with a contextual explanation plus settings link. Keep schedule and copy of the reminder fixed.

- **Primary measure** · Users who finish the intended task within seven days divided by all assigned requesters. Separately report settings restores and delivery where observable.
- **Guardrail and rollback** · Monitor repeat prompts, muted categories and unwanted sends. Disable delivery on revocation. Any send after explicit opt-out halts the experiment.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| reminder_requested | Reminder class and OS state |
| settings_returned | Re-read authorization and category, no device tokens |
| reminder_task_done | Task class and elapsed day |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

Of 60 requesters, 25 open settings, 16 restore delivery and 12 finish the task. Report 12/60 = 20% task completion. Opening settings cannot establish delivery.

## Regression to reproduce

Turn app marketing off and allow notifications in system settings. Schedule a requested utility reminder. Verify marketing stays off, no prompt appears on next launch and the channel is respected.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Duolingo** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/duolingo). The Duolingo topic concerns return frequency. Treat notification permission as a user preference. Measure whether a reminder helped complete a task.

[Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Apple notification permissions](https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications) · [Android notification permissions](https://developer.android.com/develop/ui/views/notifications/notification-permission)
