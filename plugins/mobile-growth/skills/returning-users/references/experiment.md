# Returning users and win-back experiment

Restore a trusted task and give the user one easy way to finish it. Check access separately from inactivity.

## Test one change

For a weekly planner, define dormancy as 28 days without a completed plan. At return, compare ordinary home with a single resume card. Keep discounts and notifications fixed.

- **Primary measure** · Returning accounts completing a plan on two distinct local days within seven days divided by all assigned returners.
- **Guardrail and rollback** · Watch stale links, cross-account content, immediate exits and task failures. Remove the card on any confirmed privacy leak.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| return_eligible | Cadence bucket and access state |
| resume_decision | Safe route and reason |
| plan_finished | Completion day and route |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

Of 100 returners, 55 open a draft, 40 finish once and 18 finish on two days. The repeat-use rate is 18%. The 55% tap rate cannot answer the retention question.

## Regression to reproduce

Account B signs in on a device last used by A. Delay the access response. No preview of A’s plan may appear even for a single frame. Delete a plan on another device and retry.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Duolingo** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/duolingo). The Duolingo listing highlights repeat use. Here meaningful completions distinguish a recovered habit from an app open.

[Apple subscriptions](https://developer.apple.com/app-store/subscriptions/) · [Play subscription lifecycles](https://developer.android.com/google/play/billing/subscriptions)
