(function () {
  var raiz = document.documentElement;
  var topo = document.querySelector(".topo");
  var botaoMenu = document.querySelector(".menu-toggle");
  var menu = document.querySelector("#menu-principal");
  var mobileMenu = window.matchMedia("(max-width: 859px)");
  var movimentoReduzido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  raiz.classList.add("js");

  if (botaoMenu && menu) {
    var overflowAntesDoMenu = "";

    function definirMenuAberto(aberto, devolverFoco) {
      botaoMenu.setAttribute("aria-expanded", String(aberto));
      botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
      menu.classList.toggle("menu-aberto", aberto);
      if (topo) topo.classList.toggle("menu-mobile-aberto", aberto);

      if (mobileMenu.matches) {
        menu.setAttribute("aria-hidden", String(!aberto));
        menu.inert = !aberto;
      } else {
        menu.removeAttribute("aria-hidden");
        menu.inert = false;
      }

      if (aberto) {
        overflowAntesDoMenu = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        var primeiroLink = menu.querySelector("a[href]");
        if (primeiroLink) primeiroLink.focus();
      } else {
        document.body.style.overflow = overflowAntesDoMenu;
        if (devolverFoco) botaoMenu.focus();
      }
    }

    definirMenuAberto(false, false);
    raiz.classList.add("menu-pronto");

    botaoMenu.addEventListener("click", function () {
      var aberto = botaoMenu.getAttribute("aria-expanded") === "true";
      definirMenuAberto(!aberto, false);
    });

    menu.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) {
        definirMenuAberto(false, true);
      }
    });

    document.addEventListener("keydown", function (evento) {
      if (botaoMenu.getAttribute("aria-expanded") !== "true") return;

      if (evento.key === "Escape") {
        definirMenuAberto(false, true);
        return;
      }

      if (evento.key === "Tab") {
        var linksDoMenu = menu.querySelectorAll("a[href]");
        var primeiroFoco = botaoMenu;
        var ultimoFoco = linksDoMenu[linksDoMenu.length - 1];

        if (evento.shiftKey && document.activeElement === primeiroFoco) {
          evento.preventDefault();
          ultimoFoco.focus();
        } else if (!evento.shiftKey && document.activeElement === ultimoFoco) {
          evento.preventDefault();
          primeiroFoco.focus();
        }
      }
    });

    var sincronizarMenuResponsivo = function () {
      if (!mobileMenu.matches && botaoMenu.getAttribute("aria-expanded") === "true") {
        definirMenuAberto(false, false);
      } else if (!botaoMenu.getAttribute("aria-expanded") || !mobileMenu.matches) {
        definirMenuAberto(false, false);
      }
    };

    if (mobileMenu.addEventListener) {
      mobileMenu.addEventListener("change", sincronizarMenuResponsivo);
    } else {
      mobileMenu.addListener(sincronizarMenuResponsivo);
    }
  }

  var animados = document.querySelectorAll(".anima");

  if (movimentoReduzido) {
    for (var i = 0; i < animados.length; i++) {
      animados[i].classList.add("visivel");
    }
    document.body.classList.add("carregado");
    raiz.classList.add("animacoes-prontas");
    return;
  }

  var alvos = document.querySelectorAll("main .secao .anima, .rodape .anima");
  if (!("IntersectionObserver" in window)) {
    for (var j = 0; j < alvos.length; j++) {
      alvos[j].classList.add("visivel");
    }
  } else {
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
  }

  raiz.classList.add("animacoes-prontas");

  var iniciarEntrada = function (reiniciar) {
    if (reiniciar) {
      raiz.classList.add("reiniciando-entrada");
      document.body.classList.remove("carregado");
      void document.body.offsetHeight;

      requestAnimationFrame(function () {
        raiz.classList.remove("reiniciando-entrada");
        requestAnimationFrame(function () {
          document.body.classList.add("carregado");
        });
      });
      return;
    }

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.body.classList.add("carregado");
      });
    });
  };

  window.addEventListener("pageshow", function (evento) {
    iniciarEntrada(evento.persisted);
  });
})();
