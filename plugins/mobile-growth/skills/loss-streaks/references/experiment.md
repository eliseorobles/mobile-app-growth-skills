# Game loss streak recovery experiment

Offer optional help at a clear break. Keep opponent strength, score and difficulty independent of spend and ad value.

## Test one change

For accounts reaching three real losses on one level, compare a free hint with the unchanged retry screen. Keep score, seed policy, rewards and ad schedule fixed.

- **Primary measure** · Eligible players who voluntarily complete an unassisted attempt within seven days divided by all assigned players. Count practice separately.
- **Guardrail and rollback** · Track exits, repeated failures, unintended purchases and fairness complaints. Roll back if outcome generation depends on ad fill or purchase history.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| attempt_closed | Unique attempt, challenge bucket and verified end reason |
| help_choice | Hint, practice, decline or exit |
| independent_clear | First unassisted completion after eligibility |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

80 players qualify. 30 try a hint, 22 clear in practice and 14 later clear without help. Independent completion is 14/80 = 17.5%. Practice clears do not count.

## Regression to reproduce

Replay the same loss twice and vary the loaded ad price. The streak increments once and the next seeded board remains identical. Declining a hint must restore the normal results screen.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Clash Royale** · Ayo Omolewa’s [written investigation](https://ayoships.com/breakdowns/clash-royale). Omolewa used match histories and a classification heuristic to investigate apparent bots after losses. That association cannot establish intent. Label any practice opponent explicitly.

[Android accessibility](https://developer.android.com/guide/topics/ui/accessibility/principles) · [AdMob interstitial placements](https://support.google.com/admob/answer/6201362?hl=en)
