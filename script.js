const groupUrl = "https://steamcommunity.com/groups/OpenPlayNetwork";
const siteUrl = "https://gofiodesign.eu/OpenPlayNetwork/";
const shareTitle = "OPN Report Kit";
function steamShareMessage() { return t("Useful community tool: OPN Report Kit helps players create clear, neutral Steam reports by combining only the behaviours they observed. It also includes a daily farming-bot report list.") + ' ' + siteUrl; }
function discordShareMessage() { return t("OPN Report Kit — a free community tool for creating clear, neutral Steam reports. Select and combine observed behaviours, copy the report text, and keep a daily farming-bot list.") + ' ' + siteUrl; }

const templates = {
  wallhack: {
    report:
      "Suspected wallhack: the player repeatedly appeared to track opponents through walls and reacted to positions without clear visual or audible information.",
    comment:
      "Suspicious awareness and possible wall tracking observed.",
  },
  aimhack: {
    report:
      "Suspected aim assistance: the player showed repeated unnatural target snaps and unusually precise reactions across multiple encounters.",
    comment:
      "Possible aim assistance observed.",
  },
  softAim: {
    report:
      "Suspected low-FOV or soft aim assistance: the crosshair made repeated subtle corrections toward targets, producing unusually consistent precision without obvious full snaps.",
    comment:
      "Possible soft aim or low-FOV aim assistance observed.",
  },
  triggerbot: {
    report:
      "Suspected triggerbot: shots repeatedly fired at the exact moment an opponent crossed the player's crosshair, with reaction timing that appeared automated.",
    comment:
      "Possible automated trigger behaviour observed.",
  },
  radarHack: {
    report:
      "Suspected radar assistance: the player repeatedly reacted to unseen opponents and repositioned around their locations without clear visual or audible information.",
    comment:
      "Possible radar assistance observed.",
  },
  noRecoil: {
    report:
      "Suspected recoil or spray-control script: repeated weapon sprays showed absent or unnaturally consistent recoil correction.",
    comment:
      "Possible recoil or spray-control automation observed.",
  },
  bhopScript: {
    report:
      "Suspected bunny-hop script: the player sustained repeated, precisely timed jumps and movement that appeared automated.",
    comment:
      "Possible bunny-hop automation observed.",
  },
  antiAim: {
    report:
      "Suspected anti-aim or spinbot: the player's model, orientation or movement displayed repeated unnatural spinning or false-angle behaviour.",
    comment:
      "Possible anti-aim or spinbot behaviour observed.",
  },
  movementExploit: {
    report:
      "Suspected movement or lag exploit: the player repeatedly displayed teleport-like, desynchronised or otherwise unnatural movement inconsistent with normal gameplay.",
    comment:
      "Possible movement or lag exploitation observed.",
  },
  toggling: {
    report:
      "Possible toggle use: the suspicious behaviour appeared and disappeared abruptly at different points in the match, consistent with assistance being switched on and off.",
    comment:
      "Possible intermittent or toggled assistance observed.",
  },
  otherHacks: {
    report:
      "Suspected use of other gameplay assistance or automation: the player displayed repeated behaviour that appeared inconsistent with normal input or game mechanics.",
    comment:
      "Possible gameplay assistance or automation observed.",
  },
  farmingBot: {
    report:
      "Suspected farming bot: the player displayed repetitive, automated-looking movement or actions and did not participate normally in the match.",
    comment:
      "Possible farming-bot behaviour observed.",
  },
  botServerTakeover: {
    report:
      "Suspected coordinated bot-server takeover: multiple automated-looking accounts appeared to occupy or control the server and used vote-kicks to remove human players.",
    comment:
      "Possible coordinated bot-server takeover and vote-kick abuse against human players observed.",
  },
  macroAutomation: {
    report:
      "Suspected macro or automated input: the player repeated identical, precisely timed movements or actions that appeared inconsistent with normal manual input.",
    comment:
      "Possible macro or automated input observed.",
  },
  smurfing: {
    report:
      "Suspected smurfing: the player's repeated performance appears substantially above the matchmaking level of the matches observed. Please review account and match history for evidence that an alternate or lower-level account is being used to gain an unfair advantage. A new account, a strong match or a single skill gap alone does not establish smurfing.",
    comment:
      "Possible smurfing / unfair matchmaking-level mismatch observed.",
  },
  rankManipulation: {
    report:
      "Suspected matchmaking-rank manipulation: the player may be deliberately losing matches to lower their rank (deranking), or using artificial boosting to raise a rank or rating. Please review repeated match history and account activity for signs of deliberate manipulation. Ordinary losses, uneven performance or playing with stronger friends alone are not proof.",
    comment:
      "Possible deliberate matchmaking-rank manipulation observed.",
  },
  afkInactivity: {
    report:
      "Suspected AFK or inactivity: the player remained idle or unresponsive during significant parts of the match, reducing the team's ability to play. Please review the match evidence and distinguish deliberate inactivity from a disconnect or technical issue.",
    comment:
      "Possible repeated AFK or disruptive inactivity observed.",
  },
  matchAbandonment: {
    report:
      "Suspected match abandonment: the player left an ongoing match before it was completed. Please review the match record and distinguish deliberate abandonment from a crash, connection failure or an allowed end-of-match exit.",
    comment:
      "Possible abandonment of an ongoing match observed.",
  },
  intentionalTeamDamage: {
    report:
      "Suspected intentional team damage: the player repeatedly damaged or killed teammates through deliberate shots or attacks. Please review the relevant rounds and distinguish intentional attacks from accidental crossfire or utility damage.",
    comment:
      "Possible intentional damage to teammates observed.",
  },
  teamSabotage: {
    report:
      "Suspected team sabotage: the player deliberately obstructed teammates or interfered with essential team actions, such as blocking movement, firing positions, bomb planting or defusing. Please review the match context and repeated behaviour.",
    comment:
      "Possible deliberate sabotage of teammates observed.",
  },
  utilityGriefing: {
    report:
      "Suspected utility griefing: the player deliberately used flashbangs, smoke, HE grenades or incendiaries to blind, damage or obstruct teammates. Please review the relevant rounds and distinguish intentional misuse from tactical mistakes.",
    comment:
      "Possible deliberate misuse of utility against teammates observed.",
  },
  deliberateThrowing: {
    report:
      "Suspected deliberate throwing: the player appeared to intentionally undermine their team's chance of winning, for example by helping opponents, giving away critical information or sabotaging objectives. Please review repeated actions and match context; poor performance alone is not proof.",
    comment:
      "Possible deliberate match throwing observed.",
  },
  trolling: {
    report:
      "Suspected disruptive trolling: the player repeatedly disrupted teammates' play through deliberate provocation or actions with no reasonable gameplay purpose. Please review the specific incidents and their impact on the match.",
    comment:
      "Repeated disruptive behaviour toward teammates observed.",
  },
  voteKickAbuse: {
    report:
      "Suspected vote-kick abuse: the player initiated or coordinated an unjustified kick vote to remove a teammate, or repeatedly used the vote system to disrupt the match. Please review the reason and surrounding match context.",
    comment:
      "Possible abuse of the vote-kick system observed.",
  },
  abusiveCommunication: {
    report:
      "Abusive communication: the player used hostile, harassing or discriminatory language through in-game voice or text chat.",
    comment:
      "Abusive communication observed.",
  },
  harassment: {
    report:
      "Harassment: the player repeatedly targeted another person with unwanted hostile conduct intended to intimidate, humiliate or disrupt their participation.",
    comment:
      "Repeated targeted harassment observed.",
  },
  improperNickname: {
    report:
      "Improper profile name: the player's current nickname appears to contain offensive, discriminatory or otherwise inappropriate content.",
    comment:
      "A potentially improper nickname was observed.",
  },
  improperImage: {
    report:
      "Improper profile image: the player's current avatar appears to contain offensive, discriminatory or otherwise inappropriate content.",
    comment:
      "A potentially improper profile image was observed.",
  },
};

