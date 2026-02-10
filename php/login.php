<?php
    require 'db.php';
    session_start();
    header('Content-Type: application.json');

    $usn = $_POST['username'] ?? '';
    $pass = $_POST['password'] ?? '';

    $stmt = $pdo->prepare("SELECT * FROM auth_user WHERE username=?");
    $stmt->execute([$usn]);
    $user = $stmt->fetch();

    if(!$user || !password_verify($pass, $user['password'])) {
        echo json_encode(['success'=>false,'message'=>'Wrong password or username']);
        exit();
    }

    $_SESSION['user_id'] = $user['id'];
    $_SESSION['username'] = $user['username'];
    $_SESSION['new'] = $user['newuser'];

    echo json_encode([
        'success'=>true,
        'message'=>'Successfully Logged In',
        'newuser'=>$user['newuser']
    ]);
    exit();
?>