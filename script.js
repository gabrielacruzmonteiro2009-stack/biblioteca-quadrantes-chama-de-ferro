// Módulo de cadastro, edição, exclusão e persistência no localStorage

const CHAVE_STORAGE = "biblioteca_quadrantes_livros_v3";

const LIVROS_INICIAIS = [
  {
    id: "livro-chama-de-ferro",
    titulo: "Chama de Ferro",
    autor: "Rebecca Yarros",
    quadrante: "Fantasia",
    status: "Lendo",
    nota: 5,
  },
  {
    id: "livro-quarta-asa",
    titulo: "Quarta Asa",
    autor: "Rebecca Yarros",
    quadrante: "Fantasia",
    status: "Lido",
    nota: 5,
  },
  {
    id: "livro-tempestade-de-onix",
    titulo: "Tempestade de Ônix",
    autor: "Rebecca Yarros",
    quadrante: "Fantasia",
    status: "Quero ler",
    nota: 0,
  },
];

const formLivro = document.getElementById("form-livro");
const inputId = document.getElementById("livro-id");
const inputTitulo = document.getElementById("titulo");
const inputAutor = document.getElementById("autor");
const inputQuadrante = document.getElementById("quadrante");
const selectStatus = document.getElementById("status");
const inputNota = document.getElementById("nota");
const btnNotaMais = document.getElementById("btn-nota-mais");
const btnNotaMenos = document.getElementById("btn-nota-menos");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");
const listaLivrosEl = document.getElementById("lista-livros");
const filtroStatusEl = document.getElementById("filtro-status");
const buscaTextoEl = document.getElementById("busca-texto");
const alertaErroEl = document.getElementById("mensagem-alerta");

let livros = carregarLivros();

function carregarLivros() {
  try {
    const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
    if (!dadosSalvos) {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(LIVROS_INICIAIS));
      return [...LIVROS_INICIAIS];
    }
    const parsed = JSON.parse(dadosSalvos);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : [...LIVROS_INICIAIS];
  } catch (erro) {
    console.error("Erro ao carregar livros:", erro);
    mostrarErro("Erro: Não foi possível carregar os dados salvos.");
    return [...LIVROS_INICIAIS];
  }
}

function salvarLivrosNoStorage() {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(livros));
    return true;
  } catch (erro) {
    console.error("Erro ao salvar livros:", erro);
    mostrarErro("Erro: Não foi possível salvar os dados no navegador.");
    return false;
  }
}

function mostrarErro(mensagem) {
  alertaErroEl.textContent = mensagem;
  alertaErroEl.classList.remove("oculto");
}

function esconderErro() {
  alertaErroEl.classList.add("oculto");
}

function validarDadosLivro(titulo, autor, quadrante, status, nota) {
  if (!titulo.trim() || !autor.trim() || !quadrante.trim() || !status) {
    mostrarErro(
      "Erro: A nota deve ser entre 0 e 5 e os campos não podem ficar vazios.",
    );
    return false;
  }
  if (
    Number.isNaN(nota) ||
    inputNota.value.trim() === "" ||
    nota < 0 ||
    nota > 5
  ) {
    mostrarErro(
      "Erro: A nota deve ser entre 0 e 5 e os campos não podem ficar vazios.",
    );
    return false;
  }
  esconderErro();
  return true;
}

function obterClasseTitulo(titulo) {
  const limpo = titulo.trim().toLowerCase();
  if (limpo === "chama de ferro") return "titulo-chama texto-animado-fogo";
  if (limpo === "quarta asa") return "titulo-quarta texto-animado-ouro";
  if (limpo === "tempestade de ônix" || limpo === "tempestade de onix") {
    return "titulo-onix texto-animado-onix";
  }
  return "titulo-quarta texto-animado-ouro";
}

function ehTempestadeDeOnix(titulo) {
  const limpo = titulo.trim().toLowerCase();
  return limpo === "tempestade de ônix" || limpo === "tempestade de onix";
}

function formatarNota(nota) {
  return Number.isInteger(nota) ? `${nota}/5` : `${nota.toFixed(1)}/5`;
}

// Botões personalizados △ e ▽ do campo Nota
btnNotaMais.addEventListener("click", () => {
  const atual = Number.parseFloat(inputNota.value) || 0;
  const proximo = Math.min(5, atual + 0.5);
  inputNota.value = proximo;
});

btnNotaMenos.addEventListener("click", () => {
  const atual = Number.parseFloat(inputNota.value) || 0;
  const proximo = Math.max(0, atual - 0.5);
  inputNota.value = proximo;
});

