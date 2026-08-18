function saludar() {
    alert("funciona");
}

function modoOscuro() {
    let boton = document.getElementById("botonModo");

    
    if (document.body.style.backgroundColor === "black") {
        document.body.style.backgroundColor = "pink";
        document.body.style.color = "black";
    } else {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
    }
}

function bienvenida() {
    document.getElementById("mensajeBienvenida").textContent = 
    "¡Bienvenido/a a nuestro sitio web!";
}
function enviarMensaje() {
    let nombre = document.getElementById("nombrecontacto").value;

    if (nombre === "") {
        alert("Por favor, ingresa tu nombre.");
        return;

    }
    let email = document.getElementById("emailcontacto").value;
    if (email === "") {
        alert("Por favor, ingresa tu email.");
        return;
    }
    let mensaje = document.getElementById("mensajecontacto").value;
    if (mensaje === "") {
        alert("Por favor, ingresa tu mensaje.");
        return;
    }
    
    document.getElementById("mensajeExito").textContent = "Gracias por tu mensaje, " + nombre + ". Nos pondremos en contacto contigo pronto.";

 document.getElementById("nombrecontacto").value = "";
 document.getElementById("emailcontacto").value = "";
 document.getElementById("mensajecontacto").value = "";

}
