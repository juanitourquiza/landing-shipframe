# Deploy — Cloudways (automatic via GitHub Actions)

Every push to `main` builds the static site and syncs it to Cloudways over SSH/rsync.
Workflow: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). You can also trigger it
manually from the **Actions** tab (`workflow_dispatch`).

> The Cloudways **application SSH/SFTP user is jailed** (its home `~/.ssh` is not writable), so
> key-based auth is not available for it. The workflow therefore uses **password auth** via
> `sshpass`, with the password stored as an encrypted GitHub secret.

## One-time setup — GitHub repository secrets

Add these under **Settings → Secrets and variables → Actions**, or with the `gh` CLI:

| Secret                   | Value                           | Example          |
| ------------------------ | ------------------------------- | ---------------- |
| `CLOUDWAYS_SSH_HOST`     | Server public IP                | `159.203.136.40` |
| `CLOUDWAYS_SSH_USER`     | Application SSH/SFTP user       | `shipframe`      |
| `CLOUDWAYS_SSH_PASSWORD` | That user's password            | `••••••••`       |
| `CLOUDWAYS_REMOTE_PATH`  | App web root (relative to home) | `public_html`    |
| `CLOUDWAYS_SSH_PORT`     | SSH port (optional)             | `22`             |

```bash
gh secret set CLOUDWAYS_SSH_HOST     --repo juanitourquiza/landing-shipframe --body "159.203.136.40"
gh secret set CLOUDWAYS_SSH_USER     --repo juanitourquiza/landing-shipframe --body "shipframe"
gh secret set CLOUDWAYS_REMOTE_PATH  --repo juanitourquiza/landing-shipframe --body "public_html"
gh secret set CLOUDWAYS_SSH_PORT     --repo juanitourquiza/landing-shipframe --body "22"
gh secret set CLOUDWAYS_SSH_PASSWORD --repo juanitourquiza/landing-shipframe   # prompts, paste the password
```

> **Security:** the password lives only in GitHub's encrypted secrets and is masked in logs.
> If you rotate it in Cloudways, update the `CLOUDWAYS_SSH_PASSWORD` secret to match.
> For fully keyless CI, add an SSH key at the Cloudways **Master** user level instead and switch
> the deploy step back to key auth.

## How it works

1. `npm ci` → `npm run build` produces `dist/landing-shipframe/browser/`.
2. A preflight SSH step checks that the deploy user can write inside `en/` and `es/`. rsync needs to create temporary files inside each destination directory, so a locale directory owned by another account blocks the whole deploy. The preflight tries, in order: `chmod` when the deploy user owns the directory, passwordless `sudo` when available, an atomic `renameat2(RENAME_EXCHANGE)` swap with a fresh directory the deploy user owns, and finally an in-place `index.html` update when only the file is writable. The swap only needs write access to the parent (`public_html`) and leaves the previous content at a hidden `.deploy-old-<dir>-<timestamp>` path, which is excluded from future rsync runs and can be removed later as the master user. The swap is tried before the in-place update because `es/` now contains nested guide pages (`es/quickstart/`, `es/agents/`, `es/compare/`) that rsync cannot create inside an unwritable directory; the in-place fallback only refreshes `es/index.html`, so the locale sync fails loudly until ownership is fixed. If none applies, the step fails with the exact ownership it found.
3. The site root (including the hidden `.htaccess`) is synced with:
   ```
   rsync -rlvz --delete --exclude='.well-known' --exclude='/.deploy-old-*' \
     --exclude='/.deploy-quarantine' --exclude='/en/' --exclude='/es/' \
     -e "sshpass -e ssh -o PreferredAuthentications=password -o PubkeyAuthentication=no" \
     dist/landing-shipframe/browser/ user@host:public_html/
   ```
   `--delete` keeps the web root clean; `.well-known` is preserved for SSL/ACME, and deploy backups under `.deploy-*` are protected. English guide pages (`quickstart/`, `agents/`, `compare/`) are ordinary top-level directories and ship with this root sync. `en/` and `es/` (including `es/quickstart/`, `es/agents/`, `es/compare/`) are synced separately: normal rsync when writable, or `--inplace` (without `--delete`) when only the prerendered HTML can be replaced.
4. A production smoke check requires `/`, `/es/`, every guide page (`/quickstart/`, `/agents/`, `/compare/` and their `/es/` versions), and `/llms.txt` to return `200`, confirms `llms.txt` publishes the expected current version, and fetches every local JS/CSS asset referenced by `/` and `/es/` to require `200`. A failed route, stale version, or missing asset fails the deployment workflow.

Pull requests run `npm ci`, `npm test -- --watch=false`, `npm run build`, and verify every prerendered English/Spanish route (home and guide pages, each with its own canonical URL) plus the versioned `llms.txt` artifact before merge.

## Cloudways notes (important)

- Cloudways serves static files through **nginx**, so an Apache `.htaccess` in the web root is
  **ignored**. The bundled `.htaccess` is kept for portability (Apache hosts) but has no effect here.
- **Force HTTPS:** enable it in the Cloudways console — **Application → SSL Certificate →
  "Force HTTPS Redirection"**. (The `.htaccess` HTTPS rule does not apply under nginx.)
- **Canonical routes:** English is served at `/`; Spanish is served at `/es/`; legacy `/en` redirects to `/`.
- Security headers / custom cache rules from `.htaccess` won't apply; nginx already sends
  long-lived caching for hashed assets. Add nginx-level rules via Cloudways if you need the headers.
- The application SSH user must be able to write inside `en/` and `es/`. Manual uploads made with
  a different account (for example the Cloudways master user or root) can leave those directories
  owned by `master_*`, which the application user cannot fix. The preflight can still update an
  existing writable `index.html` in place, but new locale assets require correcting ownership as
  the Cloudways master user (or via the Cloudways panel).

## Manual deploy (no CI)

```bash
npm run build
# with an SSH key on your machine, or type the password when prompted:
rsync -rlvz --delete dist/landing-shipframe/browser/ shipframe@159.203.136.40:public_html/
```

## First run

1. Add the secrets above.
2. Push to `main` (or run the workflow manually from the Actions tab).
3. Watch it under **Actions → Deploy to Cloudways**; the smoke step confirms production `200`s.
