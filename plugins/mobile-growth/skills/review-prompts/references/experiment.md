# App Store and Google Play review prompts experiment

Request a native review at a neutral pause after meaningful use. Keep support open to everyone and remove sentiment screening.

## Test one change

Assign eligible accounts to a quiet milestone request or no automatic prompt. Maintain the same permanent support path. Do not collect users’ ratings through a custom dialog.

- **Primary measure** · Next-task completion per assigned account in 24 hours. Use aggregate store rating volume only as a directional secondary indicator without individual attribution.
- **Guardrail and rollback** · Monitor interruptions, repeated requests and support reachability. Revert on any sentiment-based routing, reward for rating or blocked task.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| review_eligible | Neutral use milestone and local cooldown |
| review_api_requested | Attempt only, no assumed impression or star count |
| next_task_finished | Completion outcome independent of rating |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

There are 500 eligible users and 100 API calls. The observed request rate is 20%. Neither impressions nor submitted reviews can be derived from these two counts.

## Regression to reproduce

Make the review API a no-op. The editor must remain usable. Stub satisfaction at both extremes in legacy tests and prove neither path changes review eligibility or access to support.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Tinder** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/tinder). The Tinder topic concerns ranking photos. Use it as a counterexample to scoring people for review eligibility. No claim about Tinder’s review prompts is implied.

[Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [StoreKit review requests](https://developer.apple.com/documentation/storekit/requesting-app-store-reviews) · [Google Play In-App Review](https://developer.android.com/guide/playcore/in-app-review)
