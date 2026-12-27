console.log('Скрипт загружен:', new Date().toISOString());

const btn = document.getElementById('my-btn');
const result = document.getElementById('result');

btn.addEventListener('click', () => {
  const messages = [
    'Ты нажал кнопку! 🎉',
    'Круто, что ты тут! 😎',
    'Сайт работает, скрипт свежий! 🚀',
    'GitHub Pages + Tailwind = красота! 🎨'
  ];
  const randomMsg = messages[Math.floor(Math.random() * messages.length)];
  result.textContent = randomMsg;
});
