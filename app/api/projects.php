<?php

require __DIR__ . '/../auth.php';

use MongoDB\BSON\ObjectId;
use MongoDB\BSON\UTCDateTime;

$u = requireAuth();
$user = $u->_id;
$admin = isAdmin($u);
$users = $db->selectCollection('users'); // $db-> conexion.php
$projects = $db->selectCollection('projects');

$accion = $_GET['accion'] ?? '';
$datos = json_decode(file_get_contents('php://input'), true) ?? [];