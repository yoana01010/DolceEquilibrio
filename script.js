function validarFormulario() {
    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    if (usuario === "" || password === "") {
        alert("Por favor, complete todos los campos.");
        return false;
    }
    if (!/[a-zA-Z]/.test(usuario)) {
        alert("El usuario debe contener al menos una letra.");
        return false;
    }
    if (usuario.length < 8 || usuario.length > 16) {
        alert("El usuario debe tener entre 8 y 16 caracteres.");
        return false;
    }
    if (password.length < 8 || password.length > 16) {
        alert("La contraseña debe tener entre 8 y 16 caracteres.");
        return false;
    }
    if (!/\d/.test(password)) {
        alert("La contraseña debe contener al menos un número.");
        return false;
    }
    alert(`Bienvenido, ${usuario}`);
    window.location.href = "index.html";
    return false;
}
