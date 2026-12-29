# Referral invitations experiment

Suggest only existing, visible collaborators with a reason to join this task. Let the sender choose the recipient and confirm every share.

## Test one change

Compare the standard share sheet with an optional list of existing collaborators after a shared task is created. Keep rewards and invite copy fixed. Randomize by workspace to reduce spillover.

- **Primary measure** · Unique new members completing their first shared action within 14 days per assigned workspace. Resolve duplicate joins once per recipient.
- **Guardrail and rollback** · Track blocks, complaints, expired links, duplicate rewards and private content exposure. Revoke compromised tokens and stop the flow on an authorization failure.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| invite_opened | Surface and eligible candidate count |
| invite_redeemed | Server-side single-use token outcome without the token value |
| shared_action_done | First qualifying action and deduplicated reward status |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

40 assigned workspaces produce 100 links, 20 distinct new members and 12 activated members. Yield is 0.30 activated members per workspace. Counting link opens would reward spam.

## Regression to reproduce

Block the top suggestion after rendering. Attempt a share and try a previously issued link after access is revoked. Check both paths on the server. Race two redemptions and grant at most one reward.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Monopoly GO** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/monopoly-go). The Monopoly GO listing asks how social interactions are selected. Design invitations where a real participant initiates each action and a recipient may decline.

[SwiftUI ShareLink](https://developer.apple.com/documentation/swiftui/sharelink) · [Android Sharesheet](https://developer.android.com/training/sharing/send) · [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Google Play user data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en)