const categoryHelp = {
  wallhack: {
    name: "Wallhack / ESP",
    definition: "Visual assistance that reveals players, outlines or position cues through walls, smoke or other obstructing geometry.",
    detection: "Look for repeated tracking through solid cover, pre-aiming unseen positions and reactions without visual, sound or teammate information. A wallbang or smoke kill by itself is not proof.",
  },
  aimhack: {
    name: "Aimbot / Aimlock",
    definition: "Aim assistance that moves or locks the crosshair onto an opponent automatically.",
    detection: "Look for repeated unnatural snaps, instant target switching and highly consistent locking onto the same body point. A high headshot percentage alone is not proof.",
  },
  softAim: {
    name: "Soft aim / Low FOV",
    definition: "Subtle aim assistance that only corrects the crosshair when a target is already close to it, making the movement look more human.",
    detection: "Look for repeated small magnetic-looking corrections, unusually consistent micro-adjustments and the crosshair being pulled onto targets at the last moment across many encounters.",
  },
  triggerbot: {
    name: "Triggerbot",
    definition: "Automation that fires the weapon when an opponent enters the crosshair, without needing the player to press fire at that moment.",
    detection: "Look for repeated shots at almost identical zero-delay timing when enemies cross a held angle. One fast reaction is not enough; the pattern should repeat.",
  },
  radarHack: {
    name: "Radar hack",
    definition: "Assistance that exposes enemy locations on a radar or separate overlay even when the game should not reveal them.",
    detection: "Look for repeated rotations, counters and positioning around unseen opponents without sound, teammate calls or legitimate radar information, especially across several rounds.",
  },
  noRecoil: {
    name: "No recoil / Spray script",
    definition: "A script or assistance that removes recoil or automates the mouse movement needed to control a weapon spray.",
    detection: "Look for repeated sprays with absent or nearly identical recoil correction over many bursts. Skilled recoil control or one clean spray is not proof by itself.",
  },
  bhopScript: {
    name: "Bunny-hop script",
    definition: "Automation that times jumps or strafing inputs to maintain bunny-hop movement with minimal manual error.",
    detection: "Look for long, repeated sequences of near-perfect jump timing and speed retention. A short successful sequence can happen legitimately.",
  },
  antiAim: {
    name: "Anti-aim / Spinbot",
    definition: "Manipulation of the player model or viewing angles intended to make the real orientation or hit position difficult to read.",
    detection: "Look for repeated impossible-looking angles, rapid spinning, severe model desynchronisation or orientation that does not match the player's movement and shots.",
  },
  movementExploit: {
    name: "Movement / Lag exploit",
    definition: "Assistance or exploitation that creates controlled teleport-like, desynchronised or otherwise abnormal movement.",
    detection: "Look for the abnormal movement recurring in the player's favour while other players and the server remain stable. General network lag affecting everyone is not the same thing.",
  },
  toggling: {
    name: "Toggle use",
    definition: "Switching cheating assistance on and off during a match, often to make suspicious moments appear intermittent.",
    detection: "Look for repeated abrupt changes in awareness, accuracy or automation followed by equally abrupt returns to normal play. Ordinary performance variation is not enough.",
  },
  otherHacks: {
    name: "Other hacks",
    definition: "Suspicious gameplay assistance that does not fit one of the more specific categories.",
    detection: "Describe the exact repeated behaviour, when it occurred and why normal game information or mechanics do not explain it. Prefer a specific category whenever possible.",
  },
  farmingBot: {
    name: "Farming bot",
    definition: "An automated account that remains in matches to obtain XP, drops or other rewards without normal human participation.",
    detection: "Look for fixed routes, repetitive actions, identical reaction timing, failure to respond normally and accounts that freeze or leave when spectated. Check for a pattern, not just one AFK player.",
  },
  botServerTakeover: {
    name: "Server takeover / Kick abuse",
    definition: "A coordinated group of automated accounts that fills or controls a server and removes human players through vote-kicks.",
    detection: "Look for many accounts behaving similarly, coordinated or immediate votes, repeated removal of human players and the server returning to automated activity afterwards.",
  },
  macroAutomation: {
    name: "Macro / Automated input",
    definition: "Software or hardware automation that repeats movement, firing or other inputs with preset timing.",
    detection: "Look for identical input sequences, timing and pauses repeated many times, particularly when the pattern continues without adapting to what happens in the match.",
  },
  smurfing: {
    name: "Smurfing",
    definition: "Using an alternate or lower-level account to compete below the player's actual skill and gain an unfair matchmaking advantage. Steam's Online Conduct Rules list smurfing as prohibited conduct under the Cheat section. A second account by itself does not establish abuse.",
    detection: "Look for a repeated skill mismatch across multiple matches, sustained performance far above the lobby level, deliberate low-level placement or reliable links to a higher-level account. Account age, a high K/D, one standout match or a single skill gap alone is not proof.",
  },
  rankManipulation: {
    name: "Rank manipulation",
    definition: "Deliberately altering a matchmaking rank or rating through deranking or artificial boosting, rather than normal play. Valve's CS2 ban guidance specifically names deranking and falsely increasing Skill Group or Counter-Strike Rating as examples.",
    detection: "Look for repeated intentional losses, coordinated win-trading, arranged results, account boosting or other patterns that artificially change rank. A few losses, a bad streak, playing with stronger friends or uneven performance alone do not prove manipulation.",
  },
  afkInactivity: {
    name: "AFK / Inactivity",
    definition: "Remaining idle or unresponsive during an active match, beyond a brief pause or ordinary tactical hold.",
    detection: "Record the affected rounds and approximate duration. Look for repeated inactivity while the match continues. A disconnect, lag spike, menu delay or single quiet round is not proof of deliberate AFK behaviour.",
  },
  matchAbandonment: {
    name: "Match abandonment",
    definition: "Leaving an active match before its completion, without a clear technical or game-related explanation.",
    detection: "Record when the player left and whether they returned. A single disconnect can result from network or client problems; avoid claiming intent without a repeated pattern or supporting context.",
  },
  intentionalTeamDamage: {
    name: "Intentional team damage",
    definition: "Deliberately shooting, attacking or killing teammates rather than causing accidental damage during normal play.",
    detection: "Record the rounds, targets and repeated actions. Look for deliberate targeting, continued attacks after warnings or damage with no plausible tactical explanation. Accidental crossfire alone is not proof.",
  },
  teamSabotage: {
    name: "Team sabotage",
    definition: "Intentionally obstructing teammates or preventing them from carrying out normal team actions and objectives.",
    detection: "Record what was blocked, who was affected and the round or timing. Look for repeated obstruction with no reasonable tactical purpose. Crowded movement or a single positioning mistake is not enough.",
  },
  utilityGriefing: {
    name: "Utility griefing",
    definition: "Using grenades or other utility deliberately to impair teammates instead of helping the team.",
    detection: "Record the utility type, affected teammates and timing. Repeated flashes or damage aimed at allies, especially after objections, may support the report. One badly placed grenade is not proof.",
  },
  deliberateThrowing: {
    name: "Deliberate throwing",
    definition: "Intentionally undermining the team's chance of winning or helping the opposing team, rather than simply playing badly.",
    detection: "Look for repeated, clearly intentional actions that benefit opponents or damage the team's objective, such as giving away positions or deliberately handing over critical resources. Low scores, mistakes or unusual strategies alone are not proof.",
  },
  trolling: {
    name: "Trolling / Disruptive play",
    definition: "Repeatedly disrupting teammates' ability to play through deliberate provocation or pointless interference.",
    detection: "Describe the specific actions, affected teammates and repetition. Distinguish targeted disruption from banter, disagreement or an isolated mistake.",
  },
  voteKickAbuse: {
    name: "Vote-kick abuse",
    definition: "Misusing the team vote system to remove a teammate without a legitimate reason or to disrupt the match.",
    detection: "Record who initiated the vote, the stated reason and the surrounding events. Distinguish coordinated or retaliatory kick attempts from legitimate votes to remove a disruptive or cheating player.",
  },
  abusiveCommunication: {
    name: "Abusive communication",
    definition: "Hostile, threatening, discriminatory or otherwise abusive language sent through voice or text chat.",
    detection: "Record the words or conduct accurately, along with the approximate round or time and whether it occurred in voice or text. Avoid paraphrasing more strongly than the evidence supports.",
  },
  harassment: {
    name: "Harassment",
    definition: "Repeated or targeted unwanted conduct intended to intimidate, humiliate or drive another person out of participation.",
    detection: "Look for repeated targeting of the same person, threats, following across interactions or coordinated abuse. Preserve context and distinguish it from a single disagreement.",
  },
  improperNickname: {
    name: "Improper nickname",
    definition: "A profile or display name containing offensive, discriminatory, impersonating or otherwise prohibited content.",
    detection: "Check the current visible name and profile context. Save the profile URL or a screenshot because names can be changed after a report.",
  },
  improperImage: {
    name: "Improper image",
    definition: "An avatar or profile image containing hateful, explicit, threatening or otherwise prohibited material.",
    detection: "Check the image in its actual profile context and preserve a screenshot or profile URL because avatars can be replaced after a report.",
  },
};

