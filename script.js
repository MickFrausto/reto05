const button = document.getElementById('exploreBtn');
const messageBox = document.getElementById('messageBox');

button.addEventListener('click', () => {
  messageBox.textContent = 'Bienvenido a la práctica Git y GitHub';
  messageBox.classList.remove('pulse');
  void messageBox.offsetWidth;
  messageBox.classList.add('pulse');
});
