@AGENTS.md

## Claude-specific instructions

- Verification workflow: install `playwright-core` and keep the check scripts in the session scratchpad (they don't persist between sessions, rewrite as needed).
- Verification workflow, round 3 (28 Sep): re-running the checks against the live URL was blocked once by the permission classifier; the local runs plus a curl content check confirmed the deploy.