const reportSourceData = structuredClone({ templates, categoryHelp });
function localizeReportData() {
  Object.assign(templates, opnI18n.translateData(reportSourceData.templates));
  Object.assign(categoryHelp, opnI18n.translateData(reportSourceData.categoryHelp));
}
localizeReportData();


const steamPlayerCategory = document.querySelector("#steamPlayerCategory");
const steamPlayerDraft = document.querySelector("#steamPlayerDraft");
const steamCommentCategory = document.querySelector("#steamCommentCategory");
const steamCommentDraft = document.querySelector("#steamCommentDraft");
const copySteamPlayerDraft = document.querySelector("#copySteamPlayerDraft");
const copySteamCommentDraft = document.querySelector("#copySteamCommentDraft");
function updateSteamReportGuides() {
  steamPlayerDraft.value = steamPlayerCategory.value
    ? `${t("I am reporting this Steam profile for: {category}.", { category: t(steamPlayerCategory.value) })}\n\n${t("Relevant details: [describe what happened, when and where; include match or content links if available].")}\n\n${t("Other related observations (if relevant): [briefly mention additional evidence].")}`
    : "";
  steamCommentDraft.value = steamCommentCategory.value
    ? `${t("I am reporting this specific comment for: {category}.", { category: t(steamCommentCategory.value) })}\n\n${t("Comment: [quote the relevant wording exactly].")}\n\n${t("Context: [briefly explain who or what it targets and where it appears; include the thread URL if available].")}`
    : "";
  copySteamPlayerDraft.disabled = !steamPlayerDraft.value;
  copySteamCommentDraft.disabled = !steamCommentDraft.value;
}

