# CLAUDE.md

Read README.md first.

## Cloud sessions

For Claude Code on the web (claude.ai/code). `scripts/cloud-setup.sh` runs automatically at session start (`pnpm install --frozen-lockfile`).

- Check: `pnpm check` (`tsc --noEmit && next build`), plus `pnpm test` for the node:test suites. Afterwards `git checkout tsconfig.tsbuildinfo`; it is tracked and tsc rewrites it.
- Work on the session's branch and open a PR. Merging to `main` deploys production on Vercel, and pushing `staging` deploys staging, so never push either branch.
- Never run `pnpm deploy:staging`, `pnpm deploy:prod`, `pnpm deploy`, `scripts/deploy.sh`, or the `vercel` CLI.
- No secrets are available or needed: the build works without `.env` values. Keep changes small and site copy in the site's voice.

## Local sessions: re-running a failed production build

On musa's Mac, where the `vercel` CLI is signed in, a session may re-run production with
`vercel redeploy <failed deployment url> --target production --scope atlascodes`, but only when both hold:

- the commit is already merged to `main` (the PR is merged; nothing else is deployed this way), and
- the GitHub build failed for a reason outside the code, such as a network fetch timing out. A red build caused by the
  code is fixed in a new PR.

Everything else above still applies: no pushing `main` or `staging`, no `pnpm deploy*`, no deploying a branch. Say in
the session what was redeployed and why. (musa, 6 Dec 2026, after the 5 Dec font-fetch failure on 951fa6c.)
