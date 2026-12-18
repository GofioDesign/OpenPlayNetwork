chrome.action.onClicked.addListener(tab => {
  const page = new URL(chrome.runtime.getURL("index.html"));
  const profile = tab.url?.match(/^https:\/\/(?:www\.)?steamcommunity\.com\/(id\/[\w-]{1,64}|profiles\/\d{17})(?:[/?#]|$)/i);
  if (profile) page.hash = profile[1];
  chrome.tabs.create({ url: page.href });
});

function validProfileId(id) {
  return typeof id==='string' && /^\d{17}$/.test(id) && BigInt(id)>76561197960265728n && BigInt(id)<=76561202255233023n;
}

function idFromStatsUrl(value) {
  try {
    const url=new URL(value);
    if(url.protocol!=='https:')return null;
    const pattern=url.hostname==='csst.at'?/^\/profile\/(\d{17})\/?$/:url.hostname==='csstats.gg'?/^\/player\/(\d{17})\/?$/:null;
    const id=pattern?url.pathname.match(pattern)?.[1]:null;
    return validProfileId(id)?id:null;
  } catch{return null;}
}

async function lookupStatsProfile(path) {
  try {
    const response=await fetch('https://steamcommunity.rip/'+path,{credentials:'omit',redirect:'follow',cache:'no-store',signal:AbortSignal.timeout(6000)});
    const url=new URL(response.url);
    if(url.protocol!=='https:' || !['csst.at','csstats.gg'].includes(url.hostname))return null;
    const direct=idFromStatsUrl(response.url);
    if(direct)return {steamId64:direct,aliasName:'',avatar:'',source:'stats-redirect'};
    if(!response.ok)return null;
    const html=await response.text();
    const ids=[...new Set([...html.matchAll(/\bdata-steamid64\s*=\s*["'](\d{17})["']/gi)].map(match=>match[1]))];
    if(ids.length!==1 || !validProfileId(ids[0]))return null;
    const avatar=html.match(/<img\b[^>]*\bsrc=["'](https:\/\/avatars(?:\.[a-z0-9-]+)?\.steamstatic\.com\/[^"']+)["']/i)?.[1] || '';
    return {steamId64:ids[0],aliasName:'',avatar,source:'stats-profile'};
  } catch{return null;}
}

async function lookupSteamProfile(path) {
  const response = await fetch("https://steamcommunity.com/" + path + "/?xml=1", {
    credentials: "omit", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(7000)
  });
  if (!response.ok) return null;
  const xml = await response.text();
  const steamId64 = xml.match(/^\s*(?:<\?xml[^>]+>\s*)?<profile>\s*<steamID64>(\d{17})<\/steamID64>/)?.[1];
  if (!validProfileId(steamId64)) return null;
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

async function lookupProfile(path) {
  try {const profile=await lookupSteamProfile(path);if(profile)return profile;}catch{}
  return lookupStatsProfile(path);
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
