<?php
    require 'db.php';
    session_start();
    header('Content-Type: application.json');
    if(isset($_SESSION['username'])) {
        echo json_encode(['loggedIn'=>true,'new'=>$_SESSION['new']]);
    } else {
        echo json_encode(['loggedIn'=>false]);
    }
    exit();
?>