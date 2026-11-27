// Configurações gerais do jogo
const TAMANHO_TABULEIRO = 8;
const TOTAL_FASES = 7;

// Metas de pontos acumuladas e nomes visuais de cada uma das 7 fases
const FASES = [
  { numero: 1, nome: "Noite Serena", metaPontos: 20, nivelDificuldade: 1 },
  { numero: 2, nome: "Garoa Verde", metaPontos: 45, nivelDificuldade: 1 },
  { numero: 3, nome: "Brisa Violeta", metaPontos: 75, nivelDificuldade: 2 },
  { numero: 4, nome: "Luzes Douradas", metaPontos: 110, nivelDificuldade: 2 },
  { numero: 5, nome: "Chuva de Rubi", metaPontos: 150, nivelDificuldade: 3 },
  { numero: 6, nome: "Horizonte Turquesa", metaPontos: 195, nivelDificuldade: 3 },
  { numero: 7, nome: "Tempestade Solar", metaPontos: 250, nivelDificuldade: 3 }
];

// Catálogo de peças geométricas (matriz 1 = bloco preenchido, 0 = vazio)
const CATALOGO_PECAS = [
  // Nível 1: Formas básicas e fáceis de contar
  { nome: "Quadrado 1x1", nivel: 1, matriz: [[1]], explicacao: "1 linha × 1 coluna = 1 unidade quadrada." },
  { nome: "Dominó 1x2", nivel: 1, matriz: [[1, 1]], explicacao: "1 linha × 2 colunas = 2 unidades quadradas." },
  { nome: "Barra 1x3", nivel: 1, matriz: [[1, 1, 1]], explicacao: "1 linha × 3 colunas = 3 unidades quadradas." },
  { nome: "Coluna 3x1", nivel: 1, matriz: [[1], [1], [1]], explicacao: "3 linhas × 1 coluna = 3 unidades quadradas." },
  { nome: "Quadrado 2x2", nivel: 1, matriz: [[1, 1], [1, 1]], explicacao: "2 linhas × 2 colunas = 4 unidades quadradas." },
  { nome: "Canto L3", nivel: 1, matriz: [[1, 0], [1, 1]], explicacao: "2 blocos na vertical + 1 ao lado = 3 unidades quadradas." },

  // Nível 2: Retângulos médios e formas compostas
  { nome: "Retângulo 2x3", nivel: 2, matriz: [[1, 1, 1], [1, 1, 1]], explicacao: "2 linhas × 3 colunas = 6 unidades quadradas." },
  { nome: "Retângulo 3x2", nivel: 2, matriz: [[1, 1], [1, 1], [1, 1]], explicacao: "3 linhas × 2 colunas = 6 unidades quadradas." },
  { nome: "Barra 1x4", nivel: 2, matriz: [[1, 1, 1, 1]], explicacao: "1 linha × 4 colunas = 4 unidades quadradas." },
  { nome: "Forma T", nivel: 2, matriz: [[1, 1, 1], [0, 1, 0]], explicacao: "3 blocos em cima + 1 no meio = 4 unidades quadradas." },
  { nome: "Forma L4", nivel: 2, matriz: [[1, 0], [1, 0], [1, 1]], explicacao: "3 blocos na coluna + 1 na base = 4 unidades quadradas." },
  { nome: "Degrau Z", nivel: 2, matriz: [[1, 1, 0], [0, 1, 1]], explicacao: "2 blocos em cima + 2 embaixo = 4 unidades quadradas." },

  // Nível 3: Figuras maiores que exigem mais estratégia e paciência
  { nome: "Quadrado 3x3", nivel: 3, matriz: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], explicacao: "3 linhas × 3 colunas = 9 unidades quadradas." },
  { nome: "Canto Grande", nivel: 3, matriz: [[1, 0, 0], [1, 0, 0], [1, 1, 1]], explicacao: "3 blocos na vertical + 2 na base = 5 unidades quadradas." },
  { nome: "Cruz", nivel: 3, matriz: [[0, 1, 0], [1, 1, 1], [0, 1, 0]], explicacao: "3 blocos no centro + 1 em cima + 1 embaixo = 5 unidades quadradas." },
  { nome: "Forma U", nivel: 3, matriz: [[1, 0, 1], [1, 1, 1]], explicacao: "3 blocos na base + 2 pontas = 5 unidades quadradas." },
  { nome: "Retângulo 2x4", nivel: 3, matriz: [[1, 1, 1, 1], [1, 1, 1, 1]], explicacao: "2 linhas × 4 colunas = 8 unidades quadradas." }
];

