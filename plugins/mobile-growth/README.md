# Mobile Growth for Claude Code

Fifteen skills help Claude Code review mobile paywalls, handle interrupted purchases, design retention experiments and audit attribution in iOS and Android projects. No API keys, analytics connection or external services are required.

Install in Claude Code with the following command.

```text
/plugin install mobile-growth --marketplace eliseorobles/mobile-app-growth-skills
```

From the repository root, run `claude --plugin-dir ./plugins/mobile-growth`. Try the following in a Claude Code session.

```text
/mobile-growth:checkout-recovery Trace a pending store purchase across app restart. Give me a test before changing code.
```

Already using PostHog? The [optional PostHog integration](integrations/posthog/README.md) maps your existing instrumentation, prepares aggregate queries and supports feature flag experiments. Apps without PostHog use the same commands.

Each skill includes an experiment, a synthetic example and a TypeScript decision function. Use the app’s existing architecture for any implementation. The plugin has no hooks or background services.

[Full command index and installation](https://github.com/eliseorobles/mobile-app-growth-skills#readme) · [Sources and attribution](https://github.com/eliseorobles/mobile-app-growth-skills/blob/main/SOURCES.md)

Created by Eliseo Robles. MIT licensed.