function aoEnviarFormulario(evento) {
  evento.preventDefault();

  const idEdicao = inputId.value;
  const titulo = inputTitulo.value;
  const autor = inputAutor.value;
  const quadrante = inputQuadrante.value;
  const status = selectStatus.value;
  const nota = Number.parseFloat(inputNota.value);

  if (!validarDadosLivro(titulo, autor, quadrante, status, nota)) {
    return;
  }

  try {
    if (idEdicao) {
      const indice = livros.findIndex((item) => item.id === idEdicao);
      if (indice === -1) {
        throw new Error("Livro não encontrado para edição.");
      }
      livros[indice] = {
        id: idEdicao,
        titulo: titulo.trim(),
        autor: autor.trim(),
        quadrante: quadrante.trim(),
        status,
        nota,
      };
      resetarFormulario();
    } else {
      livros.unshift({
        id: `livro-${Date.now()}`,
        titulo: titulo.trim(),
        autor: autor.trim(),
        quadrante: quadrante.trim(),
        status,
        nota,
      });
      formLivro.reset();
      selectStatus.value = "Lendo";
    }

    if (salvarLivrosNoStorage()) {
      renderizarLivros();
    }
  } catch (erro) {
    console.error("Erro ao salvar:", erro);
    mostrarErro(`Erro: ${erro.message}`);
  }
}

function iniciarEdicaoLivro(id) {
  const livro = livros.find((item) => item.id === id);
  if (!livro) return;

  esconderErro();
  inputId.value = livro.id;
  inputTitulo.value = livro.titulo;
  inputAutor.value = livro.autor;
  inputQuadrante.value = livro.quadrante;
  selectStatus.value = livro.status;
  inputNota.value = livro.nota;

  btnSalvar.textContent = "ATUALIZAR LIVRO";
  btnCancelar.classList.remove("oculto");
  inputTitulo.focus();
}

function removerLivro(id) {
  try {
    livros = livros.filter((item) => item.id !== id);
    if (inputId.value === id) {
      resetarFormulario();
    }
    if (salvarLivrosNoStorage()) {
      renderizarLivros();
    }
  } catch (erro) {
    console.error("Erro ao excluir:", erro);
    mostrarErro("Erro: Não foi possível excluir o livro.");
  }
}

function resetarFormulario() {
  formLivro.reset();
  inputId.value = "";
  selectStatus.value = "Lendo";
  btnSalvar.textContent = "SALVAR LIVRO";
  btnCancelar.classList.add("oculto");
}

function renderizarLivros() {
  const statusFiltro = filtroStatusEl.value;
  const termo = buscaTextoEl.value.trim().toLowerCase();

  const filtrados = livros.filter((livro) => {
    const bateStatus =
      statusFiltro === "Todos" || livro.status === statusFiltro;
    const bateBusca =
      !termo ||
      livro.titulo.toLowerCase().includes(termo) ||
      livro.autor.toLowerCase().includes(termo) ||
      livro.quadrante.toLowerCase().includes(termo);
    return bateStatus && bateBusca;
  });

  listaLivrosEl.innerHTML = "";

  if (filtrados.length === 0) {
    listaLivrosEl.innerHTML = `<li class="detalhe-livro">Nenhum livro encontrado.</li>`;
    return;
  }

  filtrados.forEach((livro, index) => {
    const li = document.createElement("li");
    li.className = "card-livro";
    li.style.animationDelay = `${index * 0.12}s`;

    const classeTitulo = obterClasseTitulo(livro.titulo);
    const onix = ehTempestadeDeOnix(livro.titulo);

    // Palavras "Status:" e "Nota:" ficam na cor cinza normal; apenas o valor recebe o gradiente
    const classeValor = onix
      ? "valor-destaque texto-animado-onix"
      : "valor-destaque texto-animado-fogo";

    const interno = document.createElement("div");
    interno.className = "card-conteudo-interno";

    const info = document.createElement("div");
    info.className = "info-livro";
    info.innerHTML = `
      <strong class="${classeTitulo}">${livro.titulo}</strong>
      <span class="detalhe-livro">• ${livro.autor}</span>
      <span class="detalhe-livro">• Status: <span class="${classeValor}">${livro.status}</span></span>
      <span class="detalhe-livro">• Nota: <span class="${classeValor}">${formatarNota(livro.nota)}</span></span>
    `;

    const acoes = document.createElement("div");
    acoes.className = "acoes-card";

    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.className = "btn-editar";
    btnEditar.textContent = "EDITAR";
    btnEditar.addEventListener("click", () => iniciarEdicaoLivro(livro.id));

    const bordaExcluir = document.createElement("div");
    bordaExcluir.className = "borda-excluir";

    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.className = "btn-excluir";
    btnExcluir.textContent = "EXCLUIR";
    btnExcluir.addEventListener("click", () => removerLivro(livro.id));

    bordaExcluir.appendChild(btnExcluir);
    acoes.appendChild(btnEditar);
    acoes.appendChild(bordaExcluir);

    interno.appendChild(info);
    interno.appendChild(acoes);
    li.appendChild(interno);
    listaLivrosEl.appendChild(li);
  });
}

formLivro.addEventListener("submit", aoEnviarFormulario);
btnCancelar.addEventListener("click", resetarFormulario);
filtroStatusEl.addEventListener("change", renderizarLivros);
buscaTextoEl.addEventListener("input", renderizarLivros);

renderizarLivros();