// Estado atual da partida
let tabuleiro = [];
let pecasDisponiveis = [];
let indicePecaSelecionada = null;
let acertouAreaNaJogada = true;
let pontos = 0;
let faseAtual = 1;
let tempoInicioMs = Date.now();
let jogoEncerrado = false;

// Referências dos elementos da tela
const elTabuleiro = document.getElementById("tabuleiro");
const elListaPecas = document.getElementById("listaPecas");
const elOpcoesArea = document.getElementById("opcoesArea");
const elTextoFeedback = document.getElementById("textoFeedback");
const elPainelFeedback = document.querySelector(".painel-feedback");
const elValorFase = document.getElementById("valorFase");
const elNomeFase = document.getElementById("nomeFase");
const elValorPontos = document.getElementById("valorPontos");
const elBarraProgresso = document.getElementById("barraProgresso");
const elBarraProgressoBox = document.getElementById("barraProgressoBox");

const elEtapaEscolha = document.getElementById("etapaEscolha");
const elEtapaPergunta = document.getElementById("etapaPergunta");
const elEtapaEncaixe = document.getElementById("etapaEncaixe");
const elTextoDicaPeca = document.getElementById("textoDicaPeca");

const elTelaFinal = document.getElementById("telaFinal");
const elTituloFinal = document.getElementById("tituloFinal");
const elMensagemFinal = document.getElementById("mensagemFinal");
const elPontosFinais = document.getElementById("pontosFinais");
const elFaseFinal = document.getElementById("faseFinal");

// Cria as gotas de chuva decorativas no fundo
function criarChuvaFundo() {
  const containerChuva = document.getElementById("chuvaFundo");
  containerChuva.innerHTML = "";
  for (let i = 0; i < 35; i++) {
    const gota = document.createElement("div");
    gota.className = "gota-chuva";
    gota.style.left = `${Math.random() * 100}%`;
    gota.style.animationDuration = `${0.9 + Math.random() * 1.1}s`;
    gota.style.animationDelay = `${Math.random() * 2}s`;
    containerChuva.appendChild(gota);
  }
}

// Calcula a área (número de blocos preenchidos) de uma peça
function calcularAreaPeca(matriz) {
  let soma = 0;
  for (let linha = 0; linha < matriz.length; linha++) {
    for (let coluna = 0; coluna < matriz[linha].length; coluna++) {
      if (matriz[linha][coluna] === 1) {
        soma++;
      }
    }
  }
  return soma;
}

// Inicia ou reinicia o jogo do zero
function iniciarJogo() {
  tabuleiro = Array.from({ length: TAMANHO_TABULEIRO }, () =>
    Array(TAMANHO_TABULEIRO).fill(0)
  );
  pontos = 0;
  faseAtual = 1;
  indicePecaSelecionada = null;
  jogoEncerrado = false;
  tempoInicioMs = Date.now();

  elTelaFinal.classList.add("oculto");
  document.querySelector(".area-jogo").classList.remove("oculto");

  aplicarVisualDaFase();
  sortearTresPecas();
  desenharTabuleiro();
  mostrarEtapaEscolha();
  atualizarPlacar();
  mostrarFeedback("Escolha uma das 3 peças abaixo e calcule sua área!", "neutro");
  notificarAlturaPortal();
}

