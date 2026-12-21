(function () {
  var raiz = document.documentElement;
  var botaoMenu = document.querySelector(".menu-toggle");
  var menu = document.querySelector("#menu-principal");
  var movimentoReduzido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  raiz.classList.add("js");

  if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
      var aberto = botaoMenu.getAttribute("aria-expanded") === "true";
      botaoMenu.setAttribute("aria-expanded", String(!aberto));
      botaoMenu.setAttribute("aria-label", aberto ? "Abrir menu" : "Fechar menu");
      menu.classList.toggle("menu-aberto", !aberto);
    });

    menu.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) {
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
        menu.classList.remove("menu-aberto");
      }
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") {
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
        menu.classList.remove("menu-aberto");
        botaoMenu.focus();
      }
    });
  }

  var animados = document.querySelectorAll(".anima");

  if (movimentoReduzido) {
    for (var i = 0; i < animados.length; i++) {
      animados[i].classList.add("visivel");
    }
    document.body.classList.add("carregado");
    return;
  }

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.body.classList.add("carregado");
    });
  });

  var alvos = document.querySelectorAll(".topo .anima, main .secao .anima, .rodape .anima");
  if (!("IntersectionObserver" in window)) {
    for (var j = 0; j < alvos.length; j++) {
      alvos[j].classList.add("visivel");
    }
    return;
  }

  var observador = new IntersectionObserver(function (entradas, instancia) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        instancia.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

  for (var k = 0; k < alvos.length; k++) {
    observador.observe(alvos[k]);
  }
})();
