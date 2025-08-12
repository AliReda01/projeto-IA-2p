const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "É dia de prova. Mas você não estudou. Ao chegar na sala, vê seus colegas revisando. O que você faz?",
        alternativas: [
            {
                texto: "Você fica aflito pois não e bom nessa materia",
                afirmacao: [
                    "Você fica aflito pois não e bom nessa materia,",
                    ""
                ]
            },
            {
                texto:  "Você se junta a eles para uma revisão rapida, para não ir mal na prova.",
                afirmacao:  [
                    "Você se junta a eles para uma revisão rapida, para não ir mal na prova,",
                    ""
                ]
            }
        ]
    },
  
    {
     enunciado: "Você escolheu revisar com seus colegas. faltando pouco tempo para sua professora chegar, um de seu colega comenta sobre um assunto dessa matéria que você esqueceu de revisar. O que acontece com você?",
        alternativas: [
            {
                texto: "Você fica nervoso e ansioso,",
                afirmacao: [
                    "fica nervoso e ansioso.",
                    ""
                ]
            },
            {
                texto: "Você anota mentalmente o mais rapido possivel, mas tenta manter a calma e focar no que sabe,",
                afirmacao: [
                    "anota mentalmente o mais rapido possivel, mas tenta manter a calma e focar no que sabe.",
                    ""
                ]
            }
        ]
    },
    
    {
        enunciado: "A prova começa e você logo vê com uma questão sobre o que seu amigo comentou. Você não consegue pensar direito, o tempo está passando e a ansiedade aumenta. O que você faz?",
        alternativas: [
            {
                texto: "Você pula a questão e parte para outra, mas sabe que tem que voltar para ela!",
                afirmacao: [
                    "pula a questão e parte para outra, mas sabe que tem que voltar para ela!",
                    ""
                ]
            },
            {
                texto: "Você começa a ficar mais nervoso e ansioso, pensando que não vai coneguir terminar!",
                afirmacao: [
                    "começa a ficar mais nervoso e ansioso, pensando que não vai coneguir terminar!",
                    ""
                ]
            }
        ]
    },
    
    {
        enunciado: "Você decide pular a questão e fazer as outras pendentes ainda. Conforme o tempo passa, a prova torna-se mais difícil do que você esperava, e você percebe seus colegas entregando, e sente que irá ficar de recuperaçâo e que sua mãe irá te matar. Qual sera sua atitude?",
        alternativas: [
            {
                texto: "Você tenta se manter focado na sua prova, ignorando seus colegas,",
                afirmacao: [
                    "tenta se manter focado na sua prova, ignorando seus colegas",
                    ""
                ]
            },
            {
                texto:  "Você fica nervoso e triste e desiste de continuar a prova,",
                afirmacao: [
                    "fica nervoso e triste e desiste de continuar a prova",
                    ""
                ]
            }
        ]
    },
   
    {
        enunciado: "A prova termina e você sai da sala com uma sensação de alívio e preocupação. Seus amigos e colegas estão discutindo as respostas e você percebe que cometeu alguns erros. Como você lida com essa situação?",
        alternativas: [
            {
                texto: "Você não se importa muito pois sabe que fez o que conseguuia,",
                afirmacao: [
                    "Você não se importa muito pois sabe que fez o que conseguuia",
                    ""
                ]
            },
            {
                texto: "Você se sente frustrado e desanimado, achando que vai direto para a recuperação,",
                afirmacao: [
                    "Você se sente frustrado e desanimado, achando que vai direto para a recuperação",
                    ""
                ]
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
   