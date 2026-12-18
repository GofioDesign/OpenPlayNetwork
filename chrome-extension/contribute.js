const words = {
 es:"Entrar con Steam|Desconectar Steam|Incluir mi SteamID64 en el JSON|Copiar JSON de este reporte|Crear borrador en GitHub|GitHub pedirá iniciar sesión si es necesario. Revisa y publica la issue en el repositorio privado. Solo para colaboradores con acceso. El borrador viaja en la URL y puede quedar en el historial.|No se pudo verificar Steam. Puedes continuar con GitHub.|JSON copiado",
 en:"Sign in with Steam|Disconnect Steam|Include my SteamID64 in JSON|Copy report JSON|Draft on GitHub|Sign in on GitHub if prompted. Review and submit in the private repository. Access required. The draft URL may remain in browser history.|Steam verification failed. You can continue with GitHub.|JSON copied",
 pt:"Entrar com Steam|Sair da Steam|Incluir o meu SteamID64 no JSON|Copiar JSON do relatório|Criar rascunho no GitHub|Entre no GitHub e reveja antes de publicar. Requer acesso ao repositório privado. O URL com os dados pode ficar no histórico.|Falha ao verificar a Steam. Pode continuar com GitHub.|JSON copiado",
 fr:"Connexion Steam|Déconnexion Steam|Inclure mon SteamID64 dans le JSON|Copier le JSON|Brouillon GitHub|Connectez-vous à GitHub et vérifiez avant de publier. Accès au dépôt privé requis. L’URL du brouillon peut rester dans l’historique.|Échec de la vérification Steam. GitHub reste disponible.|JSON copié",
 de:"Mit Steam anmelden|Steam trennen|Meine SteamID64 im JSON angeben|JSON kopieren|GitHub-Entwurf|Bei GitHub anmelden und vor dem Senden prüfen. Zugriff auf privates Repository erforderlich. Die URL kann im Verlauf bleiben.|Steam-Prüfung fehlgeschlagen. GitHub bleibt verfügbar.|JSON kopiert",
 ru:"Войти через Steam|Выйти из Steam|Включить мой SteamID64 в JSON|Копировать JSON|Черновик GitHub|Войдите в GitHub и проверьте перед отправкой. Нужен доступ к закрытому репозиторию. URL может остаться в истории.|Не удалось проверить Steam. Можно продолжить с GitHub.|JSON скопирован",
 "zh-CN":"通过 Steam 登录|断开 Steam|在 JSON 中包含我的 SteamID64|复制举报 JSON|在 GitHub 创建草稿|请登录 GitHub，检查后提交。需要私有仓库权限。含草稿的网址可能保留在浏览器历史记录中。|Steam 验证失败，仍可使用 GitHub。|已复制 JSON"
};
const word = n => (words[opnI18n.language] || words.en).split("|")[n];
const panel = document.createElement("section");
panel.id = "syncPanel";
document.querySelector("#recordList").parentElement.before(panel);
const login = document.createElement("button");
const statusLine = document.createElement("p");
statusLine.role = "status";

const linkAccount = document.createElement("button");

const info = document.createElement("p");
panel.append(login, statusLine, linkAccount, info);
let reporter;
async function drawLogin() {
  reporter = (await chrome.storage.session.get("steamReporter")).steamReporter;
  login.textContent = reporter ? word(1) + " · " + reporter : word(0);
  linkAccount.textContent = "Steam ↔ GitHub · " + (reporter || "SteamID64");

  info.textContent = word(5);
}
linkAccount.onclick = () => {
  const steam = reporter || prompt("SteamID64 · " + word(0))?.trim();
  if (!validSteamId(steam)) return;
  const target = new URL("https://github.com/GofioDesign/OPN-Reports/issues/new");
  target.search = new URLSearchParams({title:"[OPN-LINK] " + steam, body:"Steam ↔ GitHub · " + steam});
  chrome.tabs.create({url:target.href});
};
login.onclick = async () => {
  login.disabled = true;

  statusLine.textContent = "";
  try {
    if (reporter) await chrome.storage.session.remove("steamReporter");
    else if (!await chrome.runtime.sendMessage({type:"steam-login"})) statusLine.textContent = word(6);
    await drawLogin();
  } catch { statusLine.textContent = word(6); }
  finally { login.disabled = false; }
};
chrome.storage.onChanged.addListener((changes,area)=>{
  if (area==="session" && changes.steamReporter) { drawLogin(); }
});
function contribution(r) {
  return JSON.stringify({
    schema:"opn/1", id:r.id, steamId64:r.steamId64, matchId:r.matchId || null,
    categories:r.categories, certainty:r.certainty, createdAt:r.createdAt,

  }, null, 2);
}
window.opnShareControl = (row,r) => {
  if (!r.steamId64 || r.matchStatus === "pending") return;
  const copy = document.createElement("button");
  copy.textContent = word(3);
  copy.onclick = () => copyPlainText(contribution(r),word(7));
  const draft = document.createElement("button");
  draft.textContent = word(4);
  draft.onclick = () => {
    const target = new URL("https://github.com/GofioDesign/OPN-Reports/issues/new");
    target.search = new URLSearchParams({
      title:"[OPN] " + r.steamId64 + "/" + (r.matchId || r.id),
      body:contribution(r)
    });
    chrome.tabs.create({url:target.href});
  };
  row.append(copy,draft);
};
opnI18n.onChange(drawLogin);
drawLogin();
renderReports().catch(storageError);
