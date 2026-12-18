# OPN Report Kit

A lightweight, dependency-free web tool for filtering, combining and copying neutral Steam report and profile-comment templates.

Steam group: https://steamcommunity.com/groups/OpenPlayNetwork

Selecting **Farming bot** reveals a daily, browser-local queue for Steam profile URLs. Duplicate profiles are merged, their selected report categories are retained, and one consolidated email can be copied at the end of the day for use outside Steam's browser.

The tool separates the single-category Steam profile-report route from individual comment/content reports, while OPN keeps a multi-category evidence record. The report categories include a dedicated **Griefing & match conduct** group for AFK, match abandonment, intentional team damage, team sabotage, utility griefing, deliberate throwing, trolling and vote-kick abuse. They distinguish **smurfing** from **matchmaking-rank manipulation** (including deliberate deranking and artificial boosting). Steam's [Online Conduct Rules](https://store.steampowered.com/online_conduct/) list smurfing under prohibited cheating conduct; Valve's [CS2 game-ban guidance](https://help.steampowered.com/en/faqs/view/4E54-0B96-D0A4-1557) separately names deranking and falsely increasing Skill Group or Counter-Strike Rating as examples of matchmaking-rank manipulation. A second account, a new account, a high K/D, one standout match or a single skill gap alone does not establish either behaviour.

The sharing section provides prepared Steam-comment and Discord messages, direct links for supported services, link copying, and the device's native share menu where available.

`/kudos/` contains **OPN Player Feedback**, an additive generator grouped into Individual, Team and Match families. Each quality uses an ordered six-level scale: top, positive, neutral, completely absent, negative or severely negative. Participation and AFK behaviour are included as a separate quality. The generated comment can optionally invite the player to the OpenPlay Network Steam group.

## Use locally

Open `index.html` directly, or serve the directory with any static web server.

## Languages

Report Kit and Player Feedback (Kudos) support **ES, EN, PT, FR, DE, RU and simplified Chinese (zh-CN)**. The seven circular flag buttons have accessible language names and tooltips; only the flags are visible. The active language is indicated by a ring.

Both pages share the browser-local `opnLanguage` preference. A saved choice takes precedence over the first supported language in `navigator.languages`; unsupported browsers fall back to Spanish. Regional variants map to their base language, and Chinese variants use simplified Chinese. Changing language immediately regenerates reports, comments, sharing messages, category help and the daily bot email while retaining selected categories, ratings, the promotion option and saved profiles. If browser storage is blocked, the selector still works for the current page, but the preference and bot queue cannot persist.

The bot email uses **cs2team@valvesoftware.com**, with the fixed, untranslated subject **boosting report**. Only its body follows the selected language. The tool prepares copyable text; it does not send email or reports.

The canonical and sharing base URL is **https://gofiodesign.eu/OpenPlayNetwork/**; Kudos remains under `/kudos/`.

Translations are stored in `locales/*.json`. Edit those catalogs, then run `node scripts/build-locales.cjs` to regenerate `locales.js`. Source text is used as a stable key; preserve placeholders such as `{name}` and `{date}`. All language data and flag SVGs are bundled locally: no translation service or network request is needed at runtime, including when opening the pages directly from disk.

The translations combine machine-assisted drafts with reviewed interface terms and report wording. Full native-speaker editorial review of every help text and Kudos comment has not been performed.

Run `node tests/locales.test.cjs` to check catalog coverage, interpolation tokens, all report and Kudos fields, the base URL and the fixed bot email details.

For optional browser checks, install `playwright-core` locally and run `node tests/browser-i18n.cjs` from the repository root. Set `OPN_BROWSER_PATH` to a Chromium browser executable (Windows defaults to Edge). The test serves local files through an intercepted test origin, mocks clipboard/sharing, and sends no reports. It checks all seven languages, all categories and rating tiers, selection retention, the daily queue, storage failure, copy feedback and layouts at 360, 768 and 1280 pixels. Screenshots go into the ignored `.qa/` directory. This is test tooling only; the site has no runtime dependencies.

## Publish with GitHub Pages

In the repository settings, open **Pages**, select **Deploy from a branch**, and choose the `main` branch and `/ (root)` folder.


## Steam report routing

The profile-report guide mirrors the player-report choices shown in Steam's current UI: inappropriate avatar, inappropriate profile name, inappropriate/offensive content, spam/harassment, malicious activity (impersonation, item theft/scams, account theft, compromised account, suspicious links), and cheating in a game. When the profile flow permits only one submission, choose the closest single category, include other relevant facts briefly in the description, and retain the complete multi-category evidence record in OPN. Treat this one-submission limit as an observed UI constraint, not a universal technical guarantee.

Comments and posts have a separate content-report route. The comment categories in the tool are OPN's internal classification aid, not official Steam comment-report categories. For AFK, griefing, team damage, throwing and similar match conduct that does not fit a profile category, use the game's in-game reporting route where available rather than misclassifying it as harassment.

## Local report history

Serve over HTTPS. Explicit saves use IndexedDB (opn-reports, version 1), separate from the daily bot queue. Export JSON before clearing browser data. The file contains player identifiers and allegations. No automatic sharing or synchronization is enabled.

Each report has an immutable UUID. SteamID64 is a decimal string, never a JavaScript number. Preserve separate reports for the same player. Never merge by vanity alias. A null steamId64 means unresolved. Aliases can change owners, so check the identity at the time of the incident before manually assigning an ID.

For automatic vanity lookup, serve steam-profile.php alongside index.html with PHP 8 and cURL. Only the alias is posted. The endpoint requests the public Steam Community profile XML. Rate-limit the endpoint on a public server. On static hosting or lookup failure, open the pending entry and paste the numeric SteamID64 or a CSStats player URL. External CSStats navigation is optional.

## Extensión Chrome/Edge 0.4.0

[Descargar ZIP instalable](downloads/OPN-Chrome-0.4.0.zip) · [Archivos y guía de instalación](chrome-extension/README.md).

Incluye el nuevo asistente paso a paso, ficha pública de Steam, enlace a SteamCommunity.rip, reporte conjunto de bots por copia o correo y formulario de mejoras. La web y sus páginas actuales se mantienen. Exporta el JSON antes de actualizar una extensión instalada; sustituye los archivos en su carpeta original para conservar su identidad y sus datos.
