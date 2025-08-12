const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [ 
    {
        enunciado: "um menino tinha apanhado no colegio para um valentao, entao ele voltando pra casa triste e todo machucado se deparou com uma academia de boxe "
        alternativas: [
            {
                texto: "Isso é incrivel!",
                afirmacao: "então ele decidiu dar uma olhada pra ver como que era"
            },
            {
                texto: "Isso e assustador!",
            afirmacao: "mais ele nao deu muita importancia e segiu seu caminho seu caminho "
            }
        ]
    },
    {
        enunciado:"ao entrar na academia, deu uma olhada pelo lugar e logo foi surpreendido pelo treinador esmaga ossos, que foi logo perguntando, o que lhe traz aqui seu bunda mole chorao? vc quer lutar e, tem certeza que da conta do recado? "
        alternativas: [
            {
                texto: "o jovem garoto meio assustado com a abordagem um pouco agressiva do homem, hesitou um pouco mas, logop respondeu com firmeza e coragem, dizendo que tava cansado de apanha e de ser um merda",
                afirmacao: "o treinador esmaga ossos gostou da ousadia do garoto e logo se ofereceu para treinar-lo"
            },
            {
                texto: "ao chegar em casa entrou para o seu quarto e foi jogar video game",
                afirmacao: "o garoto comecou a chorar pois sua vida era uma bosta "
            }
        ]
    },
    {
        enunciado: "esmaga ossos explicou como que ia funcuionar o treinos, falou que ia ser muito intenso e que boxe nao era pra qualquer um e apresentou o garoto parta os outros lutadores ",
        alternativas: [
            {
                texto: "o garoto falou oi pessoal eu sou samuel e quero ser um lutador igual voces e todos comecaram a rir dele.",
                afirmacao: "entao o treinador falou, pega leve com om novato pessoal, ele e meu aluno"
            },
            {
                texto: "sua mae entrou no quarto e perguntou para o filho o que havia acontecido e pq ele tava todo machucado",
                afirmacao: "o garoto apenas falou que havia caido de bicicleta e que ia dormi um pouco "
            }
        ]
    },
    {
        enunciado: "os outros treinadores e lutadores foram conversar com o esmaga ossos sobre o garoto",
        alternativas: [
            {
                texto: "eles falaram que estavam preocupados com op garoto e que ele ia desistir em uma semana ou menos que isso.",
                afirmacao: "esmaga ossos falou que eles estavam enganados e que ele havia visto potencial no garoto e que eole iria ser um grande lutador "
            },
            {
                texto: "depopis de acordar o garoto foi jogar video game mais um pouco e se lembrou que tin han tarefa pra fazer",
                afirmacao: "entao ele falou, ah toma no cu eu nao vou fazer porra nenhuma nao e voltou a jogar video game "
            }
        ]
    },
    {
        enunciado: "passado 3 messes de treino o treinador avisa ele que tem um campeonado mirim de boxe e falou que ele ia participar pela academia  ",
        alternativas: [
            {
                texto: "o garoto ficou super empolgado e passou a se dedicar mais nos treinos e perguntou quando que era a luta e contra quem ele iria luatr",
                afirmacao: "seu treinador falou que iria lutar daqui a 1 mes e que seu adiversario era om prodigio do boxe mohamad ali jr"
            },
            {
                texto: "falou que todos eperassem um nocaute rapido e que samuel nao teria a menor chance.",
                afirmacao: "porem samuel usou isso como combustivel e falou que ja tinha apanhado o suficiente e que iria matar aquele muleke no ringue"
            }
        ]
    },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
