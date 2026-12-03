// elemento do html
const formulario = document.getElementById("form-dado");
const tipoDado = document.getElementById("tipo-dado");
const quantidadeInput = document.getElementById("quantidade");
const modificadorInput = document.getElementById("modificador");
const resultado = document.getElementById("resultado");
const listaHistorico = document.getElementById("lista-historico");
const botaoLimpar = document.getElementById("limpar-historico");
const formEmail = document.getElementById("form-email");
const emailInput = document.getElementById("email");
const mensagemEmail = document.getElementById("mensagem-email");

// envio do formulário
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impedir a página de recarregar
  resultado.classList.remove("critico", "falha-critica");

  // ler os dados
  const lados = Number(tipoDado.value);
  const quantidade = Number(quantidadeInput.value);
  const modificador = Number(modificadorInput.value);

  // validação de numeros que nao são aceitos
  if (quantidadeInput.value === "" || !Number.isInteger(quantidade) || quantidade < 1 || quantidade > 20) {
    resultado.textContent = "Erro: a quantidade deve ser um número inteiro entre 1 e 20.";
    return;
  }

  if (modificadorInput.value === "" || !Number.isInteger(modificador)) {
    resultado.textContent = "Erro: o modificador deve ser um número inteiro (use 0 caso não tenha modificador).";
    return;
  }

  // sortear até o numero do dado
  let soma = 0;
  const rolagens = [];

  for (let i = 0; i < quantidade; i++) {
    const numeroSorteado = Math.floor(Math.random() * lados) + 1;
    rolagens.push(numeroSorteado);
    soma = soma + numeroSorteado;
  }

  // calcular o total no modificador
  const total = soma + modificador;
  const sinal = modificador >= 0 ? "+" : "-";

  // mostrar na tela
  resultado.textContent =
    quantidade + "d" + lados + " [" + rolagens.join(", ") + "] " +
    sinal + " " + Math.abs(modificador) + " = " + total;

  // crítico e falha crítica
  if (quantidade === 1) {
    if (rolagens[0] === lados) {
      resultado.textContent = resultado.textContent + " - Crítico!";
      resultado.classList.add("critico");
    } else if (rolagens[0] === 1) {
      resultado.textContent = resultado.textContent + " - Falha crítica!";
      resultado.classList.add("falha-critica");
    }
  }

  // adicionar o histórico
  const item = document.createElement("li");
  item.textContent = resultado.textContent;

  // cor no histórico para crítico e falha crítica
  if (resultado.classList.contains("critico")) {
    item.classList.add("critico");
  } else if (resultado.classList.contains("falha-critica")) {
    item.classList.add("falha-critica");
  }

  listaHistorico.prepend(item);

  // manter só os 10 últimos resultados
  if (listaHistorico.children.length > 10) {
    listaHistorico.lastElementChild.remove();
  }
});

// limpar o histórico
botaoLimpar.addEventListener("click", function () {
  listaHistorico.innerHTML = "";
});

// formulário de e-mail
formEmail.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const email = emailInput.value.trim();

  // validação do e-mail pra receber a novidade
  if (email === "" || !email.includes("@") || !email.includes(".")) {
    mensagemEmail.textContent = "Erro: digite um e-mail válido (ex.: nome@exemplo.com).";
    mensagemEmail.classList.remove("critico");
    mensagemEmail.classList.add("falha-critica");
    return;
  }

  mensagemEmail.textContent = "Obrigado! Você receberá as novidades em " + email + ".";
  mensagemEmail.classList.remove("falha-critica");
  mensagemEmail.classList.add("critico");
  formEmail.reset();
});