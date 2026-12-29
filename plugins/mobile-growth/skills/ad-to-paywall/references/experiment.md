# Ad to paywall matching experiment

Carry the advertised use case into the first task. Resolve the price and access separately from trusted store state.

## Test one change

Assign by valid campaign entry before the first screen. Compare generic onboarding with one relevant demo while holding traffic source, products and trial terms fixed.

- **Primary measure** · First completed advertised task within 24 hours per assigned campaign entrant. Report first payments at day 14 as a secondary measure.
- **Guardrail and rollback** · Watch invalid routes, misleading promotion reports and drop-off after fallback. Revert if any unsigned parameter changes the billed price or entitlement.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| entry_resolved | Allowlisted campaign family and eligibility reason, never the raw URL |
| demo_started | Template key and attribution timing |
| promised_task_done | First completed output for this intent |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

A video ad promises captions. Of 200 assigned clicks reaching the app, 140 see the demo and 60 export captions. Activation is 30% of entrants. Report missing install handoffs separately.

## Regression to reproduce

Open a trusted link carrying an arbitrary price and an external redirect. Verify both are ignored. Deliver a second valid campaign after editing starts and confirm the editor stays open.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Dicero** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/dicero). Dicero’s public listing concerns ad optimization. Validate the path users actually experience separately from attribution reports.

[Universal Links](https://developer.apple.com/documentation/xcode/supporting-universal-links-in-your-app) · [Android App Links](https://developer.android.com/training/app-links) · [Apple tracking and privacy](https://developer.apple.com/app-store/user-privacy-and-data-use/)
