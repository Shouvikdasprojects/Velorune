# Velorune v1.0.0 — 100% Free Deployment Guide

Everything for **Velorune** runs on free tiers (no paid VPS required):
- **GitHub Free** — Source code, CI builds (Actions), Releases (APK/TV/Desktop/iOS), Website & Web Player (GitHub Pages)
- **Cloudflare Workers Free + D1 (SQLite)** — Usage Analytics API, Lossless Addon API, and Remote Config (replaces the old paid VPS)

---

## 1. GitHub Repository & Secrets

Create the repo at `https://github.com/Shouvikdasprojects/Velorune` and push this folder:

```bash
cd C:\Projects\Velorune
git init -b main
git add .
git commit -m "Velorune v1.0.0 initial rebrand"
git remote add origin https://github.com/Shouvikdasprojects/Velorune.git
git push -u origin main
```

In **GitHub → Settings → Pages**, set **Source** to **GitHub Actions**.

---

## 2. Generate Your Own Signing Keys (Local, Free)

### Android Release Keystore
```bash
keytool -genkeypair -v -keystore velorune-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias velorune
```
Then add these **Repository Secrets** in `Settings → Secrets and variables → Actions`:
- `OPENTUNE_KEYSTORE_BASE64` *(base64 of `velorune-release.jks` — or we'll rename secret names in workflows next)*
- `OPENTUNE_KEYSTORE_PASSWORD`
- `OPENTUNE_KEY_ALIAS` (`velorune`)
- `OPENTUNE_KEY_PASSWORD`

### Desktop Update Signing Key
Run `bash scripts/release/new-desktop-update-key.sh` so updates are signed with Velorune's own key instead of the old one.

---

## 3. Cloudflare Free Setup (Usage API + D1 Database)

1. Sign in to [Cloudflare](https://dash.cloudflare.com) (Free plan).
2. Create the D1 database:
   ```bash
   cd usage-api
   npx wrangler d1 create velorune-usage
   ```
3. Copy the printed `database_id` into `usage-api/wrangler.jsonc` (replace `REPLACE_WITH_YOUR_D1_DATABASE_ID`).
4. Apply the schema & deploy:
   ```bash
   npx wrangler d1 execute velorune-usage --remote --file=schema.sql
   npx wrangler deploy
   ```
5. Put your deployed Worker URL inside `site/usage-config.json`.
6. Add these GitHub Secrets:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
   - `USAGE_ADMIN_USERNAME`
   - `USAGE_ADMIN_PASSWORD` *(16+ characters)*

---

## 4. Optional Free Integrations

- **Last.fm Scrobbling:** Register **Velorune** at https://www.last.fm/api/account/create and add `LASTFM_API_KEY` + `LASTFM_API_SECRET` as GitHub Secrets.
- **Discord Presence:** Create **Velorune** at https://discord.com/developers/applications and add `DISCORD_APP_ID` as a GitHub Repository Variable.
- **Discord Invite:** Leave blank for now (*Coming soon*). When ready, add your invite link to `RemoteConfig.kt` or publish it from the Remote Config dashboard.

---

## 5. Free Remote Config (No VPS Needed)

Instead of paying for a Hostinger VPS, you can host the signed ES256 config directly on Cloudflare Workers Free + D1 (storing the ES256 private signing key as a Cloudflare Worker Secret with `wrangler secret put CONFIG_PRIVATE_KEY`) — or store `app-config.json` in this repo and auto-sign it via GitHub Actions to GitHub Pages.
