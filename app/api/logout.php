<?php
require_once __DIR__ . '/../auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    err('Método no permitido', 405);
}

close_sesion();     
res(['ok' => true]);