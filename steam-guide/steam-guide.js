/* Steam reporting guide: one profile report or one comment report, each with a short draft. */
const steamPlayerCategory = document.querySelector("#steamPlayerCategory");
const steamPlayerDraft = document.querySelector("#steamPlayerDraft");
const steamCommentCategory = document.querySelector("#steamCommentCategory");
const steamCommentDraft = document.querySelector("#steamCommentDraft");
const copySteamPlayerDraft = document.querySelector("#copySteamPlayerDraft");
const copySteamCommentDraft = document.querySelector("#copySteamCommentDraft");
const toast = document.querySelector(".toast");
let toastTimer;

// Steam's "Report content" menu. Options are identified by a stable id; the
// number shown is the option's position in Steam's menu for the active language.
const steamContentReport = {
  privacy: ["Privacy", "Doxing, stalking, naming and shaming, nonconsensual distribution of intimate images"],
  childSafety: ["Child safety", "Exploiting minors, child sexual abuse, grooming minors, child abuse"],
  violence: ["Promoting violence", "Encouraging or facilitating real-world violence, self-harm, or suicide, threats of harm, terrorism"],
  sensitive: ["Sensitive or disturbing", "Nude or sexually explicit images of real people, adult content that isn't appropriately labeled and age-gated, real or disturbing depictions of violence or gore"],
  harassment: ["Harassment, bullying, and disruptive behavior", "Behavior that disrupts the community, including trolling, abusive language, spamming, or reposting closed or deleted content"],
  advertising: ["Advertising and commercial activity", "Referral links, contests, raffles, gambling, buying or selling Steam accounts"],
  scams: ["Scams, phishing, and theft", "Phishing, stealing, scamming, linking to malicious content, creating a false identity for the purpose of misleading others"],
  ip: ["Intellectual property", "Infringing on copyright or trademark, or bypassing license restrictions"],
  other: ["Other", ""],
};
const steamContentOrder = {
  "en": ["violence", "harassment", "sensitive", "advertising", "scams", "childSafety", "privacy", "ip", "other"],
  "es": ["scams", "childSafety", "violence", "privacy", "advertising", "sensitive", "harassment", "ip", "other"],
  "pt": ["sensitive", "violence", "advertising", "childSafety", "privacy", "harassment", "scams", "ip", "other"],
  "fr": ["sensitive", "privacy", "childSafety", "scams", "harassment", "advertising", "violence", "ip", "other"],
  "de": ["sensitive", "privacy", "scams", "harassment", "advertising", "childSafety", "violence", "ip", "other"],
  "ru": ["childSafety", "sensitive", "privacy", "harassment", "violence", "advertising", "scams", "ip", "other"],
  "zh-CN": ["privacy", "childSafety", "violence", "sensitive", "harassment", "advertising", "scams", "ip", "other"],
  "ja": ["sensitive", "privacy", "advertising", "violence", "harassment", "childSafety", "scams", "ip", "other"],
  "tr": ["scams", "advertising", "childSafety", "harassment", "sensitive", "privacy", "violence", "ip", "other"],
};
const steamCommentHelp = document.querySelector("#steamCommentHelp");

function renderSteamContentMenu() {
  const selected = steamCommentCategory.value;
  const order = steamContentOrder[opnI18n.language] || steamContentOrder.en;
  const placeholder = steamCommentCategory.options[0];
  steamCommentCategory.replaceChildren(placeholder, ...order.map((id, index) => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = `${index + 1}. ${t(steamContentReport[id][0])}`;
    return option;
  }));
  steamCommentCategory.value = selected;
}

function updateSteamReportGuides() {
  steamPlayerDraft.value = steamPlayerCategory.value
    ? `${t("I am reporting this Steam profile for: {category}.", { category: t(steamPlayerCategory.value) })}\n\n${t("Relevant details: [describe what happened, when and where; include match or content links if available].")}\n\n${t("Other related observations (if relevant): [briefly mention additional evidence].")}`
    : "";
  const content = steamContentReport[steamCommentCategory.value];
  steamCommentHelp.textContent = content && content[1] ? t(content[1]) : "";
  steamCommentHelp.hidden = !steamCommentHelp.textContent;
  steamCommentDraft.value = content
    ? `${t("I am reporting this specific comment for: {category}.", { category: t(content[0]) })}\n\n${t("Comment: [quote the relevant wording exactly].")}\n\n${t("Context: [briefly explain who or what it targets and where it appears; include the thread URL if available].")}`
    : "";
  copySteamPlayerDraft.disabled = !steamPlayerDraft.value;
  copySteamCommentDraft.disabled = !steamCommentDraft.value;
}

function showToast(message, duration = 1800) {
  toast.querySelector("span").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), duration);
}

async function copyPlainText(value) {
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(value);
    showToast(t("Copied to clipboard"));
  } catch {
    showToast(t("Copy unavailable — select and copy the text manually"), 2600);
  }
}

steamPlayerCategory.addEventListener("change", updateSteamReportGuides);
steamCommentCategory.addEventListener("change", updateSteamReportGuides);
copySteamPlayerDraft.addEventListener("click", () => copyPlainText(steamPlayerDraft.value));
copySteamCommentDraft.addEventListener("click", () => copyPlainText(steamCommentDraft.value));
// Number the profile options as Steam shows them (1 to 6), in the current language.
function numberSteamMenu() {
  [...steamPlayerCategory.options].forEach((option, index) => {
    if (option.value) option.textContent = `${index}. ${t(option.value)}`;
  });
}

opnI18n.onChange(() => {
  clearTimeout(toastTimer);
  toast.classList.remove("show");
  numberSteamMenu();
  renderSteamContentMenu();
  updateSteamReportGuides();
});

// The Report Kit links here with ?category=<Steam option> to preselect its recommendation.
{
  const requested = new URLSearchParams(window.location.search).get("category");
  if ([...steamPlayerCategory.options].some(option => option.value && option.value === requested)) steamPlayerCategory.value = requested;
}
numberSteamMenu();
renderSteamContentMenu();
updateSteamReportGuides();
