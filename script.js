const salas = [
  {
    nome: "Sala 1 - Painel de Acesso",
    historia: "Você desperta em um laboratório trancado. Um painel com discos, botões e símbolos controla a primeira porta. Para sair desta sala, será preciso descobrir quantas possibilidades cada mecanismo oferece.",
    imagem: "sala1.png", 
    perguntas: [
      {
        enunciado: "Um painel possui 4 símbolos no primeiro disco e 3 símbolos no segundo. Quantas senhas diferentes podem ser formadas escolhendo 1 símbolo de cada disco?",
        alternativas: ["7", "12", "16", "24"],
        correta: "12",
        explicacao: "Aplicamos o princípio multiplicativo: 4 possibilidades no primeiro disco e 3 no segundo. Então 4 × 3 = 12."
      },
      {
        enunciado: "Uma trava possui 5 opções para a primeira peça e 2 opções para a segunda. Quantas combinações podem ser formadas escolhendo uma peça de cada posição?",
        alternativas: ["7", "10", "12", "15"],
        correta: "10",
        explicacao: "Pelo princípio multiplicativo, multiplicamos as possibilidades de cada etapa: 5 × 2 = 10."
      },
      {
        enunciado: "Uma fechadura usa uma letra e um número. Há 3 letras possíveis e 4 números possíveis. Quantas senhas podem ser formadas?",
        alternativas: ["7", "12", "16", "20"],
        correta: "12",
        explicacao: "Existem 3 escolhas para a letra e 4 para o número. Logo, 3 × 4 = 12."
      },
      {
        enunciado: "Um cofre exige duas etapas: na primeira há 6 botões possíveis, e na segunda há 3 botões possíveis. Quantos códigos podem ser formados escolhendo 1 botão em cada etapa?",
        alternativas: ["9", "12", "18", "24"],
        correta: "18",
        explicacao: "Multiplicamos as possibilidades de cada etapa: 6 × 3 = 18."
      },
      {
        enunciado: "Um sistema possui 2 alavancas vermelhas, 4 azuis e a senha exige escolher 1 vermelha e 1 azul. Quantas escolhas diferentes podem ser feitas?",
        alternativas: ["6", "8", "10", "12"],
        correta: "8",
        explicacao: "Existem 2 escolhas para a alavanca vermelha e 4 para a azul. Então 2 × 4 = 8."
      }
    ]
  },

  {
    nome: "Sala 2 - Estante Secreta",
    historia: "A segunda sala contém livros, frascos e artefatos que precisam ser colocados em ordem. Aqui, a sequência correta faz toda a diferença para destravar a passagem.",
    imagem: "sala2.png",
    perguntas: [
      {
        enunciado: "De quantas maneiras 3 livros diferentes podem ser organizados em uma estante?",
        alternativas: ["3", "6", "9", "12"],
        correta: "6",
        explicacao: "Como os 3 livros são distintos e a ordem importa, usamos permutação simples: 3! = 6."
      },
      {
        enunciado: "De quantas formas 4 chaves diferentes podem ser colocadas em fila?",
        alternativas: ["12", "16", "24", "32"],
        correta: "24",
        explicacao: "Como a ordem importa, usamos permutação simples: 4! = 24."
      },
      {
        enunciado: "Quantas ordens diferentes podem ser formadas com 5 cartões distintos?",
        alternativas: ["25", "60", "120", "240"],
        correta: "120",
        explicacao: "A quantidade de maneiras de ordenar 5 elementos distintos é 5! = 120."
      },
      {
        enunciado: "4 frascos diferentes devem ser colocados lado a lado em uma bancada. Quantas ordens são possíveis?",
        alternativas: ["12", "16", "24", "32"],
        correta: "24",
        explicacao: "Como os 4 frascos são distintos e a ordem importa, usamos 4! = 24."
      },
      {
        enunciado: "Quantas maneiras diferentes existem para organizar 6 símbolos distintos em sequência?",
        alternativas: ["120", "360", "720", "1440"],
        correta: "720",
        explicacao: "A quantidade de ordens possíveis para 6 elementos distintos é 6! = 720."
      }
    ]
  },

  {
    nome: "Sala 3 - Alavancas do Elevador",
    historia: "No centro da terceira sala há um elevador travado e um conjunto de alavancas numeradas. O visor informa que apenas algumas devem ser puxadas em sequência para ativar o mecanismo.",
    imagem: "sala3.png",
    perguntas: [
      {
        enunciado: "Há 5 alavancas e você deve escolher e ordenar 3 delas para ativar o elevador. Quantas sequências diferentes podem ser formadas?",
        alternativas: ["10", "20", "40", "60"],
        correta: "60",
        explicacao: "Como escolhemos 3 dentre 5 e a ordem importa, usamos arranjo: A(5,3) = 5! / 2! = 60."
      },
      {
        enunciado: "De um conjunto de 6 botões, 2 devem ser pressionados em sequência. Quantas sequências diferentes podem ser formadas?",
        alternativas: ["12", "20", "30", "36"],
        correta: "30",
        explicacao: "Como a ordem importa, usamos arranjo: A(6,2) = 6 × 5 = 30."
      },
      {
        enunciado: "Há 7 cabos e 3 devem ser conectados em ordem para reiniciar o sistema. Quantas sequências são possíveis?",
        alternativas: ["180", "200", "210", "252"],
        correta: "210",
        explicacao: "Usamos arranjo simples: A(7,3) = 7 × 6 × 5 = 210."
      },
      {
        enunciado: "Uma máquina possui 4 chaves e 2 devem ser acionadas em sequência. Quantas sequências diferentes podem ser feitas?",
        alternativas: ["8", "10", "12", "16"],
        correta: "12",
        explicacao: "Como a ordem importa, A(4,2) = 4 × 3 = 12."
      },
      {
        enunciado: "De 8 cartões numerados, 3 devem ser escolhidos em ordem para compor um código. Quantas sequências diferentes podem ser formadas?",
        alternativas: ["336", "420", "504", "560"],
        correta: "336",
        explicacao: "Como a ordem importa, usamos arranjo: A(8,3) = 8 × 7 × 6 = 336."
      }
    ]
  },

  {
    nome: "Sala 4 - Antídoto",
    historia: "O ar da quarta sala começa a ficar tóxico. Sobre uma bancada existem frascos, cabos e cartões, mas apenas alguns devem ser escolhidos para montar o antídoto ou reparar o sistema. Aqui, o importante é o grupo escolhido, não a ordem.",
    imagem: "sala4.png",
    perguntas: [
      {
        enunciado: "Sobre a mesa existem 6 frascos, e você precisa escolher 2 para preparar o antídoto. De quantas maneiras isso pode ser feito?",
        alternativas: ["12", "15", "20", "30"],
        correta: "15",
        explicacao: "Como a ordem não importa, usamos combinação: C(6,2) = 15."
      },
      {
        enunciado: "Entre 5 chaves, você precisa escolher 3 para abrir um cofre. De quantas formas isso pode ser feito, sem considerar a ordem?",
        alternativas: ["10", "15", "20", "25"],
        correta: "10",
        explicacao: "Como apenas o grupo importa, usamos combinação: C(5,3) = 10."
      },
      {
        enunciado: "Um painel apresenta 7 cabos, e 2 deles devem ser escolhidos para o reparo. Quantas escolhas diferentes podem ser feitas?",
        alternativas: ["14", "21", "28", "35"],
        correta: "21",
        explicacao: "Como a ordem não importa, usamos C(7,2) = 21."
      },
      {
        enunciado: "Há 8 cartões, e 4 deles precisam ser selecionados para ativar o portal. Quantos grupos diferentes podem ser formados?",
        alternativas: ["60", "70", "80", "90"],
        correta: "70",
        explicacao: "Usamos combinação: C(8,4) = 70."
      },
      {
        enunciado: "De um conjunto de 6 alavancas, 3 devem ser escolhidas, sem considerar a ordem. Quantas escolhas diferentes existem?",
        alternativas: ["10", "15", "20", "25"],
        correta: "20",
        explicacao: "Como a ordem não importa, usamos C(6,3) = 20."
      }
    ]
  },

  {
    nome: "Sala 5 - Código Final",
    historia: "Você chega à sala final. Um monitor exibe palavras e códigos com letras repetidas. Agora será necessário descobrir quantas reorganizações diferentes podem ser formadas para liberar a saída.",
    imagem: "sala5.png",
    perguntas: [
      {
        enunciado: "Quantas sequências diferentes podem ser formadas com as letras da palavra ESCAPE, sabendo que a letra E aparece 2 vezes?",
        alternativas: ["180", "240", "360", "720"],
        correta: "360",
        explicacao: "Como há 6 letras, mas a letra E se repete 2 vezes, usamos permutação com repetição: 6! / 2! = 360."
      },
      {
        enunciado: "Quantas sequências diferentes podem ser formadas com as letras da palavra ARARA?",
        alternativas: ["10", "20", "30", "60"],
        correta: "10",
        explicacao: "ARARA tem 5 letras, com A repetindo 3 vezes e R repetindo 2 vezes. Então usamos permutação com repetição: 5! / (3! · 2!) = 120 / 12 = 10."
      },
      {
        enunciado: "Quantas sequências diferentes podem ser formadas com as letras da palavra MALA?",
        alternativas: ["6", "12", "18", "24"],
        correta: "12",
        explicacao: "MALA tem 4 letras, com A repetindo 2 vezes. Então: 4! / 2! = 12."
      },
      {
        enunciado: "Quantas sequências diferentes podem ser formadas com as letras da palavra OSSO?",
        alternativas: ["4", "6", "8", "12"],
        correta: "6",
        explicacao: "OSSO tem 4 letras, com O repetindo 2 vezes e S repetindo 2 vezes. Então: 4! / (2! · 2!) = 6."
      },
      {
        enunciado: "Quantas sequências diferentes podem ser formadas com as letras da palavra TETO?",
        alternativas: ["6", "12", "18", "24"],
        correta: "12",
        explicacao: "TETO tem 4 letras, com T repetindo 2 vezes. Então: 4! / 2! = 12."
      }
    ]
  }
];

