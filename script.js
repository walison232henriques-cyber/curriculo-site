// Animação ao rolar a página
// Primeiro, coloca a classe "revelar" em todas as seções
const secoes = document.querySelectorAll("section");
secoes.forEach(function (secao) {
  secao.classList.add("revelar");
});

// Depois, observa quando cada seção aparece na tela
const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });

secoes.forEach(function (secao) {
  observador.observe(secao);
});