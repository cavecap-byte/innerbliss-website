# Working with agents on this site

Follow the [folder rules](../AGENTS.md#standard-folder-rules). New requests arrive in `input/`. Use `active/` for work in progress. Keep source photography and business records outside the public storefront. Update the [current links](../output/README.md) when deliverables change. Move valuable superseded material to `archive/` and keep recovery copies in `archive/backups/`.

## Starting a session

1. Read `AGENTS.md` and the newest local session log, if available. Check dates before using historical logs from GitHub.
2. Run `node scripts/verify.mjs --no-browser`. If the baseline is already red, say so before adding work on top.
3. Restate the task in one sentence and the files you expect to touch. If that sentence is hard to write, the task is not clear enough yet.

## During

- One logical change per commit. The message says what changed and why, in sentence case, imperative, no period.
- When a check fails, fix the cause. Loosening a rule to go green is a decision, not a fix: record it.
- Anything the owner has not confirmed stays marked. The placeholder mechanism is in `AGENTS.md`; never remove it to make a page look finished.
- Ask early when a fact is missing. Guessing costs more than a question.

## Ending

1. Run `node scripts/verify.mjs`. Local hooks may run the fast checks separately.
2. `logs/session-YYYY-MM-DD.md`: input, done, decisions, open, next.
3. `AGENTS.md`: status, decisions, open items. Keep it readable in two minutes.
4. If the work is live, say the URL and what to check on it.

## Git and deploys

- Obtain separate approval for a release. GitHub is public and pushing to `main` deploys. Follow the [release procedure](deploy.md).
- Work that is not ready goes on a branch, or stays uncommitted with a note in the log.
- Never force push. If the branch diverged, merge or rebase deliberately and explain it.
- A deploy is not verified until you have fetched the production URL and seen the change.

## Permissions

Treat `.claude/settings.json` as local unless explicitly reviewed for sharing. Use stable, project-level permissions only. `.claude/settings.local.json` is personal and should be gitignored. Both grow one-off entries over time, and pasted tokens end up in them. Review unexpected entries with the local permissions audit tool if installed.

## Extending the setup

- New page or route: add it to `pages` in `site.config.json`, otherwise the browser sweep ignores it.
- New copy rule: add it to `copyRules`, with a message that says what to write instead.
- New repeatable routine: add it to `.claude/commands/`, keep it short, make it end in a verifiable result.
- Do not fork the scripts per project unless the project genuinely differs. Change the config first.