/* =========================
    VARIÁVEIS DE CONTROLE
========================= */
let indiceSalaAtual = 0;
let perguntaAtual = null;
let pontuacao = 0;
let tentativas = 0;
let perguntasDisponiveisPorSala = [];

/* =========================
    ELEMENTOS DO HTML
========================= */
const telaInicial = document.getElementById("tela-inicial");
const telaJogo = document.getElementById("tela-jogo");
const telaTransicao = document.getElementById("tela-transicao");
const telaFinal = document.getElementById("tela-final");

const btnIniciar = document.getElementById("btn-iniciar");
const btnConfirmar = document.getElementById("btn-confirmar");
const btnProximaSala = document.getElementById("btn-proxima-sala");
const btnReiniciar = document.getElementById("btn-reiniciar");

const tituloSala = document.getElementById("titulo-sala");
const progresso = document.getElementById("progresso");
const pontuacaoSpan = document.getElementById("pontuacao");
const tentativesSpan = document.getElementById("tentativas");

const imagemSala = document.getElementById("imagem-sala");
const historia = document.getElementById("historia");
const pergunta = document.getElementById("pergunta");
const alternativasDiv = document.getElementById("alternativas");
const feedback = document.getElementById("feedback");

const mensagemTransicao = document.getElementById("mensagem-transicao");
const explicacaoTransicao = document.getElementById("explicacao-transicao");

