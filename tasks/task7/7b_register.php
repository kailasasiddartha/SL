<?php
$conn = new mysqli("localhost", "root", "", "userdatabasenew");
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
if (isset($_POST['register'])) {
    $username = $_POST['username'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $email = $_POST['email'];
    $sql = "INSERT INTO users (username, password, email)  VALUES (?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sss", $username, $password, $email);
    if ($stmt->execute()) {
        echo "Registration successful!";
    } else {
        echo "Registration failed!";
    }
}
?>
<h2>User Registration</h2>
<form method="POST">
    Username:    <input type="text" name="username" required><br><br>
    Password:    <input type="password" name="password" required><br><br>
    Email:    <input type="email" name="email" required><br><br>
    <input type="submit" name="register" value="Register">
</form>
