<?php
// Same-origin in production needs no CORS. Cross-origin requests are only allowed
// from the origins listed here (add your dev/prod domains).
$allowed_origins = ['http://localhost:5173', 'https://talkamo.com', 'https://www.talkamo.com'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed_origins, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header('Access-Control-Allow-Credentials: true');
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
