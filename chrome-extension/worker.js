chrome.action.onClicked.addListener(tab => {
  const page = new URL(chrome.runtime.getURL("index.html"));
  const profile = tab.url?.match(/^https:\/\/(?:www\.)?steamcommunity\.com\/(id\/[\w-]{1,64}|profiles\/\d{17})(?:[/?#]|$)/i);
  if (profile) page.hash = profile[1];
  chrome.tabs.create({ url: page.href });
});

async function lookupProfile(path) {
  const response = await fetch("https://steamcommunity.com/" + path + "/?xml=1", {
    credentials: "omit", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(7000)
  });
  if (!response.ok) return null;
  const xml = await response.text();
  const steamId64 = xml.match(/^\s*(?:<\?xml[^>]+>\s*)?<profile>\s*<steamID64>(\d{17})<\/steamID64>/)?.[1];
  if (!steamId64) return null;
  const field = name => {
    const raw = xml.match(new RegExp('<' + name + '>([\\s\\S]*?)</' + name + '>'))?.[1] || '';
    if (raw.startsWith('<![CDATA[') && raw.endsWith(']]>')) return raw.slice(9,-3);
    return raw.replace(/&#(x[0-9a-f]+|[0-9]+);|&(amp|lt|gt|quot|apos);/gi, (whole, numeric, named) => {
      if (numeric) {const n = numeric[0].toLowerCase()==='x' ? parseInt(numeric.slice(1),16) : Number(numeric);return n>0 && n<=0x10ffff ? String.fromCodePoint(n) : '';}
      return {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[named.toLowerCase()];
    });
  };
  return {steamId64, aliasName:field('steamID').slice(0,128), avatar:field('avatarMedium') || field('avatarFull')};
}

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (sender.id !== chrome.runtime.id || !['resolve','profile-card'].includes(message?.type)) return;
  let path;
  if (typeof message.alias === 'string' && /^[\w-]{1,64}$/.test(message.alias)) path='id/'+message.alias;
  else if (message.type==='profile-card' && typeof message.steamId64==='string' && /^\d{17}$/.test(message.steamId64)) path='profiles/'+message.steamId64;
  else return;
  lookupProfile(path).then(data => reply(message.type==='resolve' ? data?.steamId64 || null : data), () => reply(null));
  return true;
});
importScripts("steam-auth.js");
