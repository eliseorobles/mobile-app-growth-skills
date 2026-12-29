# Paywall timing experiment

Test a prompt after a useful result or a deliberate premium action. Resolve entitlement and competing screens first.

## Test one change

Randomize new free accounts before onboarding. Compare the existing prompt with one after a successful preview. Keep price, trial and benefits fixed.

- **Primary measure** · First verified purchasers within 14 days divided by assigned new free accounts. Also show net proceeds per assigned account.
- **Guardrail and rollback** · Track first task completion, repeated prompts and refund requests. Disable the automatic trigger on any confirmed paid-user interception.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| value_visible | Successful output type and surface, once per result |
| paywall_decided | Trigger, skip reason and placement |
| paywall_rendered | Placement and presentation ID only after visibility |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

A preview-first arm gets 21 purchases among 600 assigned users and 180 viewers. The causal comparison uses 21/600 = 3.5%. The 11.7% viewer rate describes a selected subgroup.

## Regression to reproduce

Restore a subscriber while a preview finishes. Replay the callback after rotation. Expect zero sheets. Dismiss as a free account, then tap a locked export. Only that deliberate tap may reopen the sheet.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Hinge** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/hinge). The Hinge listing raises a question about access to ranked matches. Test a transparent export boundary while preserving every free result.

[Apple subscriptions](https://developer.apple.com/app-store/subscriptions/) · [Play subscription lifecycles](https://developer.android.com/google/play/billing/subscriptions)