const reportText = document.querySelector("#reportText");
const commentText = document.querySelector("#commentText");
const categoryButtons = document.querySelectorAll(".category");

categoryButtons.forEach((button) => {
  const help = categoryHelp[button.dataset.category];
  const item = document.createElement("div");
  item.className = "category-item";
  item.dataset.area = button.dataset.area;
  button.parentNode.insertBefore(item, button);
  item.appendChild(button);

  const infoButton = document.createElement("button");
  infoButton.type = "button";
  infoButton.className = "category-info-button";
  infoButton.textContent = "i";
  infoButton.setAttribute("aria-label", t("About {name}", { name: help.name }));
  infoButton.dataset.infoCategory = button.dataset.category;
  item.appendChild(infoButton);
});

const categoryItems = document.querySelectorAll(".category-item");
const filterButtons = document.querySelectorAll(".filter-chip");
const copyCards = document.querySelectorAll(".copy-card");
const reportCopyCards = document.querySelectorAll(".copy-panel > .copy-card");
const clearButton = document.querySelector("#clearSelection");
const selectedCount = document.querySelector("#selectedCount");
const botRoute = document.querySelector("#botRoute");
const botProfileUrl = document.querySelector("#botProfileUrl");
const botEmailBody = document.querySelector("#botEmailBody");
const copyBotEmail = document.querySelector("#copyBotEmail");
const botUrlStatus = document.querySelector("#botUrlStatus");
const addBotToDailyList = document.querySelector("#addBotToDailyList");
const botDailyList = document.querySelector("#botDailyList");
const botDailyEmpty = document.querySelector("#botDailyEmpty");
const botDailyCount = document.querySelector("#botDailyCount");
const clearBotDailyList = document.querySelector("#clearBotDailyList");
const steamShareText = document.querySelector("#steamShareText");
const discordShareText = document.querySelector("#discordShareText");
const copyShareLink = document.querySelector("#copyShareLink");
const nativeShare = document.querySelector("#nativeShare");
const categoryInfoDialog = document.querySelector("#categoryInfoDialog");
const categoryInfoTitle = document.querySelector("#categoryInfoTitle");
const categoryInfoDefinition = document.querySelector("#categoryInfoDefinition");
const categoryInfoDetection = document.querySelector("#categoryInfoDetection");
const closeCategoryInfo = document.querySelector("#closeCategoryInfo");
const toast = document.querySelector(".toast");
const selectedCategories = new Set();
const botQueueStoragePrefix = "opnBotReports:";
let activeFilter = "all";
let toastTimer;

