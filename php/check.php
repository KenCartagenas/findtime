<?php
    require 'db.php';
    header('Content-Type: application.json');

    $username = $_POST[''] ?? '';

    $stmt = $pdo->prepare("SELECT * FROM auth_user WHERE username=?");
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if(!$user) {
        echo json_encode(['success'=>false,'message'=>'Username not found']);
        exit();
    } else {
        echo json_encode(['success'=>true]);
        exit();
    }
?>