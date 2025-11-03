<?php
session_start();

$servername = "localhost";
$dbname = "register";
$dbuser = "root";
$dbpass = "";

// Crear conexión
$conn = new mysqli($servername, $dbuser, $dbpass, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $input_user = htmlspecialchars($_POST['usuario']);
    $input_pass = htmlspecialchars($_POST['password']);

    // Verifica si el usuario ya existe
    $sql = "SELECT * FROM users WHERE username = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $input_user);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        // Usuario ya existe
        header("Location: Registro.html?error=Usuario ya existe");
        exit();
    } else {
        // Guardar contraseña con hash
        $hashed_pass = password_hash($input_pass, PASSWORD_DEFAULT);

        // Insertar usuario
        $sql_insert = "INSERT INTO users (username, password) VALUES (?, ?)";
        $stmt_insert = $conn->prepare($sql_insert);
        $stmt_insert->bind_param("ss", $input_user, $hashed_pass);

        if ($stmt_insert->execute()) {
            // Registro exitoso, redirige al inicio de sesión
            header("Location: El.html?registro=exitoso");
            exit();
        } else {
            echo "Error al registrar: " . $stmt_insert->error;
        }
        $stmt_insert->close();
    }
    $stmt->close();
}
$conn->close();
?>