function localDateStamp(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function botQueueStorageKey() {
  return `${botQueueStoragePrefix}${localDateStamp()}`;
}

function isSteamProfileUrl(value) {
  try {
    const url = new URL(value);
    const validHost = url.hostname === "steamcommunity.com" || url.hostname === "www.steamcommunity.com";
    const validPath = /^\/(id|profiles)\/[^/]+\/?$/.test(url.pathname);
    return url.protocol === "https:" && validHost && validPath;
  } catch {
    return false;
  }
}

function normalizeSteamProfileUrl(value) {
  const url = new URL(value);
  url.search = "";
  url.hash = "";
  url.pathname = `${url.pathname.replace(/\/+$/, "")}/`;
  return url.toString();
}

function orderedCategories(categories) {
  return Array.from(categoryButtons)
    .map((button) => button.dataset.category)
    .filter((category) => categories.includes(category));
}

function composePrivateReport(categories) {
  const ordered = orderedCategories(categories);
  return ordered.length
    ? `${ordered.map((category) => templates[category].report).join(" ")} ${t("Please review the available account, communication and match data as relevant.")}`
    : "";
}

function loadBotDailyEntries() {
  try {
    const parsed = JSON.parse(localStorage.getItem(botQueueStorageKey()) || "[]");
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((entry) => entry && isSteamProfileUrl(entry.url)).map((entry) => ({
      url: normalizeSteamProfileUrl(entry.url),
      categories: orderedCategories(Array.isArray(entry.categories) ? entry.categories : ["farmingBot"]),
      addedAt: entry.addedAt || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

let botQueueDate = localDateStamp();
let botDailyEntries = loadBotDailyEntries();

function ensureCurrentBotQueueDate() {
  const today = localDateStamp();
  if (today === botQueueDate) return;

  botQueueDate = today;
  botDailyEntries = loadBotDailyEntries();
  renderBotDailyEntries();
}

function saveBotDailyEntries() {
  try {
    localStorage.setItem(botQueueStorageKey(), JSON.stringify(botDailyEntries));
    return true;
  } catch {
    botUrlStatus.textContent = t("This browser could not save the list. Check its storage settings.");
    botUrlStatus.classList.remove("valid");
    botUrlStatus.classList.add("invalid");
    return false;
  }
}

function composeDailyBotEmail() {
  if (!botDailyEntries.length) return "";

  const entries = botDailyEntries.flatMap((entry, index) => [
    `${index + 1}. ${t("Steam profile:")} ${entry.url}`,
    t("Observed behaviour:"),
    composePrivateReport(entry.categories),
    "",
  ]);

  return [
    t("Hello Counter-Strike Team,"),
    "",
    t("I would like to report the following suspected farming bot accounts observed on {date}:", { date: localDateStamp() }),
    "",
    ...entries,
    t("Thank you."),
  ].join("\n");
}

function renderBotDailyEntries() {
  botDailyList.replaceChildren();

  botDailyEntries.forEach((entry) => {
    const item = document.createElement("div");
    item.className = "bot-daily-entry";

    const url = document.createElement("span");
    url.className = "bot-daily-url";
    url.textContent = entry.url;
    url.title = entry.url;

    const categories = document.createElement("span");
    categories.className = "bot-daily-categories";
    categories.textContent = entry.categories.map((category) => categoryHelp[category].name).join(" · ");

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "bot-daily-remove";
    remove.textContent = t("Remove");
    remove.addEventListener("click", () => {
      botDailyEntries = botDailyEntries.filter((candidate) => candidate.url !== entry.url);
      saveBotDailyEntries();
      renderBotDailyEntries();
    });

    item.append(url, categories, remove);
    botDailyList.appendChild(item);
  });

  const count = botDailyEntries.length;
  botDailyCount.textContent = opnI18n.profileCount(count);
  botDailyEmpty.hidden = count > 0;
  clearBotDailyList.disabled = count === 0;
  botEmailBody.value = composeDailyBotEmail();
  copyBotEmail.disabled = count === 0;
}

function updateBotProfileInput() {
  ensureCurrentBotQueueDate();
  const profileUrl = botProfileUrl.value.trim();
  const hasValue = profileUrl.length > 0;
  const isValid = isSteamProfileUrl(profileUrl);

  botProfileUrl.classList.toggle("invalid", hasValue && !isValid);
  botUrlStatus.classList.toggle("valid", isValid);
  botUrlStatus.classList.toggle("invalid", hasValue && !isValid);
  addBotToDailyList.disabled = !isValid;

  if (!isValid) {
    botUrlStatus.textContent = hasValue
      ? t("Enter a valid Steam Community profile URL.")
      : t("Paste a Steam profile URL to add it to today's list.");
    return;
  }

  botUrlStatus.textContent = t("Valid profile URL. Add it to today's list.");
}

function addCurrentBotToDailyList() {
  ensureCurrentBotQueueDate();
  const rawUrl = botProfileUrl.value.trim();
  if (!isSteamProfileUrl(rawUrl)) return;

  const url = normalizeSteamProfileUrl(rawUrl);
  const categories = orderedCategories(Array.from(selectedCategories));
  const existing = botDailyEntries.find((entry) => entry.url === url);

  if (existing) {
    existing.categories = orderedCategories([...new Set([...existing.categories, ...categories])]);
  } else {
    botDailyEntries.push({ url, categories, addedAt: new Date().toISOString() });
  }

  if (!saveBotDailyEntries()) return;

  botProfileUrl.value = "";
  renderBotDailyEntries();
  updateBotProfileInput();
  botUrlStatus.textContent = existing
    ? t("Profile already saved; its selected categories were merged.")
    : t("Profile added to today's list.");
  botUrlStatus.classList.add("valid");
}

function applyFilter(filter) {
  activeFilter = filter;

  categoryItems.forEach((item) => {
    const button = item.querySelector(".category");
    const matchesArea = filter === "all" || item.dataset.area === filter;
    const matchesSelection = filter === "selected" && selectedCategories.has(button.dataset.category);
    item.hidden = filter === "selected" ? !matchesSelection : !matchesArea;
  });

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  botRoute.hidden = !selectedCategories.has("farmingBot");
}

function openCategoryInfo(category) {
  categoryInfoDialog.dataset.category = category;
  const help = categoryHelp[category];
  categoryInfoTitle.textContent = help.name;
  categoryInfoDefinition.textContent = help.definition;
  categoryInfoDetection.textContent = help.detection;
  categoryInfoDialog.showModal();
}

function updateOutput() {
  const selected = Array.from(categoryButtons)
    .map((button) => button.dataset.category)
    .filter((category) => selectedCategories.has(category));

  const hasSelection = selected.length > 0;

  reportText.value = composePrivateReport(selected);

  commentText.value = hasSelection
    ? `${selected.map((category) => templates[category].comment).join(" ")} ${t("Evidence has been reported for review. OPN documents suspected cheating, smurfing, matchmaking manipulation, farming bots, griefing and disruptive behaviour without encouraging harassment or mass reporting.")}\n\n${t("Join OpenPlay Network — a community for fair play and better matches:")} ${groupUrl}`
    : "";

  reportText.classList.toggle("empty", !hasSelection);
  commentText.classList.toggle("empty", !hasSelection);
  clearButton.disabled = !hasSelection;
  selectedCount.textContent = String(selected.length);
  reportCopyCards.forEach((card) => card.setAttribute("aria-disabled", String(!hasSelection)));

  if (activeFilter === "selected") {
    applyFilter("selected");
  } else {
    botRoute.hidden = !selectedCategories.has("farmingBot");
  }

  updateBotProfileInput();
}

function toggleCategory(category) {
  if (selectedCategories.has(category)) {
    selectedCategories.delete(category);
  } else {
    selectedCategories.add(category);
  }

  categoryButtons.forEach((button) => {
    const isActive = selectedCategories.has(button.dataset.category);
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  updateOutput();
}

function clearSelection() {
  selectedCategories.clear();
  botProfileUrl.value = "";
  categoryButtons.forEach((button) => {
    button.classList.remove("active");
    button.setAttribute("aria-pressed", "false");
  });
  updateOutput();
}

function legacyCopy(textarea) {
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);
  return document.execCommand("copy");
}

function showToast(message, duration = 1800) {
  toast.querySelector("span").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
    toast.querySelector("span").textContent = t("Copied to clipboard");
  }, duration);
}

async function copyPlainText(value, successMessage) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
    } else {
      const temporaryField = document.createElement("textarea");
      temporaryField.value = value;
      temporaryField.setAttribute("readonly", "");
      temporaryField.className = "temporary-copy-field";
      document.body.appendChild(temporaryField);
      const copied = legacyCopy(temporaryField);
      temporaryField.remove();
      if (!copied) throw new Error("Copy command failed");
    }

    showToast(successMessage);
  } catch {
    showToast(t("Copy unavailable — select and copy the text manually"), 2600);
  }
}

function prepareShareOptions() {
  steamShareText.value = steamShareMessage();
  discordShareText.value = discordShareMessage();

  const links = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(discordShareMessage())}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(siteUrl)}&text=${encodeURIComponent(t("A free community tool for clear, neutral Steam reports."))}`,
    reddit: `https://www.reddit.com/submit?url=${encodeURIComponent(siteUrl)}&title=${encodeURIComponent(shareTitle)}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(t("A free community tool for clear, neutral Steam reports."))}&url=${encodeURIComponent(siteUrl)}`,
    email: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(discordShareMessage())}`,
  };

  document.querySelectorAll("[data-share-link]").forEach((link) => {
    link.href = links[link.dataset.shareLink];
  });

  nativeShare.hidden = typeof navigator.share !== "function";
}

async function copyContent(targetId) {
  const textarea = document.querySelector(`#${targetId}`);
  const card = textarea.closest(".copy-card");

  if (!textarea.value) {
    toast.querySelector("span").textContent = t("Select at least one category");
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      toast.querySelector("span").textContent = t("Copied to clipboard");
    }, 1800);
    return;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(textarea.value);
    } else if (!legacyCopy(textarea)) {
      throw new Error("Copy command failed");
    }

    card.classList.add("copied");
    card.querySelector(".copy-button span").textContent = t("Copied");
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      card.classList.remove("copied");
      card.querySelector(".copy-button span").textContent = t("Copy");
    }, 1800);
  } catch {
    textarea.focus();
    textarea.select();
    toast.querySelector("span").textContent = t("Select the text and copy it manually");
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      toast.querySelector("span").textContent = t("Copied to clipboard");
    }, 2600);
  }
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => toggleCategory(button.dataset.category));
});

