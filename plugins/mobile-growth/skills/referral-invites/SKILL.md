---
name: referral-invites
description: "Design referral loops, invite suggestions, permission-safe sharing, link redemption and reward fraud controls. Use for friend suggestions or invite-to-activation drop-off."
---

# Referral invitations

**Who should a user be able to invite?** Suggest only existing, visible collaborators with a reason to join this task. Let the sender choose the recipient and confirm every share.

## Trace the existing path

Trace object permissions, invitation scope, block lists, pending invitations, token expiry and reward issuance. Separate an existing workspace from a user’s private address book. Inspect revocation after sharing.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| Blocked, private, revoked or already invited | Exclude before sorting and validate again on redemption | A stale suggestion can leak membership |
| Visible prior collaborators | Rank by relevant recent shared work with a deterministic tie-break | The reason for a suggestion is explainable |
| No suitable candidate | Offer the system share sheet with a scoped expiring link | The sender chooses the destination without uploading contacts |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Prefer ShareLink or the system activity sheet. Let the user preview the shared content. Avoid address book ingestion and automatic selection.
- **Android** · Use Android Sharesheet with the minimum payload. Grant narrow URI permissions only as needed. Recheck authorization after app-link resolution.

## Deliver

Supply the candidate filter, reason text, link lifetime, permission scope and a transactional redemption test. Never send invitations while auditing.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Monopoly GO** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/monopoly-go). The Monopoly GO listing asks how social interactions are selected. Design invitations where a real participant initiates each action and a recipient may decline.

[SwiftUI ShareLink](https://developer.apple.com/documentation/swiftui/sharelink) · [Android Sharesheet](https://developer.android.com/training/sharing/send) · [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Google Play user data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.
