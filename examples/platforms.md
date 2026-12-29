# One paywall decision in four mobile stacks

A user taps **Export HD** while a purchase is restoring. The correct outcome in this example is to wait. If the account already owns HD, continue the export once. If the account is free, show the plan sheet when the presenter is idle. Keep a pending payment separate from a free account.

These are integration sketches for the explicit-tap branch of [paywall timing](../plugins/mobile-growth/skills/paywall-timing/SKILL.md). The [tested TypeScript decision](../plugins/mobile-growth/skills/paywall-timing/examples/decision.ts) also handles automatic placement after value. The sketches assume an app-owned entitlement service and a queue of user actions. They contain no store credentials.

## SwiftUI with StoreKit

Keep a single owner for the sheet on the main actor. Resolve StoreKit updates before mapping access. The view binds to the coordinator’s sheet state. Save a stable job ID, never a view reference.

```swift
enum Access { case loading, pending, free, paid }
enum ExportStep { case wait, presentPlans, runExport }

@MainActor
func nextStep(_ access: Access, busy: Bool) -> ExportStep {
    guard !busy else { return .wait }
    switch access {
    case .loading, .pending: return .wait
    case .free: return .presentPlans
    case .paid: return .runExport
    }
}
```

Test a transaction arriving before the sheet dismisses. Re-evaluate after dismissal with the same queued action. Clear it when the user cancels or switches accounts.

## Kotlin with Jetpack Compose and Play Billing

Put the decision in the ViewModel reducer. Reconcile purchase state when the billing connection returns. Expose a stable pending action so recomposition cannot create another export.

```kotlin
enum class Access { LOADING, PENDING, FREE, PAID }
enum class Step { WAIT, PLANS, EXPORT }

fun nextStep(access: Access, busy: Boolean): Step {
    if (busy) return Step.WAIT
    return when (access) {
        Access.LOADING, Access.PENDING -> Step.WAIT
        Access.FREE -> Step.PLANS
        Access.PAID -> Step.EXPORT
    }
}
```

Rotate while the Play UI is open. A pending purchase must yield WAIT even after a second tap. Key the effect to a consumed action ID rather than the current render.

## React Native with TypeScript

Copy the [decision module](../plugins/mobile-growth/skills/paywall-timing/examples/decision.ts) next to your coordinator. Use your SDK’s verified entitlement state. Only the central navigator may open a plan sheet.

```ts
import { decide } from './decision'

export function exportStep(access: Parameters<typeof decide>[0], busy: boolean) {
  if (busy) return 'wait'
  if (access === 'paid') return 'export'
  return decide(access, busy, true, false, false) === 'requested' ? 'plans' : 'wait'
}
```

Test a foreground callback and an SDK listener delivering the same entitlement. Commit the job ID once before executing the side effect.

## Flutter with Dart 3

Own the pending export outside the widget tree. Resolve the store purchase stream in the service layer. Recheck that the UI is mounted before opening a sheet after an await.

```dart
enum Access { loading, pending, free, paid }
enum Step { wait, plans, exportFile }

Step nextStep(Access access, bool busy) {
  if (busy) return Step.wait;
  return switch (access) {
    Access.loading || Access.pending => Step.wait,
    Access.free => Step.plans,
    Access.paid => Step.exportFile,
  };
}
```

Kill and restore the app with a waiting action. Require the same account, the same accessible draft and a fresh entitlement before resuming. On an explicit dismissal, consume the intent so resume cannot reopen the modal.

## Shared acceptance cases

| Access | Presenter | Expected next step |
| --- | --- | --- |
| Restoring | Idle | Wait |
| Payment pending | Idle | Wait with processing state |
| Free | Busy | Wait |
| Free | Idle | Present plans once |
| Paid | Idle | Export once |

Review [StoreKit purchase outcomes](https://developer.apple.com/documentation/storekit/product/purchaseresult) and [Play Billing purchase handling](https://developer.android.com/google/play/billing/integrate) for your platform version. The examples are intentionally independent of any subscription vendor.