document.querySelectorAll(".category-info-button").forEach((button) => {
  button.addEventListener("click", () => openCategoryInfo(button.dataset.infoCategory));
});

closeCategoryInfo.addEventListener("click", () => categoryInfoDialog.close());

categoryInfoDialog.addEventListener("click", (event) => {
  if (event.target === categoryInfoDialog) {
    categoryInfoDialog.close();
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

botProfileUrl.addEventListener("input", updateBotProfileInput);
botProfileUrl.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !addBotToDailyList.disabled) {
    event.preventDefault();
    addCurrentBotToDailyList();
  }
});
addBotToDailyList.addEventListener("click", addCurrentBotToDailyList);

clearBotDailyList.addEventListener("click", () => {
  if (!window.confirm(t("Clear today's saved bot list after sending the email?"))) return;
  botDailyEntries = [];
  saveBotDailyEntries();
  renderBotDailyEntries();
  botUrlStatus.textContent = t("Today's sent list was cleared.");
  botUrlStatus.classList.remove("invalid");
  botUrlStatus.classList.add("valid");
});

document.querySelectorAll("[data-bot-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const field = document.querySelector(`#${button.dataset.botCopy}`);
    if (!field.value) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(field.value);
      } else if (!legacyCopy(field)) {
        throw new Error("Copy command failed");
      }

      toast.querySelector("span").textContent = t("Email field copied");
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove("show");
        toast.querySelector("span").textContent = t("Copied to clipboard");
      }, 1800);
    } catch {
      field.focus();
      field.select();
      toast.querySelector("span").textContent = t("Select the field and copy it manually");
      toast.classList.add("show");
    }
  });
});

