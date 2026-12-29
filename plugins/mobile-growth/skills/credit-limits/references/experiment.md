# Credit limits and top-ups experiment

Keep the draft, explain the exact shortfall and reconcile in-flight work before offering a top-up. Separate purchased balances from recurring allowances.

## Test one change

Randomize accounts on the first confirmed shortfall. Compare the current screen with a preserved draft and a lower-cost job choice. Hold pack sizes constant.

- **Primary measure** · Assigned accounts finishing the blocked task within 24 hours divided by all assigned shortfalls, including free completions.
- **Guardrail and rollback** · Track unresolved reservations, failed-job debits and refunds. Immediately stop new reservations if any duplicate debit is confirmed.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| balance_blocked | Required and available units by bucket, with no prompt content |
| ledger_transition | Server-only job key, units and reserved, settled or released state |
| blocked_job_finished | Original task key and completion route |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

A job needs 8 units. A user has 3 available and 4 held on a prior failed job. Release those 4 once. The corrected shortfall is 1. A 6-unit draft can run without purchasing.

## Regression to reproduce

Send two simultaneous requests for the last 8 units. Only one reservation may commit. Replaying a failure must release the original bucket once, even after a daily allowance reset.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Royal Kingdom** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/royal-kingdom). Royal Kingdom’s listing concerns a move budget. Make a resource limit intelligible before the user spends it.

[Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Google Play Billing integration](https://developer.android.com/google/play/billing/integrate)
