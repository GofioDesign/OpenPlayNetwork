const endpoint = "https://steamcommunity.com/openid/login";
const ns = "http://specs.openid.net/auth/2.0";
const identifier = ns + "/identifier_select";

async function steamLogin() {
  const callback = chrome.identity.getRedirectURL("steam/" + crypto.randomUUID());
  const request = new URL(endpoint);
  request.search = new URLSearchParams({
    "openid.ns": ns, "openid.mode": "checkid_setup",
    "openid.realm": chrome.identity.getRedirectURL(), "openid.return_to": callback,
    "openid.claimed_id": identifier, "openid.identity": identifier
  });
  const result = await chrome.identity.launchWebAuthFlow({url: request.href, interactive:true});
  const response = new URL(result);
  const fields = response.searchParams;
  const get = name => fields.get("openid." + name);
  const signed = new Set((get("signed") || "").split(","));
  const id = get("claimed_id")?.match(/^https:\/\/steamcommunity\.com\/openid\/id\/(\d{17})$/)?.[1];
  if (response.origin + response.pathname !== callback || get("return_to") !== callback ||
      get("ns") !== ns || get("mode") !== "id_res" || get("op_endpoint") !== endpoint ||
      !id || get("identity") !== get("claimed_id") ||
      !["op_endpoint","claimed_id","identity","return_to","response_nonce","assoc_handle"].every(k => signed.has(k))) {
    throw Error("Steam response rejected");
  }
  const check = new URLSearchParams();
  for (const [k,v] of fields) {
    if (!k.startsWith("openid.") || check.has(k)) throw Error("Invalid OpenID field");
    check.set(k,v);
  }
  check.set("openid.mode","check_authentication");
  const validation = await fetch(endpoint, {method:"POST",body:check,credentials:"omit",redirect:"error",signal:AbortSignal.timeout(15000)});
  if (!validation.ok || !/^is_valid:true\r?$/m.test(await validation.text())) throw Error("Steam validation failed");
  await chrome.storage.session.set({steamReporter:id});
  return id;
}
chrome.runtime.onMessage.addListener((message,sender,reply)=>{
  if (message?.type !== "steam-login" || sender.id !== chrome.runtime.id ||
      sender.url?.split("#")[0] !== chrome.runtime.getURL("index.html")) return;
  steamLogin().then(reply,()=>reply(null));
  return true;
});
