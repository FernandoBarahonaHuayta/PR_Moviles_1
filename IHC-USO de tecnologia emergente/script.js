
// ABRIR VENTANAS
function openModal(id) {
  document.getElementById(id).style.display = "flex";
}

// CERRAR VENTANAS
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// CAMBIAR ENTRE LOGIN Y REGISTRO
function switchModal(oldId, newId) {
  closeModal(oldId);
  openModal(newId);
}

// INICIO DE SESIÓN DEMOSTRATIVO
function loginDemo(event) {
  event.preventDefault();

  document.getElementById("loginMessage").textContent =
    "Inicio de sesión simulado correctamente.";
}

// REGISTRO DEMOSTRATIVO
function registerDemo(event) {
  event.preventDefault();

  const owner = document.getElementById("owner").value;
  const petName = document.getElementById("petName").value;

  document.getElementById("registerMessage").textContent =
    "¡Bienvenido " + owner +
    "! Tu mascota " + petName +
    " ya tiene un perfil de demostración.";
}

// SIMULACIÓN DE PAGO
function payDemo(event) {
  event.preventDefault();

  document.getElementById("paymentMessage").textContent =
    "Pago de prueba simulado. No se realizó ningún cobro.";
}

// DAR ME GUSTA
function likePet(name) {
  document.getElementById("matchMessage").textContent =
    "❤️ ¡Te gusta " + name +
    "! Interacción de demostración.";
}

// PASAR A OTRA MASCOTA
function skipPet(button) {
  button.closest(".card").remove();

  document.getElementById("matchMessage").textContent =
    "¡Vamos a descubrir otra mascota!";
}

// MÓDULOS TECNOLÓGICOS
function demo(type) {
  alert(
    type +
    ": módulo demostrativo. Requiere integración tecnológica adicional."
  );
}
