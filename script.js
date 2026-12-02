// elemento do hmtl
const formulario = document.getElementById("form-dado");
const tipoDado = document.getElementById("tipo-dado");
const resultado = document.getElementById("resultado");

// envio do formulário
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impedir a página de recarregar

  // ler os dados
  const lados = Number(tipoDado.value);

  // sortear até o numero do dado
  const numeroSorteado = Math.floor(Math.random() * lados) + 1;

  // mostrar na tela
  resultado.textContent = "Você tirou: " + numeroSorteado;
});