// Faixas de classificação do IMC (o id é o mesmo da linha na tabela)
const faixas = [
    { id: "abaixoPeso", limite: 18.5, nome: "Abaixo do peso" },
    { id: "pesoNormal", limite: 25, nome: "Peso normal" },
    { id: "sobrepeso", limite: 30, nome: "Sobrepeso" },
    { id: "obesidadeGrauI", limite: 35, nome: "Obesidade grau I" },
    { id: "obesidadeGrauII", limite: 40, nome: "Obesidade grau II" },
    { id: "obesidadeGrauIII", limite: Infinity, nome: "Obesidade grau III" },
];

// Variável referente ao botão
const btnCalcular = document.getElementById("btn-calculate");

// Variáveis referentes ao resultado
const resultado = document.getElementById("resultado");
const resultadoValor = document.getElementById("resultado-valor");
const resultadoClassificacao = document.getElementById("resultado-classificacao");

// Variáveis dos inputs e das mensagens de erro
const inputAlturaEl = document.getElementById("altura");
const inputPesoEl = document.getElementById("peso");
const erroAltura = document.getElementById("erro-altura");
const erroPeso = document.getElementById("erro-peso");

// Mensagem de erro some quando começa a digitar
inputAlturaEl.addEventListener("input", function () {
    erroAltura.setAttribute("hidden", true);
});
inputPesoEl.addEventListener("input", function () {
    erroPeso.setAttribute("hidden", true);
});

// Remove o destaque da tabela e a cor do resultado
function limparDestaques() {
    faixas.forEach(function (faixa) {
        document.getElementById(faixa.id).classList.remove("faixa-" + faixa.id);
        resultado.classList.remove("faixa-" + faixa.id);
    });
}

// Retorna a faixa em que o IMC se encaixa
function classificar(imc) {
    return faixas.find(function (faixa) {
        return imc < faixa.limite;
    });
}

// Função para calcular o IMC
function calcularIMC() {
    limparDestaques();

    const alturaValor = inputAlturaEl.value.trim();
    const pesoValor = inputPesoEl.value.trim();

    // Estado para saber se houve erro
    let temErro = false;

    // Verifica se altura está vazia
    if (alturaValor === "") {
        erroAltura.removeAttribute("hidden");
        temErro = true;
    } else {
        erroAltura.setAttribute("hidden", true);
    }

    // Verifica se peso está vazio
    if (pesoValor === "") {
        erroPeso.removeAttribute("hidden");
        temErro = true;
    } else {
        erroPeso.setAttribute("hidden", true);
    }

    // Se tiver erro, esconde o resultado e interrompe o cálculo
    if (temErro) {
        resultado.setAttribute("hidden", true);
        return;
    }

    // Conversão dos valores
    // Aceita vírgula como separador decimal (ex.: 1,70)
    const inputAltura = parseFloat(alturaValor.replace(",", "."));
    const inputPeso = parseFloat(pesoValor.replace(",", "."));

    // Valida valores numéricos e positivos
    if (isNaN(inputAltura) || isNaN(inputPeso) || inputAltura <= 0 || inputPeso <= 0) {
        resultado.removeAttribute("hidden");
        resultadoValor.textContent = "Digite valores válidos";
        resultadoClassificacao.textContent = "Ex.: altura 1,70 e peso 70";
        return;
    }

    // Arredonda para 1 casa decimal, assim a classificação bate com o valor exibido
    const IMC = Math.round((inputPeso / (inputAltura * inputAltura)) * 10) / 10;
    const faixa = classificar(IMC);

    // Destaca a linha da tabela e pinta o resultado com a cor da faixa
    document.getElementById(faixa.id).classList.add("faixa-" + faixa.id);
    resultado.classList.add("faixa-" + faixa.id);

    resultado.removeAttribute("hidden");
    resultadoValor.textContent = `Seu IMC é: ${IMC.toFixed(1).replace(".", ",")}`;
    resultadoClassificacao.textContent = faixa.nome;
}

// Evento de clique do botão
btnCalcular.addEventListener("click", calcularIMC);
