# Feed diversity and repetition experiment

Remove ineligible and duplicate items first. Then apply a small diversity rule to an already ranked candidate pool and measure the relevance cost.

## Test one change

Assign by viewer before retrieval. Compare the existing rank with a two-pass creator rule over the same eligible pool. Keep the retrieval model unchanged.

- **Primary measure** · Unique creators among the first ten actually viewed items per assigned session, counting zero for no views. Also report short pages and meaningful saves.
- **Guardrail and rollback** · Monitor hides, blocks, helpful actions and render latency. Fall back to the filtered relevance order if useful actions drop beyond the preset margin.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| feed_candidates | Eligible count and unique-source count |
| feed_impression | Position band, page and repetition flag after visibility |
| feed_feedback | Hide, save or explicit relevant vote |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

A ranked pool has A1, A2, B1, C1 and a hidden D1. Three slots with the two-pass rule yield A1, B1, C1. With B and C unavailable, show A1 and A2 and stop.

## Regression to reproduce

Return a new database ID for a previously seen canonical item on page two. Exclude it. A refresh while the old page loads must not append a stale result or erase blocks.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Instagram** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/instagram). The Instagram topic connects social proximity with ad placement. Keep sponsored inventory labeled and separate from the organic ranking test.

[Google ML guide to re-ranking](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking) · [Google Play user data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en)
