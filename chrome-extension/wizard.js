/* Guided reporting. Existing storage and catalogs remain compatible with saved reports. */
(() => {
  const words = {
    en: ['Report a player','One player. Only what you observed.','Player','Choose a category','Choose an option','Evidence','Review','Ready to copy','Continue','Back','Truth · direct evidence','Assumption','Add another report for this player','Finish','Report another player','Report category','Report text','Comment text','Details or evidence links (optional)','Saved locally. No report has been sent.','Saving…','Remove reason','Copy bot report','Open in my email','Clear','Have you already sent the email? Clear the copied batch from the sending list? Your local report history will be kept.','No bots pending.','Bot reports pending','Suggest an improvement','Your suggestion','Open suggestion in my email','Enter a suggestion first.','Profile details unavailable. You can continue with the link.','Loading Steam profile…','Game conduct · OPN','Matchmaking and bots · OPN','The evidence level describes your observation, not a decision by Steam.','Saved reasons','Could not save. Your selections are kept; try again.','Copied','Email opened as a draft; you still need to send it.','Cleared from the sending list. History kept.','Copy the bot report or open the email first.','Save failed. The sending list has been kept.','Only the copied batch will be cleared.','Profile','Edit player','Use the in-game reporting route for this conduct.','Relevant details','Details copied; select and copy manually if your browser blocks clipboard access.'],
    es: ['Reportar a un jugador','Un jugador. Solo lo que has observado.','Jugador','Elige una categoría','Elige una opción','Evidencia','Revisar','Listo para copiar','Continuar','Atrás','Verdad · evidencia directa','Suposición','Añadir otro reporte al mismo jugador','Terminar','Reportar a otro usuario','Categoría del reporte','Texto del reporte','Texto del comentario','Detalles o enlaces de evidencia (opcional)','Guardado en local. No se ha enviado ningún reporte.','Guardando…','Quitar motivo','Copiar reporte de bots','Abrir en mi correo','Borrar','¿Ya has enviado el correo? ¿Borrar el lote copiado de la lista de envío? El historial local de reportes se conservará.','No hay bots pendientes.','Reportes de bots pendientes','Proponer una mejora','Tu propuesta','Abrir propuesta en mi correo','Escribe primero una propuesta.','No se pudo cargar la ficha. Puedes continuar con el enlace.','Cargando perfil de Steam…','Conducta en partida · OPN','Matchmaking y bots · OPN','El nivel de evidencia describe tu observación, no una resolución de Steam.','Motivos añadidos','No se pudo guardar. Conservamos tus selecciones; inténtalo de nuevo.','Copiado','Correo abierto como borrador; todavía tienes que enviarlo.','Lista de envío vaciada. Historial conservado.','Primero copia el reporte de bots o abre el correo.','No se pudo guardar. La lista de envío se conserva.','Solo se borrará el lote copiado.','Perfil','Cambiar jugador','Usa la vía de reporte del juego para esta conducta.','Detalles relevantes','Selecciona y copia el texto manualmente si el navegador bloquea el portapapeles.'],
    pt: ['Denunciar um jogador','Um jogador. Apenas o que você observou.','Jogador','Escolha uma categoria','Escolha uma opção','Evidência','Revisar','Pronto para copiar','Continuar','Voltar','Verdade · evidência direta','Suspeita','Adicionar outra denúncia para este jogador','Concluir','Denunciar outro jogador','Categoria da denúncia','Texto da denúncia','Texto do comentário','Detalhes ou links de evidências (opcional)','Salvo localmente. Nenhuma denúncia foi enviada.','Salvando…','Remover motivo','Copiar denúncia de bots','Abrir no meu e-mail','Limpar','Você já enviou o e-mail? Limpar o lote copiado da lista de envio? O histórico local será mantido.','Nenhum bot pendente.','Denúncias de bots pendentes','Sugerir uma melhoria','Sua sugestão','Abrir sugestão no meu e-mail','Escreva uma sugestão primeiro.','Não foi possível carregar o perfil. Você pode continuar com o link.','Carregando perfil Steam…','Conduta na partida · OPN','Matchmaking e bots · OPN','O nível de evidência descreve sua observação, não uma decisão do Steam.','Motivos adicionados','Não foi possível salvar. Suas seleções foram mantidas; tente novamente.','Copiado','E-mail aberto como rascunho; você ainda precisa enviá-lo.','Lista de envio limpa. Histórico mantido.','Primeiro copie a denúncia de bots ou abra o e-mail.','Não foi possível salvar. A lista de envio foi mantida.','Somente o lote copiado será limpo.','Perfil','Alterar jogador','Use a denúncia dentro do jogo para essa conduta.','Detalhes relevantes','Selecione e copie o texto manualmente se o navegador bloquear a área de transferência.'],
    fr: ['Signaler un joueur','Un joueur. Seulement ce que vous avez observé.','Joueur','Choisissez une catégorie','Choisissez une option','Preuves','Vérifier','Prêt à copier','Continuer','Retour','Fait · preuve directe','Supposition','Ajouter un autre motif pour ce joueur','Terminer','Signaler un autre joueur','Catégorie du signalement','Texte du signalement','Texte du commentaire','Détails ou liens de preuves (facultatif)','Enregistré localement. Aucun signalement envoyé.','Enregistrement…','Retirer le motif','Copier le signalement de bots','Ouvrir dans ma messagerie','Effacer','Avez-vous envoyé le courriel ? Effacer le lot copié de la liste d’envoi ? L’historique local sera conservé.','Aucun bot en attente.','Signalements de bots en attente','Proposer une amélioration','Votre proposition','Ouvrir la proposition dans ma messagerie','Rédigez d’abord une proposition.','Profil indisponible. Vous pouvez continuer avec le lien.','Chargement du profil Steam…','Comportement en partie · OPN','Matchmaking et bots · OPN','Le niveau de preuve décrit votre observation, pas une décision de Steam.','Motifs ajoutés','Échec de l’enregistrement. Vos choix sont conservés ; réessayez.','Copié','Brouillon ouvert ; vous devez encore l’envoyer.','Liste d’envoi vidée. Historique conservé.','Copiez le signalement de bots ou ouvrez le courriel d’abord.','Échec de l’enregistrement. La liste d’envoi est conservée.','Seul le lot copié sera effacé.','Profil','Changer de joueur','Utilisez le signalement en jeu pour ce comportement.','Détails pertinents','Sélectionnez et copiez le texte manuellement si le navigateur bloque le presse-papiers.'],
    de: ['Spieler melden','Ein Spieler. Nur selbst Beobachtetes.','Spieler','Kategorie wählen','Option wählen','Belege','Prüfen','Bereit zum Kopieren','Weiter','Zurück','Tatsache · direkter Beleg','Vermutung','Weiteren Meldegrund hinzufügen','Abschließen','Anderen Spieler melden','Meldekategorie','Meldetext','Kommentartext','Details oder Beleglinks (optional)','Lokal gespeichert. Keine Meldung wurde gesendet.','Speichern…','Grund entfernen','Bot-Meldung kopieren','In meinem E-Mail-Programm öffnen','Leeren','Hast du die E-Mail bereits gesendet? Den kopierten Stapel aus der Versandliste entfernen? Der lokale Verlauf bleibt erhalten.','Keine Bots ausstehend.','Ausstehende Bot-Meldungen','Verbesserung vorschlagen','Dein Vorschlag','Vorschlag im E-Mail-Programm öffnen','Schreibe zuerst einen Vorschlag.','Profildaten nicht verfügbar. Du kannst mit dem Link fortfahren.','Steam-Profil wird geladen…','Verhalten im Spiel · OPN','Matchmaking und Bots · OPN','Die Belegstufe beschreibt deine Beobachtung, keine Entscheidung von Steam.','Hinzugefügte Gründe','Speichern fehlgeschlagen. Deine Auswahl bleibt erhalten; versuche es erneut.','Kopiert','E-Mail-Entwurf geöffnet; du musst ihn noch senden.','Versandliste geleert. Verlauf bleibt erhalten.','Kopiere zuerst die Bot-Meldung oder öffne die E-Mail.','Speichern fehlgeschlagen. Die Versandliste bleibt erhalten.','Nur der kopierte Stapel wird entfernt.','Profil','Spieler ändern','Nutze für dieses Verhalten die Meldefunktion im Spiel.','Relevante Details','Markiere und kopiere den Text manuell, falls der Browser die Zwischenablage blockiert.'],
    ru: ['Пожаловаться на игрока','Один игрок. Только ваши наблюдения.','Игрок','Выберите категорию','Выберите вариант','Доказательства','Проверить','Готово к копированию','Продолжить','Назад','Факт · прямое доказательство','Предположение','Добавить ещё один повод для жалобы','Завершить','Пожаловаться на другого игрока','Категория жалобы','Текст жалобы','Текст комментария','Подробности или ссылки на доказательства (необязательно)','Сохранено локально. Жалоба не отправлена.','Сохранение…','Удалить повод','Скопировать жалобу на ботов','Открыть в моей почте','Очистить','Вы уже отправили письмо? Убрать скопированную подборку из списка отправки? Локальная история сохранится.','Нет ожидающих ботов.','Ожидающие жалобы на ботов','Предложить улучшение','Ваше предложение','Открыть предложение в моей почте','Сначала напишите предложение.','Данные профиля недоступны. Можно продолжить со ссылкой.','Загрузка профиля Steam…','Поведение в матче · OPN','Подбор матчей и боты · OPN','Уровень доказательств описывает ваше наблюдение, а не решение Steam.','Добавленные поводы','Не удалось сохранить. Выбор сохранён; повторите попытку.','Скопировано','Черновик открыт; письмо ещё нужно отправить.','Список отправки очищен. История сохранена.','Сначала скопируйте жалобу на ботов или откройте письмо.','Не удалось сохранить. Список отправки сохранён.','Будет очищена только скопированная подборка.','Профиль','Изменить игрока','Используйте внутриигровую жалобу для этого поведения.','Значимые подробности','Выделите и скопируйте текст вручную, если браузер блокирует буфер обмена.'],
    'zh-CN': ['举报玩家','一名玩家。仅记录亲眼观察到的情况。','玩家','选择类别','选择选项','证据','检查','可复制','继续','返回','事实 · 直接证据','推测','为同一玩家添加其他举报理由','完成','举报其他玩家','举报类别','举报文本','评论文本','详情或证据链接（可选）','已保存至本地，尚未发送举报。','正在保存…','移除理由','复制机器人举报','在我的邮件应用中打开','清空','你已经发送邮件了吗？要从待发送列表中移除已复制的这一批吗？本地举报历史将会保留。','没有待处理的机器人举报。','待处理的机器人举报','提出改进建议','你的建议','在邮件应用中打开建议','请先输入建议。','无法加载资料，可使用链接继续。','正在加载 Steam 资料…','游戏内行为 · OPN','匹配与机器人 · OPN','证据等级描述你的观察，并非 Steam 的裁定。','已添加的理由','保存失败。你的选择已保留，请重试。','已复制','已打开邮件草稿，你仍需自行发送。','已清空待发送列表，历史记录已保留。','请先复制机器人举报或打开邮件。','保存失败，待发送列表已保留。','仅清空已复制的这一批。','资料','更换玩家','请通过游戏内举报渠道举报此行为。','相关详情','如果浏览器阻止剪贴板访问，请选中文本并手动复制。']
  };
  const w = i => (words[opnI18n.language] || words.en)[i];
  const el = (tag, text, cls) => { const node = document.createElement(tag); if (text) node.textContent = text; if (cls) node.className = cls; return node; };
  const panel = document.querySelector('#wizardPanel');
  const status = document.querySelector('#wizardStatus');
  const historyBox = document.querySelector('#recordList').parentElement;
  document.querySelector('#wizardHistory').append(historyBox);
  const routes = {
    avatar: 'They have an inappropriate avatar image', name: 'They have an inappropriate profile name', content: 'They are posting inappropriate or offensive content',
    spam: 'They are sending spam, bothering or harassing me', malicious: 'They are involved in theft, scams, fraud or other malicious activity', cheats: 'They are cheating in a game',
    unsolicited: 'They are sending unsolicited invitations, advertisements or links', harassment: 'They are harassing me or someone I know',
    impersonation: 'They are impersonating me or someone I know', itemScam: 'They are involved in item theft or scams', accountTheft: 'They are trying to steal my account or information', compromised: 'Their account security appears to be compromised', suspiciousLinks: 'They are sending suspicious links'
  };
  const leaves = { avatar:'improperImage', name:'improperNickname', content:'offensiveContent', unsolicited:'unsolicitedSpam', harassment:'harassment', impersonation:'impersonation', itemScam:'itemScam', accountTheft:'accountTheft', compromised:'compromisedAccount', suspiciousLinks:'suspiciousLinks' };
  const areas = Object.fromEntries([...categoryButtons].map(b => [b.dataset.category,b.dataset.area]));
  const botCategories = ['farmingBot','botServerTakeover'];
  const multipleBranches = ['spam','malicious','cheats','conduct','other'];
  const optionHelp = {
    content:'Offensive or inappropriate material published on a profile or in community posts.',
    spam:'Unsolicited messages, advertising or targeted harassment.',
    malicious:'Impersonation, item scams, account theft or suspicious links.',
    cheats:'Software or tools that provide an unfair advantage in the game.',
    conduct:'Behaviour that disrupts a match, harms teammates or targets other players.',
    other:'Farming bots, automated inputs, smurfing or rank manipulation.',
    unsolicited:'Unrequested invitations, advertisements or links sent to other users.',
    impersonation:'Pretending to be another person to mislead other users.',
    itemScam:'Deception or theft involving Steam items or trades.',
    accountTheft:'Attempts to obtain another user’s login credentials, account access or private information.',
    compromised:'Signs that this account may be controlled by someone other than its owner.',
    suspiciousLinks:'Links that may lead to phishing, malware or other deceptive content.'
  };
  let step = 'profile', branch = '', pending = null, profile = null, reasons = [], notes = '', busy = false, lookupToken = 0, lookupTimer, lookupController;
  let profileDraft = document.querySelector('#steamId64').value || '', profileMessage = '', savedRecord = null, profileRequest, sessionProfileUrl='';
  let botBatch = [], preparedIds = [], botRefresh = 0;
  const label = reason => categoryHelp[reason.id]?.name || t(reason.route);
  const routeFor = reason => reason.route || (['harassment','abusiveCommunication'].includes(reason.id) ? routes.harassment : ['cheating','automation'].includes(areas[reason.id]) ? routes.cheats : 'Report in the game');
  // Keep the live site's one-profile/one-main-category policy. OPN severity only breaks evidence ties.
  function primaryReason() {
    const severity={harassment:4,abusiveCommunication:2,improperImage:2,improperNickname:1};
    const rank=r=>(r.certainty==='confirmed'?10:0)+(severity[r.id] || (routeFor(r)===routes.cheats?3:2));
    return [...reasons].filter(r=>routeFor(r)!=='Report in the game').sort((a,b)=>rank(b)-rank(a))[0] || reasons[0];
  }
  const notify = (text='', error=false) => { status.textContent = text; status.classList.toggle('is-error',error); };
  let hintId=0;
  function explain(control, description) {
    if(!description)return control;
    control.querySelector(':scope > .wizard-marquee')?.remove();
    const tip=el('span','','wizard-marquee');tip.id='wizardHint'+(++hintId);tip.setAttribute('role','tooltip');
    const view=el('span','','wizard-marquee-view');const track=el('span','','wizard-marquee-track');
    const primary=el('span',description);const duplicate=el('span',description,'wizard-marquee-copy');duplicate.setAttribute('aria-hidden','true');track.append(primary,duplicate);view.append(track);tip.append(view);control.append(tip);
    control.setAttribute('aria-label',control.firstChild.textContent);control.setAttribute('aria-describedby',tip.id);
    const measure=()=>{control.classList.remove('hint-dismissed');requestAnimationFrame(()=>{const width=primary.getBoundingClientRect().width;const overflowing=width>view.clientWidth;tip.classList.toggle('is-scrolling',overflowing);track.style.setProperty('--marquee-distance',-(width+36)+'px');track.style.setProperty('--marquee-duration',Math.max(7,(width+36)/38)+'s');});};
    control.addEventListener('mouseenter',measure);control.addEventListener('focus',measure);
    control.addEventListener('keydown',event=>{if(event.key==='Escape')control.classList.add('hint-dismissed');});
    return control;
  }
  function button(text, fn, cls='wizard-action') {
    const b=el('button',text,cls);b.type='button';b.onclick=fn;
    const hints=new Map([[w(8),'Load the report categories for this player.'],['← '+w(9),'Return to the previous menu without losing selected reasons.'],[w(13)+' →','Generate the texts and save all selected reasons in one local record.'],[w(14)+' →','Start a new report with an empty profile and no selected reasons.'],[t('Copy'),'Copy the complete text to the clipboard.'],[w(22),'Copy the recipient, subject and full pending bot report.'],[w(24),'Clear the prepared bot batch after confirming that the email was sent. Keep the report history.']]);
    return explain(b,hints.has(text)?t(hints.get(text)):null);
  }
  function link(text,url) { const a=el('a',text); a.href=url; a.target='_blank'; a.rel='noopener noreferrer'; return a; }
  function go(next) {
    if(busy)return;
    notify();
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){step=next;render();return;}
    busy=true;
    const exit=panel.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-5px)'}],{duration:160,easing:'ease-in',fill:'forwards'});
    exit.finished.then(()=>setTimeout(()=>{step=next;exit.cancel();busy=false;render();},60)).catch(()=>{busy=false;});
  }
  function blink(b, fn) {
    if(busy) return; busy=true; b.classList.add('wizard-blink');
    setTimeout(()=>{busy=false;fn();},matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 140);
  }
  function option(text, fn, key, selected=false) {
    const b=button(text,()=>blink(b,fn),'wizard-option'+(selected?' is-selected':''));
    if(key)b.dataset.choice=key;
    const description=categoryHelp[key]?.definition || categoryHelp[leaves[key]]?.definition || (optionHelp[key]?t(optionHelp[key]):null);
    return explain(b,description);
  }
  function actionRow(...buttons) { const row=el('div','','wizard-actions');row.append(...buttons);return row; }
  function heading(text) { const h=el('h2',text); h.tabIndex=-1; panel.append(h);return h; }
  function back(fn) { panel.append(button('← '+w(9),fn,'wizard-back')); }
  function add(reason) {
    const old=reasons.findIndex(r=>r.id===reason.id);
    if(old>=0) reasons[old]=reason; else reasons.push(reason);
    pending=null;go('decision');
  }
  function choose(id,route) {
    const reason={id,route,branch,certainty:'suspected'};
    if(['cheating','automation','matchmaking'].includes(areas[id]) || id==='cheatingTolerance') {pending=reason;go('evidence');}
    else add(reason);
  }
  function safeAvatar(url) {
    try {const u=new URL(url);return u.protocol==='https:' && (/^avatars(?:\.[a-z0-9-]+)?\.steamstatic\.com$/.test(u.hostname) || ['cdn.akamai.steamstatic.com','steamcdn-a.akamaihd.net'].includes(u.hostname)) ? u.href : null;} catch{return null;}
  }
  function drawPlayer() {
    const box=document.querySelector('#wizardPlayer');box.replaceChildren();box.hidden=!profile;
    if(!profile) return;
    box.classList.add('wizard-profile-card');
    if(profile.avatar) {const img=el('img');img.src=profile.avatar;img.alt='';img.referrerPolicy='no-referrer';img.onerror=()=>{const url=new URL(img.src);if(/^avatars\.[a-z0-9-]+\.steamstatic\.com$/.test(url.hostname)){url.hostname='avatars.steamstatic.com';img.src=url.href;}else img.replaceWith(el('span','S','wizard-avatar-fallback'));};box.append(img);}
    else box.append(el('span','S','wizard-avatar-fallback'));
    const body=el('div');body.append(el('strong',profile.aliasName || profile.alias || profile.steamId64 || w(45)));
    const links=el('div','','wizard-profile-links');links.append(link('Steam ↗',profile.profileUrl));
    links.append(link('CSST.at ↗',profile.steamId64?'https://steamcommunity.rip/profiles/'+profile.steamId64:profile.profileUrl.replace('steamcommunity.com','steamcommunity.rip')));
    body.append(links);if(profileMessage) body.append(el('small',profileMessage));box.append(body);
    if(step!=='profile' && step!=='result' && !busy) box.append(button(w(46),()=>go('profile'),'wizard-back'));
  }
  async function loadProfile(raw) {
    const candidate=parseSteamProfile(raw),token=++lookupToken;
    lookupController?.abort();
    if(!candidate) {profile=null;profileMessage='';drawPlayer();return;}
    profile=candidate;profileMessage=w(33);drawPlayer();
    try {
      let data;
      if(location.protocol==='chrome-extension:') data=await chrome.runtime.sendMessage({type:'profile-card',...(candidate.alias?{alias:candidate.alias}:{steamId64:candidate.steamId64})});
      else {
        lookupController=new AbortController();
        const timer=setTimeout(()=>lookupController?.abort(),8000);
        try {
          const res=await fetch('steam-profile.php',{method:'POST',body:new URLSearchParams(candidate.alias?{alias:candidate.alias}:{steamId64:candidate.steamId64}),credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:lookupController.signal});
          if(!res.ok) throw Error('Profile lookup'); data=await res.json();
        } finally {clearTimeout(timer);}
      }
      if(token!==lookupToken) return;
      if(!data || !validSteamId(data.steamId64) || (candidate.steamId64 && data.steamId64!==candidate.steamId64)) throw Error('Profile data');
      Object.assign(profile,{steamId64:data.steamId64,aliasName:typeof data.aliasName==='string'?data.aliasName.slice(0,128):'',avatar:safeAvatar(data.avatar),source:['stats-redirect','stats-profile'].includes(data.source)?data.source:'steam'});
      profileMessage='';drawPlayer();
    } catch { if(token===lookupToken){profileMessage=w(32);drawPlayer();} }
  }
  function requestProfile(raw) { profileRequest=loadProfile(raw);return profileRequest; }
  function render() {
    document.querySelector('#wizardTitle').textContent=w(0);
    document.querySelector('#wizardSubtitle').textContent=w(1);
    const steps={profile:2,categories:3,options:4,evidence:5,decision:6,result:7};
    document.querySelector('#wizardStep').textContent=w(steps[step]);
    document.querySelector('#wizardCount').textContent=reasons.length ? reasons.length+' · '+w(37) : '01 / OPN';
    panel.replaceChildren();panel.classList.remove('wizard-enter');void panel.offsetWidth;panel.classList.add('wizard-enter');drawPlayer();
    if(step==='profile') {
      heading(w(2));const form=el('form');const input=el('input');input.id='wizardProfileUrl';input.type='text';input.inputMode='url';input.autocomplete='off';input.spellcheck=false;input.maxLength=256;input.required=true;input.placeholder='https://steamcommunity.com/profiles/…';input.value=profileDraft;
      const fieldLabel=el('label',t('Steam profile URL'),'wizard-label');fieldLabel.htmlFor=input.id;
      input.oninput=()=>{profileDraft=input.value;input.setCustomValidity('');lookupToken++;lookupController?.abort();clearTimeout(lookupTimer);profile=null;profileMessage='';drawPlayer();lookupTimer=setTimeout(()=>requestProfile(profileDraft),350);};
      const next=button(w(8)+' →',()=>{},'wizard-action wizard-primary');next.type='submit';
      form.onsubmit=e=>{e.preventDefault();const p=parseSteamProfile(input.value);if(!p){input.setCustomValidity(t('Enter a valid SteamID64 or numeric profile URL.'));input.reportValidity();return;}if(sessionProfileUrl && sessionProfileUrl!==p.profileUrl){reasons=[];notes='';}sessionProfileUrl=p.profileUrl;profileDraft=input.value;if(!profile || profile.profileUrl!==p.profileUrl){clearTimeout(lookupTimer);requestProfile(input.value);}go('categories');};
      form.append(fieldLabel,input,actionRow(next));panel.append(form,el('p',t('Stored only in this browser. Saving does not submit a report.'),'wizard-help'));
    } else if(step==='categories') {
      heading(w(3));const list=el('div','','wizard-options');
      for(const key of ['avatar','name','content','spam','malicious','cheats']) list.append(option(t(routes[key]),()=>{
        branch=key;if(leaves[key]) choose(leaves[key],routes[key]);else go('options');
      },key));
      list.append(option(w(34),()=>{branch='conduct';go('options');},'conduct'),option(w(35),()=>{branch='other';go('options');},'other'));
      panel.append(list);back(()=>go(reasons.length?'decision':'profile'));
    } else if(step==='options') {
      heading(routes[branch]?t(routes[branch]):w(branch==='conduct'?34:35));const list=el('div','','wizard-options');
      const keys=branch==='spam'?['unsolicited','harassment']:branch==='malicious'?['impersonation','itemScam','accountTheft','compromised','suspiciousLinks']:null;
      if(keys) keys.forEach(key=>list.append(option(t(routes[key]),()=>choose(leaves[key],routes[key]),key,reasons.some(r=>r.id===leaves[key]))));
      else Object.keys(areas).filter(id=>branch==='cheats'?areas[id]==='cheating'||id==='cheatingTolerance':branch==='conduct'?['conduct','griefing'].includes(areas[id])&&id!=='cheatingTolerance':['automation','matchmaking'].includes(areas[id])).forEach(id=>list.append(option(categoryHelp[id].name,()=>choose(id,id==='cheatingTolerance'?'Report in the game':undefined),id,reasons.some(r=>r.id===id))));
      panel.append(list);const all=button(t('All categories'),()=>go('categories'),'wizard-back');all.id='wizardAllCategories';explain(all,t('Choose a different category for the same player.'));panel.append(all);
    } else if(step==='evidence') {
      heading(w(5));panel.append(el('strong',label(pending),'wizard-chosen'));
      const split=el('div','','wizard-split');split.dataset.split=pending.id;
      for(const [certainty,index] of [['confirmed',10],['suspected',11]]) {const b=button(w(index),()=>blink(b,()=>add({...pending,certainty})));b.dataset.certainty=certainty;explain(b,t(certainty==='confirmed'?'Confirmed — directly verifiable':'Suspected — indicators, not conclusive'));split.append(b);}
      panel.append(split,el('p',w(36),'wizard-help'));
      if(pending.id==='cheatingTolerance') panel.append(el('p',categoryHelp.cheatingTolerance.detection,'wizard-help'));
      back(()=>go('options'));
    } else if(step==='decision') {
      heading(w(37));const list=el('ul','','wizard-reasons');
      reasons.forEach(reason=>{const row=el('li');row.append(el('span',label(reason)+(['cheating','automation','matchmaking'].includes(areas[reason.id])||reason.id==='cheatingTolerance'?' · '+w(reason.certainty==='confirmed'?10:11):'')));const remove=button('×',()=>{reasons=reasons.filter(r=>r.id!==reason.id);go(reasons.length?'decision':'categories');},'wizard-remove');remove.setAttribute('aria-label',w(21)+': '+label(reason));row.append(remove);list.append(row);});
      const details=el('textarea');details.id='wizardNotes';details.rows=2;details.maxLength=4000;details.value=notes;details.oninput=()=>notes=details.value;
      const l=el('label',w(18),'wizard-label');l.htmlFor=details.id;
      const finish=button(w(13)+' →',finishReport,'wizard-action wizard-primary');finish.id='wizardFinish';
      const currentBranch=branch;
      const repeat=button('+ '+t('Another report in this category'),()=>{branch=currentBranch;go('options');});repeat.id='wizardRepeatCategory';explain(repeat,t('Add another reason from this category to the same player’s report.'));
      const all=button(t('All categories'),()=>go('categories'));all.id='wizardAllCategories';explain(all,t('Choose a different category for the same player.'));
      panel.append(list,l,details,actionRow(...(multipleBranches.includes(currentBranch)?[repeat]:[]),finish),actionRow(all));
    } else if(step==='result') {
      heading(w(7));const result=el('div','','wizard-result');
      const currentTexts=buildTexts();
      const values=[[15,currentTexts.routeText],[16,currentTexts.text],[17,currentTexts.comment]];
      values.forEach(([index,value])=>{const box=el('section');const header=el('header');const copy=button(t('Copy'),()=>copyText(value));copy.dataset.copyResult=String(index);header.append(el('h3',w(index)),copy);box.append(header);
        if(index===15) {const text=el('div',value,'wizard-route');text.id='wizardResultCategory';box.append(text);} else {const field=el('textarea');field.readOnly=true;field.value=value;field.id=index===16?'wizardResultReport':'wizardResultComment';field.setAttribute('aria-label',w(index));box.append(field);}result.append(box);});
      const restart=button(w(14)+' →',()=>{lookupToken++;lookupController?.abort();clearTimeout(lookupTimer);profile=null;profileDraft='';profileMessage='';reasons=[];notes='';sessionProfileUrl='';savedRecord=null;preparedFocus=true;go('profile');},'wizard-action wizard-primary');
      panel.append(result,actionRow(restart));notify(w(19));
    }
    if(step!=='profile') {const h=panel.querySelector('h2');h?.focus({preventScroll:true});if(h && (h.getBoundingClientRect().top<20 || h.getBoundingClientRect().bottom>innerHeight-30))h.scrollIntoView({block:'start',behavior:'instant'});}
    else if(preparedFocus){panel.querySelector('input')?.focus({preventScroll:true});preparedFocus=false;}
  }
  let preparedFocus=false;
  function buildTexts() {
    const main=primaryReason();
    const paths=[main].map(r=>{
      const route=routeFor(r);const parent=Object.entries(leaves).find(([,id])=>id===r.id)?.[0];
      const group=['unsolicited','harassment'].includes(parent)?routes.spam:['impersonation','itemScam','accountTheft','compromised','suspiciousLinks'].includes(parent)?routes.malicious:'';
      return group?t(group)+' → '+t(route):t(route);
    });
    const parts=reasons.map(r=>{
      const evidence=t('Evidence level: {status}',{status:w(r.certainty==='confirmed'?10:11)});
      const text=templates[r.id]?.report || t('I am reporting this Steam profile for: {category}.',{category:t(r.route)});
      return label(r)+' ('+evidence+'): '+text;
    });
    const text=profile.profileUrl+'\n\n'+parts.join('\n\n')+(notes.trim()?'\n\n'+w(48)+':\n'+notes.trim():'')+'\n\n'+t('Please review the available account, communication and match data as relevant.');
    const comment=reasons.map(r=>(r.certainty==='suspected'?w(11)+': ':'')+(templates[r.id]?.comment || t('I am reporting this Steam profile for: {category}.',{category:t(r.route)}))).join(' ');
    return {text,comment,routeText:paths.join('\n')};
  }
  async function finishReport() {
    if(busy || !profile || !reasons.length) return;
    busy=true;document.querySelector('#wizardFinish').disabled=true;notify(w(20));
    try {
      await profileRequest;
      const record={id:crypto.randomUUID(),...profile,createdAt:new Date().toISOString(),language:opnI18n.language,categories:reasons.map(r=>r.id),certainty:Object.fromEntries(reasons.map(r=>[r.id,r.certainty])),suggestion:routeFor(primaryReason()),observations:structuredClone(reasons),...buildTexts()};
      await reportStore('readwrite',store=>store.add(record));savedRecord=record;busy=false;go('result');
      renderReports().catch(()=>{});refreshBots();
    } catch {busy=false;document.querySelector('#wizardFinish').disabled=false;notify(w(38),true);}
  }
  async function copyText(value) {
    try {
      if(navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
      else {const field=el('textarea');field.value=value;field.className='temporary-copy-field';document.body.append(field);const ok=legacyCopy(field);field.remove();if(!ok) throw Error('clipboard');}
      showToast(w(39));return true;
    } catch {notify(w(49),true);return false;}
  }

  // One pending bot batch, shared by copy and mailto. Clearing never deletes report history.
  const bots=el('details','','wizard-bots');bots.id='wizardBots';
  const botsSummary=el('summary');const botsInfo=el('p','','wizard-help');
  const botCopy=button('',async()=>{try{const batch=await getBotBatch();if(!batch.length)return;if(await copyText(botMail(batch).full)){preparedIds=batch.map(r=>r.id);botClear.disabled=false;}}catch{notify(t('Storage unavailable'),true);}});botCopy.id='wizardCopyBots';
  const botMailLink=el('a','','wizard-action');botMailLink.id='wizardEmailBots';
  botMailLink.onclick=e=>{if(!botBatch.length){e.preventDefault();return;}preparedIds=botBatch.map(r=>r.id);botClear.disabled=false;notify(w(40));};
  const botClear=button('',async()=>{
    if(!preparedIds.length){notify(w(42),true);return;}
    if(!confirm(w(25))) return;
    botClear.disabled=true;const ids=[...preparedIds];
    try {
      await reportStore('readwrite',store=>{let last;for(const id of ids){const request=store.get(id);request.onsuccess=()=>{if(request.result)store.put({...request.result,botEmailClearedAt:new Date().toISOString()});};last=request;}return last;});
      preparedIds=[];notify(w(41));await refreshBots();
    } catch {botClear.disabled=false;notify(w(43),true);}
  });botClear.id='wizardClearBots';botClear.disabled=true;
  const mailPreview=el('textarea');mailPreview.id='wizardBotPreview';mailPreview.readOnly=true;mailPreview.rows=7;
  bots.append(botsSummary,botsInfo,actionRow(botCopy,botMailLink,botClear),mailPreview);document.querySelector('#wizardHistory').append(bots);
  const getBotBatch=async()=> (await readReports()).filter(r=>!r.botEmailClearedAt && r.categories?.some(id=>botCategories.includes(id))).sort((a,b)=>a.createdAt.localeCompare(b.createdAt));
  function botMail(batch) {
    const grouped=new Map();for(const r of batch){const key=r.steamId64 || r.profileUrl;if(!grouped.has(key))grouped.set(key,[]);grouped.get(key).push(r);}
    const body=[t('Please review the available account, communication and match data as relevant.'),...Array.from(grouped.values(),records=>records[0].profileUrl+'\n'+records.map(r=>new Date(r.createdAt).toISOString()+'\n'+r.text).join('\n\n'))].join('\n\n');
    const recipient='cs2team@valvesoftware.com',subject='boosting report';
    return {full:t('Recipient')+': '+recipient+'\n'+t('Subject')+': '+subject+'\n\n'+body,href:'mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)};
  }
  async function refreshBots() {
    const token=++botRefresh;
    try {const batch=await getBotBatch();if(token!==botRefresh)return;botBatch=batch;const mail=botMail(batch);botsSummary.textContent=w(27)+' ('+batch.length+')';botsInfo.textContent=batch.length?w(44):w(26);botCopy.textContent=w(22);botMailLink.textContent=w(23);botClear.textContent=w(24);botCopy.disabled=!batch.length;botMailLink.hidden=!batch.length;botMailLink.href=mail.href;mailPreview.value=batch.length?mail.full:'';mailPreview.hidden=!batch.length;mailPreview.setAttribute('aria-label',w(22));botClear.disabled=!preparedIds.length;explain(botCopy,t('Copy the recipient, subject and full pending bot report.'));explain(botClear,t('Clear the prepared bot batch after confirming that the email was sent. Keep the report history.'));} catch {botsInfo.textContent=t('Storage unavailable');}
  }
  // Suggestions are user-composed drafts opened in their default mail application.
  const feedback=el('details','','wizard-feedback');const summary=el('summary');const form=el('form');
  const feedbackLabel=el('label','','wizard-label');feedbackLabel.htmlFor='wizardFeedback';
  const feedbackText=el('textarea');feedbackText.id='wizardFeedback';feedbackText.rows=4;feedbackText.required=true;feedbackText.maxLength=4000;
  const feedbackSend=el('a','','wizard-action');feedbackSend.id='wizardFeedbackEmail';
  const updateFeedback=()=>{feedbackSend.href='mailto:hola@gofiodesign.eu?subject='+encodeURIComponent('OPN · '+w(28))+'&body='+encodeURIComponent(feedbackText.value.trim());};
  feedbackText.oninput=()=>{feedbackText.setCustomValidity('');updateFeedback();};
  feedbackSend.onclick=e=>{if(!feedbackText.value.trim()){e.preventDefault();feedbackText.setCustomValidity(w(31));feedbackText.reportValidity();}};
  form.onsubmit=e=>e.preventDefault();form.append(feedbackLabel,feedbackText,actionRow(feedbackSend));feedback.append(summary,form);document.querySelector('#wizardHistory').append(feedback);
  function extrasLanguage(){summary.textContent=w(28);feedbackLabel.textContent=w(29);feedbackSend.textContent=w(30);updateFeedback();refreshBots();}
  async function importLegacyBotQueues() {
    let keys;try{keys=Object.keys(localStorage).filter(key=>/^opnBotReports:\d{4}-\d{2}-\d{2}$/.test(key));}catch{return;}
    for(const key of keys) {
      let entries;try{entries=JSON.parse(localStorage.getItem(key));}catch{continue;}
      if(!Array.isArray(entries))continue;
      for(const entry of entries) {
        if(!entry || typeof entry.url!=='string')continue;
        const oldProfile=parseSteamProfile(entry.url);if(!oldProfile)continue;
        const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key+'|'+oldProfile.profileUrl)));
        bytes[6]=(bytes[6]&15)|80;bytes[8]=(bytes[8]&63)|128;
        const hex=[...bytes.slice(0,16)].map(b=>b.toString(16).padStart(2,'0')).join('');
        const id=[hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
        const marker='opnBotQueueImported:'+id;
        try{if(localStorage.getItem(marker))continue;}catch{}
        const categories=[...new Set((Array.isArray(entry.categories)?entry.categories:['farmingBot']).filter(category=>Object.hasOwn(templates,category)))];
        if(!categories.includes('farmingBot'))categories.push('farmingBot');
        const certainty=Object.fromEntries(categories.map(category=>[category,entry.certainty?.[category]==='confirmed'?'confirmed':'suspected']));
        const stamp=Date.parse(entry.addedAt || key.slice(-10));
        const record={id,...oldProfile,createdAt:Number.isFinite(stamp)?new Date(stamp).toISOString():new Date().toISOString(),language:opnI18n.language,categories,certainty,suggestion:routes.cheats,text:oldProfile.profileUrl+'\n\n'+composePrivateReport(categories,certainty),comment:categories.map(category=>templates[category].comment).join(' '),importedFrom:'daily-bot-queue',legacyQueueDate:key.slice(-10)};
        await reportStore('readwrite',store=>{const request=store.get(id);request.onsuccess=()=>{if(!request.result)store.add(record);};return request;});
        try{localStorage.setItem(marker,new Date().toISOString());}catch{}
      }
    }
    await renderReports();
  }
  opnI18n.onChange(()=>{render();extrasLanguage();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshBots();});
  document.addEventListener('opn-records-changed',refreshBots);
  document.querySelector('#recordList').addEventListener('click',()=>setTimeout(refreshBots,100));
  extrasLanguage();render();if(profileDraft)requestProfile(profileDraft);
  importLegacyBotQueues().catch(()=>notify(t('Storage unavailable'),true));
})();
