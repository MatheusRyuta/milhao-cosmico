// ===== CONFIGURAÇÕES =====
// category=17 é Ciência e Natureza; encode=url3986 evita símbolos estranhos
const URL_API = "https://opentdb.com/api.php?amount=10&category=17&type=multiple&encode=url3986";
const PREMIOS = [1000, 5000, 10000, 30000, 50000, 100000, 200000, 300000, 500000, 1000000];

let perguntas = [];
let atual = 0;
let premio = 0;
let acertos = 0;

// Atalho para pegar um elemento do HTML pelo id
const el = (id) => document.getElementById(id);
const dinheiro = (valor) => `R$ ${valor.toLocaleString("pt-BR")}`;

// ===== CONSUMO DA API (início) =====
async function buscarPerguntas() {
  const resposta = await fetch(URL_API);        // faz a requisição
  if (!resposta.ok) throw new Error("Falha na requisição");
  const dados = await resposta.json();          // converte para objeto
  if (dados.response_code !== 0) throw new Error("API sem perguntas");

  // Usa os dados recebidos: decodifica os textos e junta as alternativas
  return dados.results.map((item) => {
    const correta = decodeURIComponent(item.correct_answer);
    const erradas = item.incorrect_answers.map((texto) => decodeURIComponent(texto));
    return {
      texto: decodeURIComponent(item.question),
      correta: correta,
      alternativas: embaralhar([correta, ...erradas])
    };
  });
}
// ===== CONSUMO DA API (fim) =====

// Troca os itens de lugar de forma aleatória
function embaralhar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

// Mostra uma tela e esconde as outras
function mostrarTela(nome) {
  ["tela-inicio", "tela-jogo", "tela-final"].forEach((id) => {
    el(id).classList.toggle("escondido", id !== nome);
  });
}

async function comecar() {
  el("btn-comecar").disabled = true;
  el("aviso").textContent = "Carregando perguntas...";
  try {
    perguntas = await buscarPerguntas();
    atual = 0;
    premio = 0;
    acertos = 0;
    el("aviso").textContent = "";
    mostrarTela("tela-jogo");
    mostrarPergunta();
  } catch (erro) {
    el("aviso").textContent = "Não deu para carregar. Espere 5 segundos e tente de novo.";
  }
  el("btn-comecar").disabled = false;
}

function mostrarPergunta() {
  const p = perguntas[atual];
  el("numero").textContent = `Pergunta ${atual + 1} de ${perguntas.length}`;
  el("premio").textContent = `Prêmio: ${dinheiro(premio)}`;
  el("valendo").textContent = `Valendo ${dinheiro(PREMIOS[atual])}`;
  el("pergunta").textContent = p.texto;
  el("retorno").textContent = "";
  el("btn-proxima").classList.add("escondido");
  el("btn-parar").classList.remove("escondido");
  el("alternativas").innerHTML = "";

  // Cria um botão para cada alternativa
  p.alternativas.forEach((alternativa) => {
    const botao = document.createElement("button");
    botao.textContent = alternativa;
    botao.addEventListener("click", () => responder(botao, alternativa));
    el("alternativas").appendChild(botao);
  });
}

// Verifica se a resposta está certa e atualiza a pontuação
function responder(botaoClicado, escolha) {
  const correta = perguntas[atual].correta;
  const acertou = escolha === correta;

  el("alternativas").querySelectorAll("button").forEach((botao) => {
    botao.disabled = true;
    if (botao.textContent === correta) botao.classList.add("certa");
  });

  if (acertou) {
    premio = PREMIOS[atual];
    acertos++;
    el("retorno").textContent = "✅ Acertou!";
  } else {
    botaoClicado.classList.add("errada");
    premio = 0;
    el("retorno").textContent = "❌ Errou!";
  }

  el("premio").textContent = `Prêmio: ${dinheiro(premio)}`;
  el("btn-parar").classList.add("escondido");
  const acabou = !acertou || atual === perguntas.length - 1;
  el("btn-proxima").textContent = acabou ? "Ver resultado" : "Próxima";
  el("btn-proxima").classList.remove("escondido");
}

function avancar() {
  const errou = el("alternativas").querySelector(".errada") !== null;
  if (errou) return finalizar("Fim de jogo 😢");
  if (atual === perguntas.length - 1) return finalizar("🏆 Você ganhou o milhão!");
  atual++;
  mostrarPergunta();
}

function finalizar(titulo) {
  el("titulo-final").textContent = titulo;
  el("resumo").textContent = `Acertos: ${acertos}. Prêmio final: ${dinheiro(premio)}.`;
  mostrarTela("tela-final");
}

el("btn-comecar").addEventListener("click", comecar);
el("btn-proxima").addEventListener("click", avancar);
el("btn-parar").addEventListener("click", () => finalizar("Você parou o jogo"));
el("btn-reiniciar").addEventListener("click", () => mostrarTela("tela-inicio"));
