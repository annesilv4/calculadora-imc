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
    // Aceita vírgula como separador decimal (ex.: 1,70)
    const inputAltura = parseFloat(alturaValor.replace(",", "."));
    const inputPeso = parseFloat(pesoValor.replace(",", "."));

    // Valida valores numéricos e positivos
    if (isNaN(inputAltura) || isNaN(inputPeso) || inputAltura <= 0 || inputPeso <= 0) {
        resultado.removeAttribute("hidden");
        resultado.textContent = "Digite valores válidos (ex.: altura 1,70 e peso 70).";
        return;
    }

    // Arredonda para 1 casa decimal, assim a classificação bate com o valor exibido
    const IMC = Math.round((inputPeso / (inputAltura * inputAltura)) * 10) / 10;

    if (IMC < 18.5) {
        abaixoPeso.style.backgroundColor = "yellow";
    } else if (IMC < 25) {
        pesoNormal.style.backgroundColor = "yellow";
    } else if (IMC < 30) {
        sobrepeso.style.backgroundColor = "yellow";
    } else if (IMC < 35) {
        obesidadeGrau1.style.backgroundColor = "yellow";
    } else if (IMC < 40) {
        obesidadeGrau2.style.backgroundColor = "yellow";
    } else {
        obesidadeGrau3.style.backgroundColor = "yellow";
    }

    resultado.removeAttribute("hidden");
    resultado.textContent = `Seu IMC é: ${IMC.toFixed(1).replace(".", ",")}`;
}

// Evento de clique do botão
btnCalcular.addEventListener("click", calcularIMC);
