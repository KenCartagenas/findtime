<?php
    require 'db.php';
    header('Content-Type: application.json');

    $displayName = $_POST['displayname'] ?? '';
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';

    if(!$displayName || !$username || !$password) {
        echo json_encode(['success'=>false,'message'=>'All fields required']);
        exit;
    }

    $hashed = password_hash($password, PASSWORD_BCRYPT);

    try {
        $stmt = $pdo->prepare("
            INSERT INTO auth_user(displayname, username, password)
            VALUES(?, ?, ?)
        ");
        $stmt->execute([$displayName,$username,$hashed]);
        echo json_encode(['success'=>true,'message'=>'Signup Successful']);
    } catch(PDOException $e) {
        if($e->errorInfo[1] == 1062) {
            echo json_encode(['success'=>false,'message'=>'Username already exists']);
        } else {
            echo json_encode(['success'=>false,'message'=>'Error: '.$e->getMessage()]);
        }
    }
?>