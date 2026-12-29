<img src="plugins/mobile-growth/.claude-plugin/icon.png" alt="" width="84" align="right">

# Mobile App Growth Skills for Claude Code

**15 open-source skills for iOS and Android** to help you decide when to show a paywall, recover interrupted purchases, keep users coming back and measure the revenue that follows. Each skill includes a decision table, tested TypeScript example, experiment plan and a failure case to reproduce.

**Already using PostHog?** [Reuse your SDK and event names](plugins/mobile-growth/integrations/posthog/README.md) to analyze funnels, retention and experiments across all 15 skills.

Created by [Eliseo Robles](https://github.com/eliseorobles) · [MIT](LICENSE) · [SwiftUI, Kotlin, React Native and Flutter examples](examples/platforms.md) · [Research notes](SOURCES.md)

## Install in Claude Code

```text
/plugin install mobile-growth --marketplace eliseorobles/mobile-app-growth-skills
```

For the two-step installation, use these commands in Claude Code.

```text
/plugin marketplace add eliseorobles/mobile-app-growth-skills
/plugin install mobile-growth@mobile-app-growth-skills
```

Open a fresh session in your app repository. The plugin adds no hooks, background jobs, analytics SDKs or MCP servers. There is no separate subscription for these skills. You need your own Claude Code access.

## Use PostHog with Claude Code

```text
/mobile-growth:meta-trial-quality Match our existing PostHog events to trial starts, qualified trials and verified first payments. Compare mature cohorts by acquisition source. Give me the query and flag any missing data.
```

The plugin can inspect local SDK configuration without reading environment files or sending events. With authorized PostHog MCP access, Claude can check aggregate results. Without a connection, it can prepare the query offline. No additional client or API key is required to use the local tools.

[PostHog setup guide](plugins/mobile-growth/integrations/posthog/README.md) · [15 measurement plans](plugins/mobile-growth/integrations/posthog/plans.json) · [TypeScript adapter](plugins/mobile-growth/integrations/posthog/bridge.ts)

## Try a checkout audit

```text
/mobile-growth:checkout-recovery A customer closes checkout, then sees another paywall on resume. Trace the callbacks in this repo, identify the first wrong transition and write a failing test before changing code.
```

A useful audit distinguishes four cases that can look identical in a funnel.

| What happened | Correct next step | What to test |
| --- | --- | --- |
| The user closed the sheet | Return to the saved task | Foregrounding never reopens the sheet automatically |
| Payment is pending | Show processing and reconcile | A second tap cannot start another charge |
| The store reported a failure | Show an explicit retry | A retry keeps the draft |
| Access was verified | Continue once | Redelivered callbacks cannot grant twice |

[Read the skill](plugins/mobile-growth/skills/checkout-recovery/SKILL.md) · [Inspect the function](plugins/mobile-growth/skills/checkout-recovery/examples/decision.ts) · [See the measurement plan](plugins/mobile-growth/skills/checkout-recovery/references/experiment.md)

## Which skill should I use?

### Subscriptions and monetization

| Question | Claude Code command |
| --- | --- |
| [When should I show a paywall after onboarding?](plugins/mobile-growth/skills/paywall-timing/SKILL.md) | `/mobile-growth:paywall-timing` |
| [What happens after someone cancels checkout?](plugins/mobile-growth/skills/checkout-recovery/SKILL.md) | `/mobile-growth:checkout-recovery` |
| [Who qualifies for a trial or returning-subscriber offer?](plugins/mobile-growth/skills/subscription-pricing/SKILL.md) | `/mobile-growth:subscription-pricing` |
| [How do I match an ad promise to an in-app offer?](plugins/mobile-growth/skills/ad-to-paywall/SKILL.md) | `/mobile-growth:ad-to-paywall` |
| [How do I handle exhausted credits and failed AI jobs?](plugins/mobile-growth/skills/credit-limits/SKILL.md) | `/mobile-growth:credit-limits` |

### Retention and engagement

| Question | Claude Code command |
| --- | --- |
| [What should a returning user see after weeks away?](plugins/mobile-growth/skills/returning-users/SKILL.md) | `/mobile-growth:returning-users` |
| [How can users restore disabled reminders?](plugins/mobile-growth/skills/notification-recovery/SKILL.md) | `/mobile-growth:notification-recovery` |
| [When is a home screen widget useful?](plugins/mobile-growth/skills/widget-adoption/SKILL.md) | `/mobile-growth:widget-adoption` |
| [How can I reduce repeated feed items across pages?](plugins/mobile-growth/skills/feed-diversity/SKILL.md) | `/mobile-growth:feed-diversity` |
| [How do I offer help after a losing streak?](plugins/mobile-growth/skills/loss-streaks/SKILL.md) | `/mobile-growth:loss-streaks` |

### Mobile ads, referrals and personalization

| Question | Claude Code command |
| --- | --- |
| [Why do Meta trials fail to turn into paid subscribers?](plugins/mobile-growth/skills/meta-trial-quality/SKILL.md) | `/mobile-growth:meta-trial-quality` |
| [How many interstitial ads can I show without harming retention?](plugins/mobile-growth/skills/ad-frequency/SKILL.md) | `/mobile-growth:ad-frequency` |
| [When should I ask for an App Store or Google Play review?](plugins/mobile-growth/skills/review-prompts/SKILL.md) | `/mobile-growth:review-prompts` |
| [How do I suggest collaborators without uploading contacts?](plugins/mobile-growth/skills/referral-invites/SKILL.md) | `/mobile-growth:referral-invites` |
| [When should simple rules replace an ML model?](plugins/mobile-growth/skills/rules-vs-ml/SKILL.md) | `/mobile-growth:rules-vs-ml` |

## Can paywall conversion double while revenue falls?

Yes. In the [runnable SQLite example](examples/README.md), a changed onboarding flow sends fewer people to the paywall. Measuring only those who see it changes the denominator.

| Synthetic cohort | Assigned accounts | Paywall viewers | Payers | Viewer conversion | Net proceeds per assigned account |
| --- | ---: | ---: | ---: | ---: | ---: |
| Control | 3 | 2 | 1 | 50% | $3.00 |
| Preview | 3 | 1 | 1 | 100% | $2.00 |

Both variants convert one in three assigned accounts. The second also has a partial refund. Use this tiny dataset to check the arithmetic before running a real experiment.

## Run locally

```bash
git clone https://github.com/eliseorobles/mobile-app-growth-skills.git
cd mobile-app-growth-skills
claude --plugin-dir ./plugins/mobile-growth
```

To use only one skill, copy its entire folder from [the catalog](plugins/mobile-growth/skills) into your project’s `.claude/skills/` directory. A directly installed skill uses its short name, such as `/paywall-timing`. For the optional offline PostHog tools, keep a checkout of the repository or use the complete plugin. Avoid installing both copies in the same project.

### Tests

Run these from the repository root with Node 24 and Python 3.10 or newer. No package install is needed.

```bash
node --test tests/*.test.mjs
python3 tests/check.py
python3 tests/credits_test.py
```

Tests cover PostHog consent and event mapping, decision functions, catalog consistency, local documentation links, cohort arithmetic and a [two-device race for the last eight credits](examples/credits.py). They do not predict revenue lift or replace device testing and store review.

## Scope and sources

The skills work with existing app code or a described design. They provide decision logic and experiments. Your application owns purchase verification, identity, consent, platform integration and rollout. Check current policies before shipping.

[Sources and attribution](SOURCES.md) · [Contribution guide](CONTRIBUTING.md) · [Report a reproducible issue](https://github.com/eliseorobles/mobile-app-growth-skills/issues)
