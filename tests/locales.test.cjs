const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const languages = ['en', 'es', 'pt', 'fr', 'de', 'ru', 'zh-CN', 'ja', 'tr'];
const catalogs = vm.runInNewContext(read('locales.js') + '\nopnTranslations');
const keys = Object.keys(catalogs.en).sort();
for (const language of languages) {
  assert.deepEqual(Object.keys(catalogs[language]).sort(), keys);
  assert.equal(JSON.stringify(catalogs[language]), JSON.stringify(JSON.parse(read(`locales/${language}.json`))));
  for (const key of keys) {
    assert(catalogs[language][key]?.trim(), `${language}: ${key}`);
    assert.deepEqual((catalogs[language][key].match(/\{\w+\}/g) || []).sort(), (key.match(/\{\w+\}/g) || []).sort());
  }
}
const report = read('script.js');
const html = read('index.html');
const guideHtml = read('steam-guide/index.html');
const guideScript = read('steam-guide/steam-guide.js');
const reportData = vm.runInNewContext(report.slice(0, report.indexOf('const reportSourceData')) + '\n({templates, categoryHelp})');
const kudos = read('kudos/kudos.js');
const qualities = vm.runInNewContext(kudos.slice(0, kudos.indexOf('const qualitySourceData')) + '\nqualities');
function checkStrings(value) {
  if (typeof value === 'string') assert(Object.hasOwn(catalogs.en, value), `Missing source string: ${value}`);
  else Object.values(value).forEach(checkStrings);
}
checkStrings(reportData);
assert.equal(Object.keys(reportData.templates).length, 28);
const griefingCategories = ['afkInactivity', 'matchAbandonment', 'intentionalTeamDamage', 'teamSabotage', 'utilityGriefing', 'deliberateThrowing', 'trolling', 'voteKickAbuse'];
for (const category of griefingCategories) {
  assert(Object.hasOwn(reportData.templates, category), `Missing template: ${category}`);
  assert(html.includes(`data-category="${category}" data-area="griefing"`), `Missing category button: ${category}`);
}
assert(html.includes('data-filter="griefing"'));

const steamPlayerOptions = [...guideHtml.matchAll(/<option value="((?:They |Their )[^"]+)">/g)].map(match => match[1]);
assert.deepEqual(steamPlayerOptions, ["They have an inappropriate avatar picture", "They have an inappropriate profile name", "They are posting inappropriate or offensive content", "They are spamming, annoying or harassing me", "They are involved in theft, scamming, fraud or other malicious activity", "They are cheating in a game"], "Steam profile report menu, in Steam order");
for (const option of steamPlayerOptions) assert(Object.hasOwn(catalogs.en, option), `Missing Steam player category translation: ${option}`);
const steamCommentOptions = [...guideHtml.matchAll(/<option value="([A-Za-z]+)">/g)].map(match => match[1]);
assert.deepEqual(steamCommentOptions, ['violence', 'harassment', 'sensitive', 'advertising', 'scams', 'childSafety', 'privacy', 'ip', 'other'], "Steam content-report menu ids, English order");
const guideJs = fs.readFileSync(path.join(root, 'steam-guide', 'steam-guide.js'), 'utf8');
const contentReport = Function(`${guideJs.match(/const steamContentReport = \{[\s\S]*?\n\};/)[0]}; ${guideJs.match(/const steamContentOrder = \{[\s\S]*?\n\};/)[0]}; return { steamContentReport, steamContentOrder };`)();
assert.deepEqual(Object.keys(contentReport.steamContentReport).sort(), [...steamCommentOptions].sort());
for (const language of languages) {
  const order = contentReport.steamContentOrder[language];
  assert(order, `Missing Steam content-report order for ${language}`);
  assert.deepEqual([...order].sort(), [...steamCommentOptions].sort(), `${language}: content-report order must list each id once`);
}
for (const [label, description] of Object.values(contentReport.steamContentReport)) {
  assert(Object.hasOwn(catalogs.en, label), `Missing Steam content-report label: ${label}`);
  if (description) assert(Object.hasOwn(catalogs.en, description), `Missing Steam content-report description: ${description}`);
}

