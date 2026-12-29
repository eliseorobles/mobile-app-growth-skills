# Contributing

Start with a specific user action and the state where a recommendation fails. Small corrections, new edge cases and device-tested examples are welcome.

1. Pick a folder in [the skill catalog](plugins/mobile-growth/skills). Keep the trigger description specific enough to distinguish it from its neighbors.
2. Cite a current platform document for policy claims. Label observed behavior, public reports and proposed experiments separately. Use synthetic inputs. Do not submit paid material, proprietary app code, identifiers or customer screenshots.
3. Add a deterministic example in `examples/decision.ts` and a regression row in [cases.json](tests/cases.json) with a scenario, arguments and expected result. Preserve the ordinary skip or cancellation path.
4. Update the [index](README.md) and [source notes](SOURCES.md) when behavior or provenance changes. Run the local checks below.
5. In the pull request, describe the old outcome, proposed outcome, test evidence, known limits and rollback. Label untested platforms explicitly.

## Local checks

Run from the repository root with Node 24 and Python 3.10 or newer.

```bash
node --test tests/*.test.mjs
python3 tests/check.py
python3 tests/credits_test.py
```

With TypeScript and Claude Code installed you can also check types and plugin packaging.

```bash
tsc --strict --noEmit --target ES2022 --skipLibCheck plugins/mobile-growth/skills/*/examples/*.ts plugins/mobile-growth/integrations/posthog/bridge.ts
claude plugin validate .
claude plugin validate ./plugins/mobile-growth --profile directory
```

A passing test checks the specified behavior. It cannot establish a lift in real users or guarantee app review approval. Contributions must be yours to share under the project’s [MIT license](LICENSE).
