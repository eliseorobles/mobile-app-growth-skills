# Checkout recovery experiment

Keep the task intact. A dismissal, store cancellation, pending transaction and verified payment need separate outcomes.

## Test one change

Among accounts that close their first checkout without a pending payment, compare the normal return with a saved draft and a passive plan link. Keep discounts unchanged.

- **Primary measure** · Accounts with a verified first payment within seven days of the first exit divided by all assigned exiters.
- **Guardrail and rollback** · Watch double charges, lost drafts and support visits. Revert if any known pending transaction reaches the retry CTA.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| checkout_exit | Normalized outcome and attempt key |
| access_confirmed | Unique verified store transaction reference in the internal ledger only |
| task_resumed | Continuation key and restore outcome |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

Out of 120 exits, 20 were pending and 10 were errors. Of the remaining 90 eligible dismissals, nine later paid. Recovery is 10%. A delayed payment from a pending attempt belongs to another cohort.

## Regression to reproduce

Start a pending purchase, kill the app, then deliver the same verified transaction twice. Expect one grant, at most one continuation and no discount. Turn renewal off while still paid and confirm access remains.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Black Friday** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/black-friday). The public Black Friday topic concerns discount presentation. Preserve a real comparison price and avoid countdowns that restart on dismissal.

[StoreKit purchase results](https://developer.apple.com/documentation/storekit/product/purchaseresult) · [Google Play Billing integration](https://developer.android.com/google/play/billing/integrate) · [Google Play subscription policy](https://support.google.com/googleplay/android-developer/answer/9900533?hl=en)
