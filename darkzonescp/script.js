// Hamburger Mobile - Menu Lateral
const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');
hamburger.addEventListener('click', () => {
  menu.classList.toggle('active');
});

// Fechar menu ao clicar em link
document.querySelectorAll('.menu li a').forEach(link => {
  link.addEventListener('click', () => {
    if(window.innerWidth <= 768) menu.classList.remove('active');
  });
});

// Back to Top
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.style.display = window.scrollY > 300 ? 'block' : 'none';
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top:0, behavior:'smooth' });
});

// Cookies
const cookiesPopup = document.getElementById('cookies');
const acceptCookiesBtn = document.getElementById('acceptCookies');
if(localStorage.getItem('cookiesAccepted') === 'true') {
  cookiesPopup.style.display = 'none';
}
acceptCookiesBtn.addEventListener('click', () => {
  cookiesPopup.style.display = 'none';
  localStorage.setItem('cookiesAccepted','true');
});

// Abrir links dos botões em nova aba
document.querySelectorAll('button.cta').forEach(btn => {
  btn.addEventListener('click', () => {
    const link = btn.getAttribute('data-link');
    if(link) window.open(link, '_blank');
  });
});

// Alternar tema claro/escuro
const toggleBtn = document.getElementById('toggleTheme');
const body = document.body;

// Verificar tema salvo no navegador
if(localStorage.getItem('theme')){
  body.className = localStorage.getItem('theme');
  toggleBtn.textContent = body.classList.contains('dark-mode') ? "🌙" : "☀️";
}

// Alternar tema e salvar no localStorage
toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  body.classList.toggle('light-mode');
  localStorage.setItem('theme', body.className);
  toggleBtn.textContent = body.classList.contains('dark-mode') ? "🌙" : "☀️";
});

// Neon hover para links da sidebar
document.querySelectorAll('.sidebar a').forEach(link => {
  link.addEventListener('mouseenter', () => {
    link.style.textShadow = `0 0 10px ${getComputedStyle(document.body).getPropertyValue('--accent')}, 0 0 20px ${getComputedStyle(document.body).getPropertyValue('--accent')}`;
  });
  link.addEventListener('mouseleave', () => {
    link.style.textShadow = 'none';
  });
});
