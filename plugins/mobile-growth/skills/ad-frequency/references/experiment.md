# Mobile ad frequency experiment

Compare conservative caps at predictable breaks using assigned users as the denominator. Keep task outcomes independent of bids and inventory.

## Test one change

Compare no interstitial with at most one per session after a completed level. Assign by account before the first opportunity. Keep the underlying task and rewarded path identical.

- **Primary measure** · Seven-day total net ad and purchase proceeds per assigned account. Include zero-impression accounts and avoid double-counting rewarded revenue.
- **Guardrail and rollback** · Track day-seven return rate, abrupt exits, accidental-click reports and frame stalls. Revert if retention crosses the agreed harm margin or an ad interrupts a task.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| ad_opportunity | Break type and suppression reason |
| ad_impression | Deduplicated SDK impression and format |
| next_task_started | Next eligible task within session |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

A cap produces $90 from ads and $130 from purchases across 1,000 accounts. Control generates $230 from purchases alone. The cap loses $0.01 per assigned account despite the new ad revenue.

## Regression to reproduce

Delay the load until after the next level begins. The stale token must fail. Replay with a higher bid and confirm the same level, failure probability and decision.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Block Blast** · Ayo Omolewa’s [written investigation](https://ayoships.com/breakdowns/block-blast). Omolewa describes a game rule tied to ad value in a particular build. Make the separation testable by removing bid inputs from gameplay and verifying identical seeded replays.

[AdMob interstitial placements](https://support.google.com/admob/answer/6201362?hl=en) · [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
