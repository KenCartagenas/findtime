<?php
    require 'db.php';

    $newpassword = $_POST['newpassword'];
    $username = $_POST['username'];
    $hashed = password_hash($newpassword, PASSWORD_BCRYPT);
    $stmt = $pdo->prepare("UPDATE auth_user SET password = ? WHERE username = ?");
    $stmt->execute([$hashed,$username]);
    echo 'OK';
?>