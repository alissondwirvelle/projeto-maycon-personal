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

    var carrosselResultados = document.querySelector("#resultados .grade-resultados");
    var indicadoresResultados = document.querySelectorAll(".indicador-resultado");
    var setaAnterior = document.querySelector(".seta-anterior");
    var setaProxima = document.querySelector(".seta-proxima");
    var mediaMobileResultados = window.matchMedia("(max-width: 899px)");

    if (carrosselResultados) {
      var atualizarIndicadorResultado = function () {
        var cartoes = carrosselResultados.querySelectorAll(".resultado-foto");
        var indiceAtivo = 0;
        var distanciaMenor = Number.POSITIVE_INFINITY;

        if (mediaMobileResultados.matches) {
          var centroCarrossel = carrosselResultados.scrollLeft + (carrosselResultados.clientWidth / 2);

          for (var indiceCartao = 0; indiceCartao < cartoes.length; indiceCartao++) {
            var cartao = cartoes[indiceCartao];
            var centroCartao = cartao.offsetLeft + (cartao.offsetWidth / 2);
            var distancia = Math.abs(centroCarrossel - centroCartao);

            if (distancia < distanciaMenor) {
              distanciaMenor = distancia;
              indiceAtivo = indiceCartao;
            }
          }
        }

        for (var indiceIndicador = 0; indiceIndicador < indicadoresResultados.length; indiceIndicador++) {
          var indicadorAtivo = indiceIndicador === indiceAtivo;
          indicadoresResultados[indiceIndicador].classList.toggle("ativo", indicadorAtivo);
          indicadoresResultados[indiceIndicador].setAttribute("aria-pressed", String(indicadorAtivo));
        }

        if (setaAnterior) setaAnterior.disabled = !mediaMobileResultados.matches || indiceAtivo === 0;
        if (setaProxima) setaProxima.disabled = !mediaMobileResultados.matches || indiceAtivo === cartoes.length - 1;
      };

      var rolagemPendente = null;
      carrosselResultados.addEventListener("scroll", function () {
        if (rolagemPendente) cancelAnimationFrame(rolagemPendente);
        rolagemPendente = requestAnimationFrame(atualizarIndicadorResultado);
      }, { passive: true });

      indicadoresResultados.forEach(function (indicador) {
        indicador.addEventListener("click", function () {
          if (!mediaMobileResultados.matches) return;
          var cartoes = carrosselResultados.querySelectorAll(".resultado-foto");
          var indice = Number(indicador.dataset.indice);
          var cartao = cartoes[indice];

          if (cartao) {
            carrosselResultados.scrollTo({
              left: cartao.offsetLeft - ((carrosselResultados.clientWidth - cartao.offsetWidth) / 2),
              behavior: movimentoReduzido ? "auto" : "smooth"
            });
          }
        });
      });

      var navegarResultados = function (direcao) {
        if (!mediaMobileResultados.matches) return;
        var cartoes = carrosselResultados.querySelectorAll(".resultado-foto");
        var indiceAtual = 0;
        var distanciaMenor = Number.POSITIVE_INFINITY;

        for (var indiceCartao = 0; indiceCartao < cartoes.length; indiceCartao++) {
          var cartao = cartoes[indiceCartao];
          var centroCartao = cartao.offsetLeft + (cartao.offsetWidth / 2);
          var centroCarrossel = carrosselResultados.scrollLeft + (carrosselResultados.clientWidth / 2);
          var distancia = Math.abs(centroCarrossel - centroCartao);
          if (distancia < distanciaMenor) {
            distanciaMenor = distancia;
            indiceAtual = indiceCartao;
          }
        }

        var destino = Math.max(0, Math.min(cartoes.length - 1, indiceAtual + direcao));
        var cartaoDestino = cartoes[destino];
        if (cartaoDestino) {
          carrosselResultados.scrollTo({
            left: cartaoDestino.offsetLeft - ((carrosselResultados.clientWidth - cartaoDestino.offsetWidth) / 2),
            behavior: movimentoReduzido ? "auto" : "smooth"
          });
        }
      };

      if (setaAnterior) setaAnterior.addEventListener("click", function () { navegarResultados(-1); });
      if (setaProxima) setaProxima.addEventListener("click", function () { navegarResultados(1); });

      if (mediaMobileResultados.addEventListener) {
        mediaMobileResultados.addEventListener("change", atualizarIndicadorResultado);
      } else {
        mediaMobileResultados.addListener(atualizarIndicadorResultado);
      }

      atualizarIndicadorResultado();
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
