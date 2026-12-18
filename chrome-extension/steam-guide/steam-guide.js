/* Steam reporting guide: one profile report or one comment report, each with a short draft. */
const steamPlayerCategory = document.querySelector("#steamPlayerCategory");
const steamPlayerDraft = document.querySelector("#steamPlayerDraft");
const steamCommentCategory = document.querySelector("#steamCommentCategory");
const steamCommentDraft = document.querySelector("#steamCommentDraft");
const copySteamPlayerDraft = document.querySelector("#copySteamPlayerDraft");
const copySteamCommentDraft = document.querySelector("#copySteamCommentDraft");
const toast = document.querySelector(".toast");
let toastTimer;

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
  numberSteamMenu();
  clearTimeout(toastTimer);
  toast.classList.remove("show");
  numberSteamMenu();
updateSteamReportGuides();
});

// The Report Kit links here with ?category=<Steam option> to preselect its recommendation.
{
  const requested = new URLSearchParams(window.location.search).get("category");
  if ([...steamPlayerCategory.options].some(option => option.value && option.value === requested)) steamPlayerCategory.value = requested;
}
numberSteamMenu();
updateSteamReportGuides();