// Atualiza as cores e textos da fase atual
function aplicarVisualDaFase() {
  document.body.setAttribute("data-fase", String(faseAtual));
  const dadosFase = FASES[faseAtual - 1];
  elNomeFase.textContent = `Fase ${dadosFase.numero}: ${dadosFase.nome}`;
}

// Sorteia 3 peças compatíveis com o nível da fase atual
function sortearTresPecas() {
  const nivelMax = FASES[faseAtual - 1].nivelDificuldade;
  const pecasPermitidas = CATALOGO_PECAS.filter((p) => p.nivel <= nivelMax);

  pecasDisponiveis = [];
  for (let i = 0; i < 3; i++) {
    const sorteada = pecasPermitidas[Math.floor(Math.random() * pecasPermitidas.length)];
    pecasDisponiveis.push({
      ...sorteada,
      area: calcularAreaPeca(sorteada.matriz),
      usada: false
    });
  }
  renderizarListaPecas();
}

// Desenha o tabuleiro 8x8 na tela
function desenharTabuleiro() {
  elTabuleiro.innerHTML = "";
  for (let l = 0; l < TAMANHO_TABULEIRO; l++) {
    for (let c = 0; c < TAMANHO_TABULEIRO; c++) {
      const celula = document.createElement("button");
      celula.type = "button";
      celula.className = "celula";
      celula.dataset.linha = String(l);
      celula.dataset.coluna = String(c);
      celula.setAttribute("aria-label", `Linha ${l + 1}, Coluna ${c + 1}`);

      if (tabuleiro[l][c] === 1) {
        celula.classList.add("ocupada");
      }

      // Eventos de pré-visualização e encaixe
      celula.addEventListener("mouseenter", () => mostrarPreVisualizacao(l, c));
      celula.addEventListener("mouseleave", limparPreVisualizacao);
      celula.addEventListener("click", () => tentarEncaixarPeca(l, c));

      elTabuleiro.appendChild(celula);
    }
  }
}

// Desenha os botões das 3 peças disponíveis
function renderizarListaPecas() {
  elListaPecas.innerHTML = "";
  pecasDisponiveis.forEach((peca, indice) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-peca";
    botao.disabled = peca.usada;

    const linhas = peca.matriz.length;
    const colunas = peca.matriz[0].length;

    const miniGrade = document.createElement("div");
    miniGrade.className = "mini-grade";
    miniGrade.style.gridTemplateColumns = `repeat(${colunas}, 14px)`;

    for (let l = 0; l < linhas; l++) {
      for (let c = 0; c < colunas; c++) {
        const bloco = document.createElement("div");
        bloco.className = peca.matriz[l][c] === 1 ? "mini-bloco ativo" : "mini-bloco vazio";
        miniGrade.appendChild(bloco);
      }
    }

    const legenda = document.createElement("span");
    legenda.className = "nome-forma";
    legenda.textContent = peca.usada ? "Usada" : peca.nome;

    botao.appendChild(miniGrade);
    botao.appendChild(legenda);

    botao.addEventListener("click", () => selecionarPeca(indice));
    elListaPecas.appendChild(botao);
  });
}

// Passo 1: Jogador escolhe uma peça
function selecionarPeca(indice) {
  if (jogoEncerrado || pecasDisponiveis[indice].usada) return;

  indicePecaSelecionada = indice;
  acertouAreaNaJogada = true;
  const peca = pecasDisponiveis[indice];

  elTextoDicaPeca.textContent = `Você escolheu "${peca.nome}". Quantos quadradinhos (área) ela tem?`;
  gerarOpcoesDeArea(peca.area);

  elEtapaEscolha.classList.add("oculto");
  elEtapaEncaixe.classList.add("oculto");
  elEtapaPergunta.classList.remove("oculto");
  notificarAlturaPortal();
}

