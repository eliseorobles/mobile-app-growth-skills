# Research and attribution

Eliseo Robles created and maintains Mobile App Growth Skills. The decision tables, code examples, synthetic cohorts and regression cases in this repository are original project work. The [MIT license](LICENSE) covers this repository’s original content. Linked research, reports, app names and external projects retain their respective rights.

## Public projects consulted

| Project | What informed this implementation | Where to check the result |
| --- | --- | --- |
| [App Growth Design](https://github.com/bixxter/app-growth-design) by bixxter, based on [Tim Gabe’s videos](https://www.youtube.com/@TimGabe) · [MIT](https://github.com/bixxter/app-growth-design/blob/main/LICENSE) | Timing a prompt around a useful outcome, repeated use and the reason someone might share | [Paywall timing](plugins/mobile-growth/skills/paywall-timing/SKILL.md), [returning users](plugins/mobile-growth/skills/returning-users/SKILL.md), [referrals](plugins/mobile-growth/skills/referral-invites/SKILL.md) |
| [Subscription Skills](https://github.com/theoutlines/subscription-skills) by Ivan Polushin · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) for original analysis, with [separate third-party terms](https://github.com/theoutlines/subscription-skills/blob/main/NOTICE.md) | Separating per-view and per-install metrics, checking offer disclosures, applying credits after failure | [Cohort replay](examples/README.md), [pricing](plugins/mobile-growth/skills/subscription-pricing/SKILL.md), [credit ledger](examples/credits.py) |
| [Marketing Skills](https://github.com/coreyhaines31/marketingskills) by Corey Haines · [MIT](https://github.com/coreyhaines31/marketingskills/blob/main/LICENSE) | Separating upgrade prompts, cancellation, payment failures and test design | [Checkout recovery](plugins/mobile-growth/skills/checkout-recovery/SKILL.md), [experiment template](plugins/mobile-growth/skills/checkout-recovery/references/experiment.md) |

The upstream material supplied ideas and questions. This project implements them independently with mobile-specific state transitions and examples. No upstream skill files, report tables, screenshots or proprietary snippets are bundled. The projects and app developers have not endorsed this work.

## Reading public app teardowns

[Ayo Omolewa’s public archive](https://ayoships.com/work) was consulted on December 29, 2026. A report about one app build or one observed group does not demonstrate causation, intent or current behavior in every region. The synthetic examples below are design proposals. No claim of independent binary analysis is made.

### What can a loss streak tell us?

In the [Clash Royale investigation](https://ayoships.com/breakdowns/clash-royale), Omolewa compared match records and used a proxy to classify opponents. He reported more apparent bot matches after losses. Classification errors, player experience and differences in matchmaking can all affect that association.

**Our design test** · With the same level and attempt history, vary account spend and ad inventory. The challenge should stay fixed. Let the player explicitly choose a labeled practice match. [Run the loss-streak examples](plugins/mobile-growth/skills/loss-streaks/examples/decision.ts).

### Can ad inventory change a game outcome?

In the [Block Blast investigation](https://ayoships.com/breakdowns/block-blast), Omolewa described a configuration-dependent link between rewarded ad values and piece selection. A discovered condition and an observed firing rate answer different questions. The article cannot tell us how frequently every player encountered the behavior.

**Our design test** · Keep the game state out of the ad auction and keep ad bids out of the board generator. Expire a presentation opportunity when a player begins the next task. [Inspect the ad decision](plugins/mobile-growth/skills/ad-frequency/examples/decision.ts).

### Other public research leads

These links identify topics from public listings. They are prompts for investigation. They do not document the mechanics of our proposed implementations.

| Public topic | Question to test in your own app |
| --- | --- |
| [Hinge](https://ayoships.com/work/hinge) and [Subway Surfers](https://ayoships.com/work/subway-surfers) | Is the user paying for a clearly identified capability? Can they see the alternatives? |
| [Duolingo](https://ayoships.com/work/duolingo) | Does a reminder lead to repeated useful work, or only an app open? |
| [Instagram](https://ayoships.com/work/instagram) and [TikTok](https://ayoships.com/work/tiktok) | Can a diversity rule improve useful discovery without a new model? |
| [Royal Kingdom](https://ayoships.com/work/royal-kingdom) and [Candy Crush](https://ayoships.com/work/candy-crush) | Can the user see a finite resource before they commit to a task? |
| [Matchington Mansion](https://ayoships.com/work/matchington-mansion) and [Monopoly GO](https://ayoships.com/work/monopoly-go) | Does spending affect difficulty? Can a person decline a social action? |
| [Dicero](https://ayoships.com/work/dicero) and [Black Friday](https://ayoships.com/work/black-friday) | Are paid conversions reconciled to real charges? Does every advertised offer exist? |

## Source hierarchy

1. Check current [Apple review rules](https://developer.apple.com/app-store/review/guidelines/), [Google Play subscriptions](https://support.google.com/googleplay/android-developer/answer/9900533?hl=en) and [Play user data rules](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en) for the target platform, audience, region and date. Use the native documentation linked from each skill.
2. Verify actual behavior with the app’s current source, product configuration, test accounts and sandbox events. The [RevenueCat Meta mapping](https://www.revenuecat.com/docs/integrations/attribution/meta-ads) only applies to that integration and can be configured.
3. Treat public examples as hypotheses. Use a preregistered measurement plan before making a performance claim.
4. Check [Claude Code’s marketplace documentation](https://code.claude.com/docs/en/plugin-marketplaces) and [skill format](https://code.claude.com/docs/en/skills) before changing packaging.
