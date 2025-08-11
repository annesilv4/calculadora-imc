// Variáveis referentes as classificações do IMC
const abaixoPeso = document.getElementById("abaixoPeso");
const pesoNormal = document.getElementById("pesoNormal");
const sobrepeso = document.getElementById("sobrepeso");
const obesidadeGrau1 = document.getElementById("obesidadeGrauI");
const obesidadeGrau2 = document.getElementById("obesidadeGrauII");
const obesidadeGrau3 = document.getElementById("obesidadeGrauIII");

// Variável referente ao botão
const btnCalcular = document.getElementById("btn-calculate");

// Variável referente ao resultado
const resultado = document.getElementById("resultado");

// Variáveis dos inputs
const inputAlturaEl = document.getElementById("altura");
const inputPesoEl = document.getElementById("peso");

// Mensagem de erro some quando começa a digitar
inputAlturaEl.addEventListener("input", function () {
    document.getElementById("erro-altura").setAttribute("hidden", true);
    resultado.style.top = "77%";
});
inputPesoEl.addEventListener("input", function () {
    document.getElementById("erro-peso").setAttribute("hidden", true);
    resultado.style.top = "77%";
});

// Função para calcular o IMC
function calcularIMC() {
    // Limpa destaques anteriores
    abaixoPeso.style.backgroundColor = "";
    pesoNormal.style.backgroundColor = "";
    sobrepeso.style.backgroundColor = "";
    obesidadeGrau1.style.backgroundColor = "";
    obesidadeGrau2.style.backgroundColor = "";
    obesidadeGrau3.style.backgroundColor = "";

    // Mensagens de erro
    const erroAltura = document.getElementById("erro-altura");
    const erroPeso = document.getElementById("erro-peso");

    const alturaValor = inputAlturaEl.value.trim();
    const pesoValor = inputPesoEl.value.trim();

    // Estado para saber se houve erro
    let temErro = false;

    // Verifica se altura está vazia
    if (alturaValor === "") {
        erroAltura.removeAttribute("hidden");
        resultado.setAttribute("hidden", true);
        temErro = true;
    } else {
        erroAltura.setAttribute("hidden", true);
    }

    // Verifica se peso está vazio
    if (pesoValor === "") {
        erroPeso.removeAttribute("hidden");
        resultado.setAttribute("hidden", true);
        temErro = true;
    } else {
        erroPeso.setAttribute("hidden", true);
    }

    // Se tiver erro, interrompe o cálculo
    if (temErro) return;

    // Conversão dos valores
    const inputAltura = parseFloat(alturaValor);
    const inputPeso = parseFloat(pesoValor);

    const IMC = inputPeso / (inputAltura * inputAltura);

    if (IMC < 18.5) {
        abaixoPeso.style.backgroundColor = "yellow";
    } else if (IMC <= 24.9) {
        pesoNormal.style.backgroundColor = "yellow";
    } else if (IMC <= 29.9) {
        sobrepeso.style.backgroundColor = "yellow";
    } else if (IMC <= 34.9) {
        obesidadeGrau1.style.backgroundColor = "yellow";
    } else if (IMC <= 39.9) {
        obesidadeGrau2.style.backgroundColor = "yellow";
    } else {
        obesidadeGrau3.style.backgroundColor = "yellow";
    }

    resultado.removeAttribute("hidden");
    resultado.textContent = `Seu IMC é: ${IMC.toFixed(1)}`;
}

// Evento de clique do botão
btnCalcular.addEventListener("click", calcularIMC);
