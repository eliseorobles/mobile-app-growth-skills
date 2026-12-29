# Home screen widget adoption experiment

Offer a preview after the user repeats a task the widget can shorten. Show what becomes visible on the home screen and how fresh it will be.

## Test one change

Randomize after two successful checks on different days. Compare a contextual preview with passive discovery in Settings. Keep the existing widget identical.

- **Primary measure** · Assigned accounts completing a widget-originated task within 14 days divided by all eligible assigned accounts. For a glance-only widget, use an explicitly measured usability study instead.
- **Guardrail and rollback** · Track dismissals, invalid deep links and stale or exposed values. Disable personal previews immediately if sign-out leaves content behind.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| widget_preview | Placement and snapshot age band |
| pin_outcome | Confirmed, unsupported or unknown according to host |
| widget_action_done | Validated entry point and completion type |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

A timer widget gets 50 setup taps, 22 confirmed pins and 15 completed starts among 250 eligible users. Task adoption is 6%. Unknown pins stay unknown.

## Regression to reproduce

Clear the account while a timeline update is queued. Reopen from the previous widget link. Require a neutral screen and fresh account validation. Test a launcher without pin support.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Duolingo** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/duolingo). The Duolingo listing motivates a question about routines. A shortcut for repeated work is our proposed experiment. The listing does not establish a specific widget prompt.

[WidgetKit](https://developer.apple.com/documentation/widgetkit/creating-a-widget-extension) · [Android app widgets](https://developer.android.com/develop/ui/views/appwidgets)