const pontuacaoFinal = document.getElementById("pontuacao-final");
const tentativasFinais = document.getElementById("tentativas-finais");

/* =========================
    FUNÇÕES AUXILIARES
========================= */

function criarBancoDePerguntasDisponiveis() {
  perguntasDisponiveisPorSala = [];
  for (let i = 0; i < salas.length; i++) {
    const quantidadePerguntas = salas[i].perguntas.length;
    const indices = [];
    for (let j = 0; j < quantidadePerguntas; j++) {
      indices.push(j);
    }
    perguntasDisponiveisPorSala.push(indices);
  }
}

function atualizarPainel() {
  if (pontuacaoSpan) pontuacaoSpan.textContent = pontuacao;
  if (tentativesSpan) tentativesSpan.textContent = tentativas;
}

function mostrarTela(nomeTela) {
  if (telaInicial) telaInicial.classList.add("oculto");
  if (telaJogo) telaJogo.classList.add("oculto");
  if (telaTransicao) telaTransicao.classList.add("oculto");
  if (telaFinal) telaFinal.classList.add("oculto");

  if (nomeTela) nomeTela.classList.remove("oculto");
}

/* =========================
    LÓGICA PRINCIPAL
========================= */

function iniciarJogo() {
  indiceSalaAtual = 0;
  perguntaAtual = null;
  pontuacao = 0;
  tentativas = 0;

  criarBancoDePerguntasDisponiveis();
  atualizarPainel();
  mostrarTela(telaJogo);
  carregarSala();
}