// Gera 3 botões de resposta (1 correta e 2 próximas)
function gerarOpcoesDeArea(areaCorreta) {
  const opcoes = new Set([areaCorreta]);
  while (opcoes.size < 3) {
    const variacao = Math.floor(Math.random() * 5) - 2; // -2 a +2
    const candidato = areaCorreta + variacao;
    if (candidato > 0 && candidato !== areaCorreta) {
      opcoes.add(candidato);
    }
  }

  const listaEmbaralhada = Array.from(opcoes).sort(() => Math.random() - 0.5);
  elOpcoesArea.innerHTML = "";

  listaEmbaralhada.forEach((valor) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "botao-opcao-area";
    btn.textContent = `${valor} u²`;
    btn.addEventListener("click", () => verificarRespostaArea(valor));
    elOpcoesArea.appendChild(btn);
  });
}

// Passo 2: Verifica se o aluno acertou a área da peça
function verificarRespostaArea(respostaEscolhida) {
  const peca = pecasDisponiveis[indicePecaSelecionada];

  if (respostaEscolhida === peca.area) {
    mostrarFeedback(
      `Acertou! A área é ${peca.area} unidades quadradas (${peca.explicacao}) Agora encaixe no tabuleiro!`,
      "sucesso"
    );
    elEtapaPergunta.classList.add("oculto");
    elEtapaEncaixe.classList.remove("oculto");
  } else {
    acertouAreaNaJogada = false;
    mostrarFeedback(
      `Ops! Não é ${respostaEscolhida}. Dica: ${peca.explicacao} Tente clicar na resposta certa!`,
      "erro"
    );
  }
  notificarAlturaPortal();
}

// Mostra onde a peça vai cair ao passar o mouse no tabuleiro
function mostrarPreVisualizacao(linhaBase, colunaBase) {
  limparPreVisualizacao();
  if (indicePecaSelecionada === null || elEtapaEncaixe.classList.contains("oculto")) return;

  const matriz = pecasDisponiveis[indicePecaSelecionada].matriz;
  const cabe = podeEncaixarPeca(matriz, linhaBase, colunaBase);

  for (let l = 0; l < matriz.length; l++) {
    for (let c = 0; c < matriz[l].length; c++) {
      if (matriz[l][c] === 1) {
        const alvoL = linhaBase + l;
        const alvoC = colunaBase + c;
        if (alvoL < TAMANHO_TABULEIRO && alvoC < TAMANHO_TABULEIRO) {
          const celula = elTabuleiro.querySelector(
            `[data-linha="${alvoL}"][data-coluna="${alvoC}"]`
          );
          if (celula) {
            celula.classList.add(cabe ? "pre-visualizacao" : "pre-visualizacao-invalida");
          }
        }
      }
    }
  }
}

function limparPreVisualizacao() {
  const destacadas = elTabuleiro.querySelectorAll(".pre-visualizacao, .pre-visualizacao-invalida");
  destacadas.forEach((el) => {
    el.classList.remove("pre-visualizacao", "pre-visualizacao-invalida");
  });
}

// Verifica se uma peça cabe na posição (linhaBase, colunaBase) sem sair ou sobrepor
function podeEncaixarPeca(matriz, linhaBase, colunaBase) {
  for (let l = 0; l < matriz.length; l++) {
    for (let c = 0; c < matriz[l].length; c++) {
      if (matriz[l][c] === 1) {
        const alvoL = linhaBase + l;
        const alvoC = colunaBase + c;
        if (
          alvoL < 0 ||
          alvoL >= TAMANHO_TABULEIRO ||
          alvoC < 0 ||
          alvoC >= TAMANHO_TABULEIRO ||
          tabuleiro[alvoL][alvoC] === 1
        ) {
          return false;
        }
      }
    }
  }
  return true;
}

