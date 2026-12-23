# Deploy — DigitalOcean droplet (automatic via GitHub Actions)

Every push to `main` builds the static site and publishes it to the droplet that serves
`shipframe.hackeruna.com`. Workflow: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
You can also run it manually from the **Actions** tab (`workflow_dispatch`).

The server itself (Caddy, TLS, firewall, backups) is documented in the `ng-hackeruna` repository,
in `DEPLOY.md` and `deploy/caddy/sites/shipframe.caddy`.

## GitHub repository secrets

| Secret               | Value                                                  |
| -------------------- | ------------------------------------------------------ |
| `DEPLOY_HOST`        | Droplet public IP                                      |
| `DEPLOY_USER`        | `deploy-shipframe`                                     |
| `DEPLOY_SSH_KEY`     | Private ed25519 key, used only by this repository      |
| `DEPLOY_KNOWN_HOSTS` | The droplet's host key, so the connection is not blind |

`deploy-shipframe` has no sudo and no Docker access, and can only write to `/srv/shipframe/web`.

## How it works

1. `npm ci` → `npm run build` produces `dist/landing-shipframe/browser/`, and every route is checked.
2. The build is uploaded to `/srv/shipframe/web/releases/<commit>`, next to the live version.
3. [`scripts/activate-release.sh`](scripts/activate-release.sh) switches the `current` symlink
   atomically, so visitors never see a half-uploaded site. The last five releases are kept.
4. The smoke check requires every route to return `200`, `llms.txt` to publish the expected
   version, and every local JS/CSS asset used by `/` and `/es/` to exist.
5. If the smoke check fails, the previous release is restored automatically.

## Manual rollback

```bash
ssh -i KEY deploy-shipframe@HOST 'bash -s -- rollback' < scripts/activate-release.sh
```

## Notes

- HTTPS, the `/en` → `/` redirect, security headers and caching are handled by Caddy. The bundled
  `.htaccess` is only for Apache hosts and is not uploaded.
- The site ran on Cloudways until 2026-12-23. The old `CLOUDWAYS_*` secrets are no longer used.
