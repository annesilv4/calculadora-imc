# Calculadora de IMC

Aplicação web simples que calcula o **IMC (Índice de Massa Corporal)** a partir da altura e do peso informados e destaca, numa tabela, a faixa em que o resultado se encaixa.

Projeto feito com HTML, CSS e JavaScript puro, sem bibliotecas nem frameworks.

## Funcionalidades

- Cálculo do IMC pela fórmula `peso / (altura × altura)`
- Aceita vírgula ou ponto como separador decimal (ex.: `1,70` ou `1.70`)
- Resultado arredondado para 1 casa decimal e exibido no formato brasileiro (ex.: `24,2`)
- Destaque em amarelo da linha da tabela correspondente à classificação
- Validação dos campos:
  - mensagem de erro quando altura ou peso ficam vazios
  - aviso quando os valores não são números válidos ou não são positivos
  - a mensagem de erro some assim que o usuário começa a digitar

## Tabela de classificação

| IMC               | Classificação      |
| ----------------- | ------------------ |
| Menos que 18,5    | Abaixo do peso     |
| Entre 18,5 e 24,9 | Peso normal        |
| Entre 25,0 e 29,9 | Sobrepeso          |
| Entre 30,0 e 34,9 | Obesidade grau I   |
| Entre 35,0 e 39,9 | Obesidade grau II  |
| 40,0 ou mais      | Obesidade grau III |

## Tecnologias

- **HTML5**: estrutura da página, tabela de classificação e formulário
- **CSS3**: layout com Flexbox, estilização da tabela, dos campos e do botão
- **JavaScript**: validação, cálculo do IMC e manipulação do DOM

## Estrutura do projeto

```
Calculadora-IMC/
├── index.html       # Página principal
├── CSS/
│   └── style.css    # Estilos da página
├── JS/
│   └── script.js    # Validação e cálculo do IMC
└── README.md
```

## Como executar

1. Clone ou baixe este repositório.
2. Abra o arquivo `index.html` em qualquer navegador.

Não é preciso instalar nada nem rodar servidor.

## Como usar

1. Digite sua **altura em metros** (ex.: `1,70`).
2. Digite seu **peso em quilos** (ex.: `70`).
3. Clique em **Calcular**.
4. O IMC aparece abaixo do botão e a faixa correspondente fica destacada na tabela.

> O IMC é uma referência geral e não substitui a avaliação de um profissional de saúde.

## Autor

Anne Carolayne - Aluna do Curso Desenvolvimento Full Stack em Python
