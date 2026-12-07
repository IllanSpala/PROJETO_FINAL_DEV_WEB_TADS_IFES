document.addEventListener("DOMContentLoaded", () => {
  iniciarMenuMobile();
  iniciarAcordeao();
  iniciarFiltroEBusca();
  iniciarDetalhesCards();
  iniciarContadorCaracteres();
  iniciarFormulario();
  iniciarBotaoVoltarTopo();
});

/* Menu mobile */
function iniciarMenuMobile() {
  const botaoMenu = document.querySelector("#botao-menu");
  const navegacao = document.querySelector("#menu-navegacao");

  if (!botaoMenu || !navegacao) {
    return;
  }

  const alternarMenu = (forcarFechar = false) => {
    const abertoAtual = botaoMenu.getAttribute("aria-expanded") === "true";
    const proximoEstado = forcarFechar ? false : !abertoAtual;

    botaoMenu.setAttribute("aria-expanded", String(proximoEstado));
    botaoMenu.setAttribute(
      "aria-label",
      proximoEstado ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );
    navegacao.classList.toggle("aberta", proximoEstado);
  };

  botaoMenu.addEventListener("click", () => {
    alternarMenu();
  });

  const linksMenu = navegacao.querySelectorAll("a");
  linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
      alternarMenu(true);
    });
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      alternarMenu(true);
    }
  });
}

/* Acordeão de conceitos */
function iniciarAcordeao() {
  const botoesAcordeao = document.querySelectorAll(".acordeao-botao");

  if (botoesAcordeao.length === 0) {
    return;
  }

  botoesAcordeao.forEach((botao) => {
    botao.addEventListener("click", () => {
      const painelId = botao.getAttribute("aria-controls");
      const painel = painelId ? document.getElementById(painelId) : null;
      const icone = botao.querySelector(".acordeao-icone");

      if (!painel) {
        return;
      }

      const estaAberto = botao.getAttribute("aria-expanded") === "true";
      const novoEstado = !estaAberto;

      botao.setAttribute("aria-expanded", String(novoEstado));
      painel.hidden = !novoEstado;

      if (icone) {
        icone.textContent = novoEstado ? "−" : "+";
      }
    });
  });
}

/* Filtro por categoria e busca */
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function iniciarFiltroEBusca() {
  const campoBusca = document.querySelector("#busca-casos");
  const botoesFiltro = document.querySelectorAll(".btn-filtro");
  const cards = document.querySelectorAll(".card-caso");
  const contador = document.querySelector("#contador-casos");
  const estadoVazio = document.querySelector("#sem-resultados");
  const botaoLimpar = document.querySelector("#limpar-filtros");

  if (!campoBusca || botoesFiltro.length === 0 || cards.length === 0) {
    return;
  }

  let categoriaAtiva = "todos";
  const totalCasos = cards.length;

  const aplicarFiltros = () => {
    const termo = normalizarTexto(campoBusca.value.trim());
    let visiveis = 0;

    cards.forEach((card) => {
      const categoriaCard = card.dataset.categoria || "";
      const textoCard = normalizarTexto(card.textContent || "");

      const combinaCategoria =
        categoriaAtiva === "todos" || categoriaCard === categoriaAtiva;
      const combinaBusca = termo === "" || textoCard.includes(termo);
      const deveMostrar = combinaCategoria && combinaBusca;

      card.hidden = !deveMostrar;

      if (deveMostrar) {
        visiveis += 1;
      }
    });

    if (contador) {
      if (visiveis === 0) {
        contador.textContent = "Nenhum caso corresponde aos filtros atuais.";
      } else if (visiveis === 1) {
        contador.textContent = `Exibindo 1 de ${totalCasos} casos mapeados.`;
      } else {
        contador.textContent = `Exibindo ${visiveis} de ${totalCasos} casos mapeados.`;
      }
    }

    if (estadoVazio) {
      estadoVazio.hidden = visiveis > 0;
    }
  };

  campoBusca.addEventListener("input", aplicarFiltros);

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      categoriaAtiva = botao.dataset.categoria || "todos";

      botoesFiltro.forEach((item) => {
        const ativo = item === botao;
        item.classList.toggle("ativo", ativo);
        item.setAttribute("aria-pressed", String(ativo));
      });

      aplicarFiltros();
    });
  });

  if (botaoLimpar) {
    botaoLimpar.addEventListener("click", () => {
      campoBusca.value = "";
      categoriaAtiva = "todos";

      botoesFiltro.forEach((item) => {
        const ativo = item.dataset.categoria === "todos";
        item.classList.toggle("ativo", ativo);
        item.setAttribute("aria-pressed", String(ativo));
      });

      aplicarFiltros();
      campoBusca.focus();
    });
  }
}

/* Detalhes dos cards */
function iniciarDetalhesCards() {
  const botoesDetalhes = document.querySelectorAll(".btn-detalhes");

  if (botoesDetalhes.length === 0) {
    return;
  }

  botoesDetalhes.forEach((botao) => {
    botao.addEventListener("click", () => {
      const alvoId = botao.getAttribute("aria-controls");
      const blocoDetalhes = alvoId ? document.getElementById(alvoId) : null;

      if (!blocoDetalhes) {
        return;
      }

      const expandido = botao.getAttribute("aria-expanded") === "true";
      const novoEstado = !expandido;

      blocoDetalhes.hidden = !novoEstado;
      botao.setAttribute("aria-expanded", String(novoEstado));
      botao.textContent = novoEstado ? "Ver menos" : "Ver mais";
    });
  });
}