function carregarSala() {
  const salaAtual = salas[indiceSalaAtual];

  if (tituloSala) tituloSala.textContent = salaAtual.nome;
  if (progresso) progresso.textContent = `Sala ${indiceSalaAtual + 1} de ${salas.length}`;
  if (historia) historia.textContent = salaAtual.historia;
  
  if (imagemSala) {
    imagemSala.src = salaAtual.imagem;
    imagemSala.alt = salaAtual.nome;
  }

  if (feedback) feedback.textContent = "";

  sortearPerguntaDaSala();
  mostrarPerguntaAtual();
}

function reabastecerSalaSeNecessario() {
  if (perguntasDisponiveisPorSala[indiceSalaAtual].length === 0) {
    const quantidadePerguntas = salas[indiceSalaAtual].perguntas.length;
    for (let i = 0; i < quantidadePerguntas; i++) {
      perguntasDisponiveisPorSala[indiceSalaAtual].push(i);
    }
  }
}

function sortearPerguntaDaSala() {
  reabastecerSalaSeNecessario();

  const listaIndices = perguntasDisponiveisPorSala[indiceSalaAtual];
  const posicaoSorteada = Math.floor(Math.random() * listaIndices.length);
  const indicePerguntaSorteada = listaIndices[posicaoSorteada];

  perguntaAtual = {
    ...salas[indiceSalaAtual].perguntas[indicePerguntaSorteada],
    indiceOriginal: indicePerguntaSorteada
  };
}

function mostrarPerguntaAtual() {
  if (!pergunta || !alternativasDiv) return;

  pergunta.textContent = perguntaAtual.enunciado;
  alternativasDiv.innerHTML = "";

  for (let i = 0; i < perguntaAtual.alternativas.length; i++) {
    const alternativaTexto = perguntaAtual.alternativas[i];
    const label = document.createElement("label");
    label.classList.add("alternativa");

    label.innerHTML = `
      <input type="radio" name="resposta" value="${alternativaTexto}">
      <span>${alternativaTexto}</span>
    `;
    alternativasDiv.appendChild(label);
  }
}

function removerPerguntaErradaDoBanco() {
  const listaIndices = perguntasDisponiveisPorSala[indiceSalaAtual];
  const indicePergunta = perguntaAtual.indiceOriginal;

  for (let i = 0; i < listaIndices.length; i++) {
    if (listaIndices[i] === indicePergunta) {
      listaIndices.splice(i, 1);
      break;
    }
  }
}

function verificarResposta() {
  const selecionada = document.querySelector('input[name="resposta"]:checked');

  if (!selecionada) {
    if (feedback) {
      feedback.textContent = "Selecione uma alternativa antes de continuar.";
      feedback.style.color = "#f87171";
    }
    return;
  }

  tentativas++;
  atualizarPainel();

  const respostaUsuario = selecionada.value;
  const respostaCorreta = perguntaAtual.correta;

  if (respostaUsuario === respostaCorreta) {
    pontuacao += 10;
    atualizarPainel();

    if (mensagemTransicao) {
      mensagemTransicao.textContent = `Você resolveu o desafio da ${salas[indiceSalaAtual].nome} e desbloqueou a próxima porta.`;
    }
    if (explicacaoTransicao) {
      explicacaoTransicao.textContent = perguntaAtual.explicacao;
    }

    if (btnProximaSala) {
      if (indiceSalaAtual === salas.length - 1) {
        btnProximaSala.textContent = "Ver resultado final";
      } else {
        btnProximaSala.textContent = "Continuar para a próxima sala";
      }
    }

    mostrarTela(telaTransicao);

  } else {
    if (feedback) {
      feedback.textContent = "Resposta incorreta! Um novo desafio da mesma sala apareceu.";
      feedback.style.color = "#f87171";
    }

    removerPerguntaErradaDoBanco();
    sortearPerguntaDaSala();
    mostrarPerguntaAtual();
  }
}

function irParaProximaSala() {
  if (indiceSalaAtual === salas.length - 1) {
    finalizarJogo();
    return;
  }

  indiceSalaAtual++;
  mostrarTela(telaJogo);
  carregarSala();
}

function finalizarJogo() {
  if (pontuacaoFinal) pontuacaoFinal.textContent = pontuacao;
  if (tentativasFinais) tentativasFinais.textContent = tentativas;
  mostrarTela(telaFinal);
}

/* =========================
    EVENTOS
========================= */
if (btnIniciar) btnIniciar.addEventListener("click", iniciarJogo);
if (btnConfirmar) btnConfirmar.addEventListener("click", verificarResposta);
if (btnProximaSala) btnProximaSala.addEventListener("click", irParaProximaSala);
if (btnReiniciar) btnReiniciar.addEventListener("click", iniciarJogo);