// Passo 3: Encaixa a peça no tabuleiro, soma pontos e limpa linhas/colunas cheias
function tentarEncaixarPeca(linhaBase, colunaBase) {
  if (indicePecaSelecionada === null || elEtapaEncaixe.classList.contains("oculto")) return;

  const peca = pecasDisponiveis[indicePecaSelecionada];
  if (!podeEncaixarPeca(peca.matriz, linhaBase, colunaBase)) {
    mostrarFeedback("Esse espaço não cabe a peça inteira. Escolha outro lugar livre!", "erro");
    return;
  }

  // Preenche o tabuleiro
  for (let l = 0; l < peca.matriz.length; l++) {
    for (let c = 0; c < peca.matriz[l].length; c++) {
      if (peca.matriz[l][c] === 1) {
        tabuleiro[linhaBase + l][colunaBase + c] = 1;
      }
    }
  }

  // Pontuação pela área encaixada (bônus se acertou de primeira)
  const pontosDaPeca = acertouAreaNaJogada ? peca.area * 2 : peca.area;
  pontos += pontosDaPeca;

  // Verifica linhas e colunas completas para limpar
  const linhasCompletas = [];
  const colunasCompletas = [];

  for (let l = 0; l < TAMANHO_TABULEIRO; l++) {
    if (tabuleiro[l].every((cel) => cel === 1)) {
      linhasCompletas.push(l);
    }
  }

  for (let c = 0; c < TAMANHO_TABULEIRO; c++) {
    let colunaCheia = true;
    for (let l = 0; l < TAMANHO_TABULEIRO; l++) {
      if (tabuleiro[l][c] === 0) {
        colunaCheia = false;
        break;
      }
    }
    if (colunaCheia) {
      colunasCompletas.push(c);
    }
  }

  // Limpa linhas e colunas completas e dá bônus de área limpa (8 u² por linha/coluna)
  linhasCompletas.forEach((l) => {
    for (let c = 0; c < TAMANHO_TABULEIRO; c++) tabuleiro[l][c] = 0;
  });

  colunasCompletas.forEach((c) => {
    for (let l = 0; l < TAMANHO_TABULEIRO; l++) tabuleiro[l][c] = 0;
  });

  const totalLimpezas = linhasCompletas.length + colunasCompletas.length;
  const bonusLimpeza = totalLimpezas * 10;
  pontos += bonusLimpeza;

  // Marca a peça como usada
  pecasDisponiveis[indicePecaSelecionada].usada = true;
  indicePecaSelecionada = null;

  desenharTabuleiro();
  renderizarListaPecas();
  mostrarEtapaEscolha();

  // Verifica avanço de fase
  const metaAtual = FASES[faseAtual - 1].metaPontos;
  if (pontos >= metaAtual) {
    if (faseAtual < TOTAL_FASES) {
      faseAtual++;
      aplicarVisualDaFase();
      mostrarFeedback(
        `Parabéns! Você atingiu ${metaAtual} pontos e avançou para a Fase ${faseAtual}: ${FASES[faseAtual - 1].nome}!`,
        "sucesso"
      );
    } else {
      atualizarPlacar();
      finalizarJogo(true);
      return;
    }
  } else if (totalLimpezas > 0) {
    mostrarFeedback(
      `Excelente! Você completou ${totalLimpezas} fileira(s) de 8 u² e ganhou +${pontosDaPeca + bonusLimpeza} pontos!`,
      "sucesso"
    );
  } else {
    mostrarFeedback(
      `Peça encaixada (+${pontosDaPeca} pontos). Escolha a próxima peça!`,
      "neutro"
    );
  }

  atualizarPlacar();

  // Se todas as 3 peças foram usadas, sorteia mais 3
  if (pecasDisponiveis.every((p) => p.usada)) {
    sortearTresPecas();
  }

  // Verifica se ainda existe espaço no tabuleiro para alguma peça restante
  if (!existeJogadaPossivel()) {
    finalizarJogo(false);
  }
}

// Checa se pelo menos uma peça disponível cabe em algum lugar do tabuleiro
function existeJogadaPossivel() {
  for (const peca of pecasDisponiveis) {
    if (peca.usada) continue;
    for (let l = 0; l < TAMANHO_TABULEIRO; l++) {
      for (let c = 0; c < TAMANHO_TABULEIRO; c++) {
        if (podeEncaixarPeca(peca.matriz, l, c)) {
          return true;
        }
      }
    }
  }
  return false;
}