/* Contador de caracteres */
function atualizarContadorCaracteres() {
  const campoMensagem = document.querySelector("#mensagem");
  const contador = document.querySelector("#contador-caracteres");

  if (!campoMensagem || !contador) {
    return;
  }

  const maximo = Number(campoMensagem.getAttribute("maxlength")) || 500;
  const atual = campoMensagem.value.length;

  contador.textContent = `${atual} / ${maximo} caracteres`;
  contador.classList.toggle("limite-proximo", atual >= maximo - 80);
}

function iniciarContadorCaracteres() {
  const campoMensagem = document.querySelector("#mensagem");

  if (!campoMensagem) {
    return;
  }

  atualizarContadorCaracteres();
  campoMensagem.addEventListener("input", atualizarContadorCaracteres);
}

/* Validação e envio do formulário */
function definirErroCampo(campo, elementoErro, mensagem) {
  if (!campo || !elementoErro) {
    return;
  }

  if (mensagem) {
    campo.classList.add("campo-invalido");
    campo.setAttribute("aria-invalid", "true");
    elementoErro.textContent = mensagem;
  } else {
    campo.classList.remove("campo-invalido");
    campo.removeAttribute("aria-invalid");
    elementoErro.textContent = "";
  }
}

function validarEmail(campoEmail) {
  const valor = campoEmail.value.trim();

  if (valor === "") {
    return "Por favor, informe seu endereço de e-mail.";
  }

  const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
  if (!campoEmail.checkValidity() || !formatoValido) {
    return "Digite um e-mail válido (exemplo: nome@dominio.com).";
  }

  return "";
}

function iniciarFormulario() {
  const form = document.querySelector("#form-relato");

  if (!form) {
    return;
  }

  const campoNome = form.querySelector("#nome");
  const campoEmail = form.querySelector("#email");
  const campoTipo = form.querySelector("#tipo");
  const campoMensagem = form.querySelector("#mensagem");
  const campoBoletim = form.querySelector("#boletim");

  const erroNome = form.querySelector("#erro-nome");
  const erroEmail = form.querySelector("#erro-email");
  const erroTipo = form.querySelector("#erro-tipo");
  const erroMensagem = form.querySelector("#erro-mensagem");
  const feedback = form.querySelector("#feedback-formulario");

  if (!campoNome || !campoEmail || !campoTipo || !campoMensagem) {
    return;
  }

  campoNome.addEventListener("input", () => {
    if (campoNome.value.trim() !== "") {
      definirErroCampo(campoNome, erroNome, "");
    }
  });

  campoEmail.addEventListener("input", () => {
    if (validarEmail(campoEmail) === "") {
      definirErroCampo(campoEmail, erroEmail, "");
    }
  });

  campoTipo.addEventListener("change", () => {
    if (campoTipo.value !== "") {
      definirErroCampo(campoTipo, erroTipo, "");
    }
  });

  campoMensagem.addEventListener("input", () => {
    if (campoMensagem.value.trim() !== "") {
      definirErroCampo(campoMensagem, erroMensagem, "");
    }
  });

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (feedback) {
      feedback.hidden = true;
      feedback.textContent = "";
    }

    const nomeLimpo = campoNome.value.trim();
    const mensagemLimpa = campoMensagem.value.trim();
    const tipoSelecionado = campoTipo.value;

    const msgErroNome =
      nomeLimpo === "" ? "Por favor, informe seu nome completo." : "";
    const msgErroEmail = validarEmail(campoEmail);
    const msgErroTipo =
      tipoSelecionado === ""
        ? "Selecione o tipo de contribuição desejada."
        : "";
    const msgErroMensagem =
      mensagemLimpa === ""
        ? "Escreva sua mensagem ou relato antes de enviar."
        : "";

    definirErroCampo(campoNome, erroNome, msgErroNome);
    definirErroCampo(campoEmail, erroEmail, msgErroEmail);
    definirErroCampo(campoTipo, erroTipo, msgErroTipo);
    definirErroCampo(campoMensagem, erroMensagem, msgErroMensagem);

    const primeiroInvalido = [
      { campo: campoNome, erro: msgErroNome },
      { campo: campoEmail, erro: msgErroEmail },
      { campo: campoTipo, erro: msgErroTipo },
      { campo: campoMensagem, erro: msgErroMensagem }
    ].find((item) => item.erro !== "");

    if (primeiroInvalido) {
      primeiroInvalido.campo.focus();
      return;
    }

    if (feedback) {
      const complementoBoletim =
        campoBoletim && campoBoletim.checked
          ? " Sua inscrição no boletim mensal também foi confirmada."
          : "";

      feedback.textContent = `Obrigado, ${nomeLimpo}! Seu envio na categoria "${tipoSelecionado}" foi registrado com sucesso.${complementoBoletim}`;
      feedback.hidden = false;
    }

    form.reset();
    atualizarContadorCaracteres();
  });
}

/* Botão voltar ao topo */
function iniciarBotaoVoltarTopo() {
  const botaoTopo = document.querySelector("#btn-voltar-topo");

  if (!botaoTopo) {
    return;
  }

  const atualizarVisibilidade = () => {
    botaoTopo.hidden = window.scrollY < 350;
  };

  window.addEventListener("scroll", atualizarVisibilidade, { passive: true });
  atualizarVisibilidade();

  botaoTopo.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
