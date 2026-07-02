// Espera a que el contenido del DOM esté listo para interactuar.
document.addEventListener('DOMContentLoaded', () => {
  // Selecciona el botón y el área donde se mostrará el mensaje.
  const button = document.getElementById('welcomeButton');
  const message = document.getElementById('welcomeMessage');

  // Verifica que los elementos existan antes de asignar eventos.
  if (button && message) {
    button.addEventListener('click', () => {
      // Muestra el mensaje solicitado al usuario.
      message.textContent = '¡Bienvenido a la práctica de Git y GitHub!';
    });
  }
});
