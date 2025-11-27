// PERGUNTA ÚNICA QUE O BOT ENTENDE
const pergunta = [
    // 1ª PERGUNTA
    "quais",

    // 2ª PERGUNTA
    "estimula",

    // 3ª PERGUNTA
    "durante",

    // 4ª PERGUNTA
    "primeiros",

    // 5ª PERGUNTA
    "recomendada",

    "noite"];

// RESPOSTA ÚNICA DO BOT
const resposta = [
    // 1ª RESPOSTA
    "A ejeção do leite ocorre principalmente pela ação da ocitocina, que contrai as células mioepiteliais dos alvéolos mamários em resposta à sucção do bebê,enquanto a prolactina estimula a produção contínua do leite.",

    // 2ª RESPOSTA
    "O hormônio que estimula a produção do leite é a prolactina, secretada pela hipófise anterior.",

    // 3ª RESPOSTA
    "A inflamação da mama que ocorre durante o período de amamentação é denominada mastite puerperal e geralmente resulta da combinação de estase do leite e infecção bacteriana",

    // 4ª RESPOSTA
    "O leite produzido nos primeiros dias após o parto é chamado de colostro, um líquido rico em anticorpos, proteínas e fatores de crescimento que protege e nutre o recém-nascido.",

    // 5ª RESPOSTA
    "A forma de alimentação exclusiva recomendada até os seis meses de vida é o aleitamento materno exclusivo, que fornece todos os nutrientes necessários para o crescimento e desenvolvimento saudável do bebê.",

    "Olá Boa noite!, meu nome é Cora Sense, Sou sua assistente virtual de amamentação. Como posso ajudar você hoje?"];

// ESCREVER NA TELA
function escreverNaTela(texto) {
    document.getElementById("tela").innerText = texto;
}

// FALAR EM VOZ
function falar(texto) {
    escreverNaTela(texto);  // <-- linha adicionada

    const discurso = new SpeechSynthesisUtterance(texto);
    discurso.lang = "pt-BR";
    discurso.rate = 1.5;
    window.speechSynthesis.speak(discurso);
}

// ESCUTAR MICROFONE
function ouvir() {
    const reconhecer = new webkitSpeechRecognition();
    reconhecer.lang = "pt-BR";
    reconhecer.start();

    reconhecer.onresult = function(event) {
        const textoFalado = event.results[0][0].transcript.toLowerCase();

        for (let i = 0; i < pergunta.length; i++) {
            if (textoFalado.includes(pergunta[i])) {
                falar(resposta[i]);
                return;
            }
        }

        falar("Desculpe, eu não entendi a sua pergunta.");
    };
}
