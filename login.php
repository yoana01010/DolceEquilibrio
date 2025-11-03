
<?php
session_start();

$servername = "localhost";
$dbname = "register";
$dbuser = "root";
$dbpass = "";

$conn = new mysqli($servername, $dbuser, $dbpass, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $input_user = htmlspecialchars($_POST['usuario']);
    $input_pass = htmlspecialchars($_POST['password']);

    $sql = "SELECT * FROM users WHERE username = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $input_user);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();
        if (password_verify($input_pass, $user['password'])) {
            $_SESSION['username'] = $user['username'];
            header("Location: welcome.php");
            exit();
        } else {
            header("Location: El.html?error=Contraseña incorrecta");
            exit();
        }
    } else {
        header("Location: El.html?error=Usuario no existe");
        exit();
    }
}
$conn->close();
?>