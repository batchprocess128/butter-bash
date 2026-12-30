# Publishing Butter Bash

GitHub is the source of truth. Submit changes to `docs/index.html` in a signed pull request. The checks exercise the game in Chromium and WebKit and run Wrangler without credentials.

When the game changes on `main`, GitHub Pages publishes the `docs` directory. **Sync Patchy Grass** waits for the published HTML to match the current release, deploys the same file with the headers in `cloudflare/_headers`, then verifies the game at [butterbash.patchygrass.com](https://butterbash.patchygrass.com/).

To retry or publish a headers-only update, run **Actions → Sync Patchy Grass → Run workflow → main**. To undo a game change, revert it in a pull request. Rerunning an older workflow syncs the current release.

Only `main` can use the `cloudflare` environment. Its `CLOUDFLARE_ACCOUNT_ID` variable and `CLOUDFLARE_API_TOKEN` secret are used only for deployment. Use a separate token with Editor access to the `butter-bash` Worker only. Keep Wrangler pinned in package.json and commit the updated lockfile with version changes.
