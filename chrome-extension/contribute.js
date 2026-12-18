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
const accessHelp = {
 es:'Steam y GitHub tienen sesiones distintas. Entra en GitHub con una cuenta que tenga acceso al repositorio privado OPN-Reports. Sin sesión o sin acceso, GitHub muestra 404. Revisa el borrador antes de publicarlo.',
 en:'Steam and GitHub use separate sessions. Sign in to GitHub with an account that can access the private OPN-Reports repository. Without a session or access, GitHub shows 404. Review the draft before publishing.',
 pt:'Steam e GitHub usam sessões separadas. Entre no GitHub com uma conta que tenha acesso ao repositório privado OPN-Reports. Sem sessão ou acesso, o GitHub mostra 404. Revise o rascunho antes de publicar.',
 fr:'Steam et GitHub utilisent des sessions distinctes. Connectez-vous à GitHub avec un compte ayant accès au dépôt privé OPN-Reports. Sans session ou accès, GitHub affiche 404. Vérifiez le brouillon avant publication.',
 de:'Steam und GitHub verwenden getrennte Sitzungen. Melde dich bei GitHub mit einem Konto an, das Zugriff auf das private Repository OPN-Reports hat. Ohne Anmeldung oder Zugriff zeigt GitHub 404. Prüfe den Entwurf vor dem Veröffentlichen.',
 ru:'Steam и GitHub используют разные сеансы. Войдите в GitHub с аккаунтом, имеющим доступ к закрытому репозиторию OPN-Reports. Без входа или доступа GitHub показывает 404. Проверьте черновик перед публикацией.',
 'zh-CN':'Steam 与 GitHub 的登录状态独立。请使用有权访问私有仓库 OPN-Reports 的账号登录 GitHub。未登录或无访问权限时，GitHub 会显示 404。发布前请检查草稿。'
};
function githubLoginUrl(target) {
  const login = new URL('https://github.com/login');
  login.searchParams.set('return_to', target.href);
  return login.href;
}
const panel = document.createElement("section");
panel.id = "syncPanel";
document.querySelector("#recordList").parentElement.before(panel);
const login = document.createElement("button");
const statusLine = document.createElement("p");
statusLine.role = "status";

const linkAccount = document.createElement("button");

const info = document.createElement("p");
const repoAccess = document.createElement('a');
repoAccess.href = githubLoginUrl(new URL('https://github.com/GofioDesign/OPN-Reports'));
repoAccess.textContent = 'GitHub · OPN-Reports ↗';
repoAccess.target = '_blank';
repoAccess.rel = 'noopener noreferrer';
panel.append(login, statusLine, linkAccount, info, repoAccess);
let reporter;
async function drawLogin() {
  reporter = (await chrome.storage.session.get("steamReporter")).steamReporter;
  login.textContent = reporter ? word(1) + " · " + reporter : word(0);
  linkAccount.textContent = "Steam ↔ GitHub · " + (reporter || "SteamID64");

  info.textContent = accessHelp[opnI18n.language] || accessHelp.en;
}
linkAccount.onclick = () => {
  const steam = reporter || prompt("SteamID64 · " + word(0))?.trim();
  if (!validSteamId(steam)) return;
  const target = new URL("https://github.com/GofioDesign/OPN-Reports/issues/new");
  target.search = new URLSearchParams({title:"[OPN-LINK] " + steam, body:"Steam ↔ GitHub · " + steam});
  chrome.tabs.create({url:githubLoginUrl(target)});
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
    chrome.tabs.create({url:githubLoginUrl(target)});
  };
  row.append(copy,draft);
};
opnI18n.onChange(drawLogin);
drawLogin();
renderReports().catch(storageError);
