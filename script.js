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
// Animação magnética adaptada da barra da farmácia
(function () {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var grupos = [".menu-flutuante a", "#experiencia article", "#projetos article", ".tecnologias li", ".seguranca-lista li"];
  grupos.forEach(function (seletor) {
    var itens = Array.prototype.slice.call(document.querySelectorAll(seletor));
    itens.forEach(function (item) { item.classList.add("magnetico"); });
    itens.forEach(function (item) {
      item.addEventListener("pointermove", function (e) {
        var r = item.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        itens.forEach(function (outro) {
          var ro = outro.getBoundingClientRect();
          var dist = Math.hypot(e.clientX - (ro.left + ro.width / 2), e.clientY - (ro.top + ro.height / 2));
          var forca = Math.max(0, 1 - dist / 260);
          outro.style.setProperty("--ms", (1 + forca * 0.06).toFixed(3));
          if (outro === item) {
            outro.style.setProperty("--mx", (dx * 6).toFixed(1) + "px");
            outro.style.setProperty("--my", (dy * 5 - 2).toFixed(1) + "px");
          }
        });
      });
      item.addEventListener("pointerleave", function () {
        itens.forEach(function (outro) {
          outro.style.setProperty("--ms", "1");
          outro.style.setProperty("--mx", "0px");
          outro.style.setProperty("--my", "0px");
        });
      });
    });
  });
})();
