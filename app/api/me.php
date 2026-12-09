<?php
require_once __DIR__ . '/../auth.php';

$u = actual_user();
header('Cache-Control: no-store'); //no guarda la respuesta
res(['user' => $u ? $u->user : null]); //al devolverse como un objeto tiene que ser ->