function mostrarEtapaEscolha() {
  elEtapaEscolha.classList.remove("oculto");
  elEtapaPergunta.classList.add("oculto");
  elEtapaEncaixe.classList.add("oculto");
  notificarAlturaPortal();
}

function atualizarPlacar() {
  const dadosFase = FASES[faseAtual - 1];
  const metaAnterior = faseAtual === 1 ? 0 : FASES[faseAtual - 2].metaPontos;
  const progresso = Math.min(
    100,
    Math.max(0, Math.round(((pontos - metaAnterior) / (dadosFase.metaPontos - metaAnterior)) * 100))
  );

  elValorFase.textContent = `${faseAtual} / ${TOTAL_FASES}`;
  elValorPontos.textContent = `${pontos} / ${dadosFase.metaPontos}`;
  elBarraProgresso.style.width = `${progresso}%`;
  elBarraProgressoBox.setAttribute("aria-valuenow", String(progresso));
}

function mostrarFeedback(texto, tipo) {
  elTextoFeedback.textContent = texto;
  elPainelFeedback.classList.remove("sucesso", "erro");
  if (tipo === "sucesso") elPainelFeedback.classList.add("sucesso");
  if (tipo === "erro") elPainelFeedback.classList.add("erro");
}

// Encerra a partida (vitória ou falta de espaço) e avisa o portal
function finalizarJogo(venceu) {
  jogoEncerrado = true;
  const tempoEmMs = Date.now() - tempoInicioMs;
  const maximoPontos = FASES[TOTAL_FASES - 1].metaPontos;

  document.querySelector(".area-jogo").classList.add("oculto");
  elTelaFinal.classList.remove("oculto");

  if (venceu) {
    elTituloFinal.textContent = "Vitória! Você completou as 7 fases!";
    elMensagemFinal.textContent =
      "Você dominou o cálculo de área e teve paciência para organizar todo o tabuleiro!";
  } else {
    elTituloFinal.textContent = "Fim de Jogo — Sem espaço no tabuleiro!";
    elMensagemFinal.textContent =
      "Não há mais espaço livre para encaixar as peças restantes. Planejar os cantos ajuda a durar mais!";
  }

  elPontosFinais.textContent = String(pontos);
  elFaseFinal.textContent = String(faseAtual);

  // Envia resultado final ao portal
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: maximoPontos,
      timeMs: tempoEmMs,
      detail: { jogo: "encaixe-os-blocos" }
    },
    "*"
  );

  notificarAlturaPortal();
}

// Botões de navegação entre etapas
document.getElementById("botaoTrocarPeca").addEventListener("click", () => {
  indicePecaSelecionada = null;
  mostrarEtapaEscolha();
});

document.getElementById("botaoCancelarEncaixe").addEventListener("click", () => {
  indicePecaSelecionada = null;
  limparPreVisualizacao();
  mostrarEtapaEscolha();
});

document.getElementById("botaoReiniciar").addEventListener("click", iniciarJogo);

// Alternar tema claro/escuro manualmente
document.getElementById("botaoTema").addEventListener("click", () => {
  document.body.classList.toggle("tema-claro");
  notificarAlturaPortal();
});

// Contrato de comunicação com o portal (vrgame)
function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    if (dados.theme === "light" || dados.value === "light") {
      document.body.classList.add("tema-claro");
    } else if (dados.theme === "dark" || dados.value === "dark") {
      document.body.classList.remove("tema-claro");
    }
  }

  if (dados.type === "vrgame:fullscreen") {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }
});

window.addEventListener("resize", notificarAlturaPortal);

// Inicialização ao carregar a página
window.addEventListener("DOMContentLoaded", () => {
  criarChuvaFundo();
  iniciarJogo();
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  notificarAlturaPortal();
});