const guideStrings = [
  'Steam reporting guide', 'Player profile report', 'One profile, one report',
  'When Steam\'s profile-report flow only allows one submission, choose the single category that best matches the strongest evidence. Briefly mention other relevant observations in the description and keep the full record in OPN. Do not submit duplicate or mass reports.',
  'Open the player\'s profile, select the ... menu, choose Report Player, choose one category, add a brief factual description and submit. For cheating, use the dedicated cheating route.',
  'Open the specific comment or post, use its flag or menu, choose Report, explain the violation with context and submit. The exact control varies by content type.',
  "These are the categories Steam shows today when you report a comment or other content, numbered in the order of Steam's menu for this language.", 'Steam report category',
  "AFK, griefing, team damage or throwing may not fit these profile options; use the game's in-game report route where available rather than labelling them as harassment.",
  'OPN evidence categories', 'OPN evidence area', 'Choose the appropriate Steam reporting route, prepare a report for a player or an individual comment, and document all observed behaviour in OPN.',
  'Evidence status for {name}', 'Evidence level: {status}', 'Confirmed — directly verifiable',
  'Suspected — indicators, not conclusive', 'Set the evidence level separately for every selected category. Use Confirmed only when the specific behaviour is directly verifiable; otherwise choose Suspected.',
  'This describes the evidence available, not a formal finding by Steam.',
  'I would like to report the following farming-bot accounts observed on {date}:'
];
for (const value of guideStrings) assert(Object.hasOwn(catalogs.en, value), `Missing Steam guide translation: ${value}`);


assert.equal(Object.keys(qualities).length, 19);
for (const quality of Object.values(qualities)) {
  checkStrings({ name: quality.name, definition: quality.definition, ratings: quality.ratings });
  assert.deepEqual(Object.keys(quality.ratings).sort(), ['extreme', 'negative', 'neutral', 'positive', 'top', 'zero']);
}
// Combined Kudos comments use an implicit subject, with no repeated personal label.
const explicitSubjects = { en: /\bthe player\b/i, es: /\b(?:el|del|al) jugador\b/i, pt: /\b(?:o|do|ao) jogador\b/i, fr: /\b(?:le|du|au) joueur\b/i, de: /\b(?:der|den|dem|des) Spieler(?:s)?\b/, ru: /(?<!\p{L})игрок(?:а|у|ом)?(?!\p{L})/iu, 'zh-CN': /^(?:这位|这名|该)?玩家/, ja: /^(?:この|その)?プレイヤー(?:は|が)/, tr: /^(?:Bu )?oyuncu\b/i };
for (const language of languages) {
  for (const quality of Object.values(qualities)) for (const rating of Object.values(quality.ratings)) {
    assert(!explicitSubjects[language].test(catalogs[language][rating.comment]), `${language}: repeated explicit subject: ${rating.comment}`);
  }
}
assert(html.includes('value="cs2team@valvesoftware.com"'));
for (const id of ['steamPlayerCategory','steamPlayerDraft','steamCommentCategory','steamCommentDraft']) assert(guideHtml.includes(`id="${id}"`));
assert(guideScript.includes('updateSteamReportGuides'));
// The Steam guide is its own page with its own Open Graph card; the Report Kit links to it.
assert(html.includes('href="steam-guide/"'));
assert(!html.includes('id="steamPlayerCategory"'));
assert(guideHtml.includes('assets/og-guide.png'));
assert(fs.existsSync(path.join(root, 'assets', 'og-guide.png')));
assert(report.includes('renderEvidenceControls'));
assert(report.includes('evidenceStatusByCategory'));
assert(html.includes('evidence-certainty-guide'));
assert(html.includes('value="boosting report"'));
assert(report.includes('https://gofiodesign.eu/OpenPlayNetwork/'));
for (const file of ['index.html', 'script.js', 'kudos/index.html', 'steam-guide/index.html']) assert(!read(file).includes('gofiodesign.github.io'));
for (const language of languages) assert(fs.existsSync(path.join(root, 'assets', 'flags', language + '.svg')));
// Every visible static text node must have a catalog entry, or it stays English in every language.
const staticTextAllowlist = new Set(['OPEN PLAY NETWORK', 'OPN · Open Play Network', 'WhatsApp', 'Telegram', 'Reddit', 'X', 'DISCORD', 'Report Kit', '0 profiles']);
const untranslatedStatic = [];
for (const file of ['index.html', 'kudos/index.html', 'steam-guide/index.html']) {
  const body = read(file).split(/<body[^>]*>/)[1].replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, '');
  for (const [, raw] of body.matchAll(/>([^<]+)</g)) {
    const text = raw.trim().replace(/&amp;/g, '&');
    if (!text || !/\p{L}{2}/u.test(text) || staticTextAllowlist.has(text) || /^[A-Z+!]{2,5}$/.test(text)) continue;
    if (!Object.hasOwn(catalogs.en, text)) untranslatedStatic.push(`${file}: ${text}`);
  }
}
assert.deepEqual(untranslatedStatic, [], 'Static text without a catalog entry');

console.log(`PASS: ${keys.length} strings × ${languages.length} languages; 28 report categories; 19 Kudos qualities × 6 ratings; exact email route and base URL.`);
