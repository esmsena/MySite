document.documentElement.classList.add('js');

// Menu mobile
const botaoMenu = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');

function fecharMenu() {
  menu.classList.remove('aberto');
  botaoMenu.setAttribute('aria-expanded', 'false');
  botaoMenu.setAttribute('aria-label', 'Abrir menu');
}

botaoMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  botaoMenu.setAttribute('aria-expanded', String(aberto));
  botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', fecharMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharMenu(); });

// Borda do topo ao rolar
const topo = document.querySelector('.topo');
const marcarRolagem = () => topo.classList.toggle('rolou', window.scrollY > 8);
window.addEventListener('scroll', marcarRolagem, { passive: true });
marcarRolagem();

// Animação de entrada
const revelaveis = document.querySelectorAll('.revelar');
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        obs.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });
  revelaveis.forEach((el) => obs.observe(el));
} else {
  revelaveis.forEach((el) => el.classList.add('visivel'));
}

// Link ativo no menu
const linksMenu = [...menu.querySelectorAll('a[href^="#"]')];
const secoes = linksMenu
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const obsSecoes = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      linksMenu.forEach((link) =>
        link.classList.toggle('ativo', link.getAttribute('href') === '#' + entrada.target.id)
      );
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach((s) => obsSecoes.observe(s));

// Ano no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();
