<?php

require __DIR__ . '/../auth.php';

use MongoDB\BSON\ObjectId;
use MongoDB\BSON\UTCDateTime;



$u = requireAuth();
$user = $u->_id;
$admin = isAdmin($u);
$users = $db->selectCollection('users'); // $db-> conexion.php
$projects = $db->selectCollection('projects');
$cards = $db->selectCollection('cards');

$accion = $_GET['accion'] ?? '';
$datos = json_decode(file_get_contents('php://input'), true) ?? [];


/*2026.12.09 -> adaptado a la cookie de JWT. Es decir sin sesiones de PHP

header('Content-Type: application/json; charset=utf-8');

function res ($datos, int $codigo = 200):void{
    http_response_code($codigo);
    echo json_encode($datos);
    exit;
};
//función para agilizar el código
function err (string $mensaje, int $codigo): void{
    res(['error' => $mensaje], $codigo);
};


$user = new Object($_SESSION['user_id']);

$cards = $db->selectCollection('cards'); //obtiene el objeto collection que está ligado a .cards
echo $cards;

$action = $_GET['accion'] ?? ''; //Para leer el parámetro de ?accion= de la URL. En caso contrario, se queda vacío

$datos = json_decode(file_get_contents('php://input'), true) ?? []; 
//convierte la petición en un array asociativo si está vacío, devuelve 
// null y lo sustituye por un array vacío

function toJSON(array $t): array{
    return [
        '_id' => (string) $t['_id'],
        'title' => $t['titulo'],
        'desc' => $t['desc'] ?? '',
        'state' => $t['estado'],
        'members' => array_map('strval', $t['members']??[]),
        'proyect' => isset($t['proyecto']) ? (string) $t['proyecto'] : null,
        'tasks' => array_map(fn($x) =>[ //array_map -> recorre las tareas embebidas. fn-> función flecha 
            '_id' => (string) $x['_id'],
            'name' => $x['nombre'],
            'completed' => $x['completada'],

        ], $t['tasks'] ?? []),
    ];
};

function idCard():ObjectId{ //Lee el id de la URL y lo convierte en un Objeto
    try{
        return new ObjectId($_GET['id'] ?? '');
    }catch(Exception $duendeID){
        error('El ID no es válido', 400);
    }
};

switch($action){
    case 'list':
        $list = $cards->find(['members' => $user])->toArray();
        res(array_map('toJSON', $list));
    case 'create':
        $title = trim($datos['title'] ?? '');
        if($title === '')err('El título es obligatorio', 400);
        $card = [
            'title' => $title,
            'desc' => trim($datos['desc'] ?? ''),
            'state' => 'idea',
            'admin' => $user,
            'members' => [$user],
            'project' => null,
            'tasks' => [],
            'created' => new UTCDateTime(),
        ];
        $result = $cards->insertOne($card); //guarda el documento en la coleccion
        $newId = $result->getInsertedId(); // preguntar por el id que le dio Mongo
        $card['_id'] = $newId; // y copia el id al array local
        res(toJSON($card), 201);
    case 'task': //similar a como se hizo el de crear tarjeta, pero con tareas
        $name = trim($datos['name'] ?? '');
        if($name === '')err('El nombre es obligatorio', 400);
        //Crea la tarea embebida
        $task = [ 
            '_id' => new ObjectId(),
            'name' => $name,
            'completed' => false,
        ];
        $res = $cards->updateOne(
            ['_id' => idCard(), 'members' => $user], //evita que alguien modifique tarjetas personas que tengan el id 
            ['$push' => ['tasks' => $task]] //Añade la tarea al final del array
        );
        if($res->getMatchedCount() === 0)err('No se ha encontrado la tarjeta indicada', 401);
        //getMatchedCount -> cuantos documentos cumplieron el filtro
        res([
            '_id' => (string) $task['_id'],
            'name' => $task['name'],
            'completed' => false,
        ], 201);

    case 'state':
        $state = $datos['state'] ?? '';
        if(!in_array($state, ['idea', 'todo', 'doing', 'done'], true)){
            err('El estado no es válido', 400);
        };
        $res = $cards->updateOne(
            ['_id' => idCard(), 'members' => $user],
            ['$set' => ['state' => $state]]
        );
        if($res->getMatchedCount() === 0)err('La tarjeta no se ha encontrado', 404);
        res(['ok' => true]);

    case 'share':
        $username = trim($datos['user'] ?? '');
        if($username === '')err('No has introducido el nombre de usuario', 400);

        $users = $db->selectCollection('users');
        $invited = $users->findOne(['user' => $username]);
        if(!$invited)err('No figura ningún usuario con ese username', 404);
        $res = $cards->updateOne(
            ['_id' => idCard(), 'user' => $user],
            ['$addToSet' => ['members' => $invited['_id']]]
        );
        if($res->getMatchedCount() === 0) err('La tarjeta no se ha encontrado', 404);

        res([
            '_id' =>(string) $invited['_id'],
            'user' => $invited['user'],
        ]);
    default:
        err('La acción no es valida', 400);
    
}
*/




?>