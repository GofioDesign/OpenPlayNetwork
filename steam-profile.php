<?php
// Only query public Steam profiles. Never accept arbitrary URLs or follow redirects.
header('Content-Type: application/json');
header('Cache-Control: no-store');
$alias = $_POST['alias'] ?? '';
if (!is_string($alias) || !preg_match('/^[a-zA-Z0-9_-]{1,64}$/D', $alias)) {
    http_response_code(400);
    exit('{}');
}
$ch = curl_init('https://steamcommunity.com/id/' . rawurlencode($alias) . '/?xml=1');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => false,
    CURLOPT_CONNECTTIMEOUT => 3,
    CURLOPT_TIMEOUT => 6,
    CURLOPT_MAXFILESIZE => 2097152,
]);
$xml = curl_exec($ch);
if (curl_getinfo($ch, CURLINFO_HTTP_CODE) !== 200 || !$xml ||
    !preg_match('~^\s*(?:<\?xml[^>]+>\s*)?<profile>\s*<steamID64>([0-9]{17})</steamID64>~', $xml, $match)) {
    http_response_code(502);
    exit('{}');
}
echo json_encode(['steamId64' => $match[1]]);