clearButton.addEventListener("click", clearSelection);

copyCards.forEach((card) => {
  card.addEventListener("click", () => copyContent(card.dataset.copyTarget));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      copyContent(card.dataset.copyTarget);
    }
  });
});

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    copyContent(button.dataset.copyButton);
  });
});

copyShareLink.addEventListener("click", () => copyPlainText(siteUrl, t("Link copied")));

nativeShare.addEventListener("click", async () => {
  try {
    await navigator.share({ title: shareTitle, text: t("A free community tool for clear, neutral Steam reports."), url: siteUrl });
  } catch (error) {
    if (error.name !== "AbortError") {
      copyPlainText(discordShareMessage(), t("Share text copied"));
    }
  }
});


steamPlayerCategory.addEventListener("change", updateSteamReportGuides);
steamCommentCategory.addEventListener("change", updateSteamReportGuides);
copySteamPlayerDraft.addEventListener("click", () => copyPlainText(steamPlayerDraft.value, t("Copy player report draft")));
copySteamCommentDraft.addEventListener("click", () => copyPlainText(steamCommentDraft.value, t("Copy comment report draft")));

applyFilter("all");
renderBotDailyEntries();
updateOutput();
updateSteamReportGuides();
prepareShareOptions();


opnI18n.onChange(() => {
  clearTimeout(toastTimer);
  toast.classList.remove('show');
  toast.querySelector('span').textContent = t('Copied to clipboard');
  document.querySelectorAll('.copy-card').forEach(card => card.classList.remove('copied'));
  document.querySelectorAll('.copy-button span').forEach(label => { label.textContent = t('Copy'); });
  localizeReportData();
  updateSteamReportGuides();
  document.querySelectorAll('.category-info-button').forEach(button => {
    button.setAttribute('aria-label', t('About {name}', { name: categoryHelp[button.dataset.infoCategory].name }));
  });
  if (categoryInfoDialog.open) openCategoryInfo(categoryInfoDialog.dataset.category);
  renderBotDailyEntries();
  updateOutput();
  prepareShareOptions();
});
