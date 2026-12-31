// VERIFICA SE TEM ITEM SALVO
// Executa assim que a página carrega para recuperar o histórico se tiver algo salvo
let raizSalva = localStorage.getItem("ultimaRaiz"); // Tenta pegar o resultado salvo da última raiz
if (raizSalva) {
    document.getElementById("resultado").innerHTML = raizSalva;
    // Garante que a caixinha branca aparece se houver histórico salvo
    document.querySelector('.container-resultado').style.display = 'block';
    document.getElementById('btn-limpar').style.display="inline-block";
}
let modoSalvo = localStorage.getItem("modoEscuro");
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️"; // Deixa o botão como Sol
}
// função para calcular a raiz quadrada
function raizQuadrada() {
// pegar os dados que o usuario digitou
    let numero = document.getElementById("numero").value.trim();
    let resultado = document.getElementById("resultado"); 
    
    //  Conferir se os campos estão vazios ou não são números
    if (numero === "" || isNaN(numero)) {
        resultado.innerHTML = "Por favor, insira um número para calcular a raiz quadrada ❌.";

        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // a caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
        document.getElementById('numero').focus(); 
        document.getElementById('btn-limpar').style.display="inline-block";
        return; // Para o código aqui se houver erro
    }

    // Limpa qualquer estilo de erro antigo:
    document.body.style.backgroundColor = ""; 
    resultado.style.color = ""; 

    // calcular a raiz quadrada
    let raiz = Math.sqrt(Number(numero));
    // Deixa o número limpo: limita a 2 casas se for quebrado, e deixa inteiro se for exato
    let resultadoRaiz = parseFloat(raiz.toFixed(2));

    // exibir o resultado na tela
    // Usa a formatação matemática com a raiz e o número em destaque
    //&radic; é o símbolo de raiz quadrada, e a linha em cima do número é feita com text-decoration: overline
    resultado.innerHTML =`&radic;<span style="text-decoration: overline;"><strong>${numero}</strong></span> = <strong>${resultadoRaiz}</strong>`;
    //  Salva o texto exato do resultado na memória do navegador
    localStorage.setItem("ultimaRaiz", resultado.innerHTML);

    // Caixinha branca aparece para mostrar o resultado de sucesso
    document.querySelector('.container-resultado').style.display = 'block';
    //mostra o botão de limpar
    document.getElementById('btn-limpar').style.display="inline-block";  
}
// função de limpar campos
function limpar() {
   let resultado = document.getElementById("resultado");
   document.getElementById("numero").value = "";
   resultado.innerHTML = "";
   document.body.style.backgroundColor = ""
   resultado.style.color = ""
   // Apaga o registro do navegador para não voltar ao atualizar a página
   localStorage.removeItem("ultimaRaiz");
   document.getElementById('numero').focus();
   document.querySelector('.container-resultado').style.display = 'none';    // esconde caixinha branca
    document.getElementById('btn-limpar').style.display="none";              // esconde o botão de limpar
}
// função de modo noturno
function toggleDarkMode() {
    // Adiciona a transição apenas quando o botão é clicado!
    document.body.classList.add("com-transicao");
    // 1. liga e desliga o botão noturno
    document.body.classList.toggle("dark-mode");
    
    // 2. Pega o botão e o resultado lá no HTML
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");
    let numero = document.getElementById("numero").value.trim();

    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; // o botão vira Sol
        localStorage.setItem("modoEscuro", "ativado"); // Salva que está ativado
        
        //  SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo escuro
        if (numero === "" || isNaN(numero)) {
            if (resultado.innerHTML !== "") { // Só muda se já tiver mensagem na tela
                document.body.style.backgroundColor = ""; // Limpa o antigo primeiro
                document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
                resultado.style.color = "#ff8a80"; // Vermelho pastel
            }
        }
    } else {
        botao.innerText = "🌙"; // o botão vira Lua
        localStorage.setItem("modoEscuro", "desativado"); // Salva que foi desativado
        
        //  SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo claro
        if (numero === "" || isNaN(numero)) {
            if (resultado.innerHTML !== "") {
                document.body.style.backgroundColor = ""; //  Limpa o antigo primeiro
                document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
                resultado.style.color = "#c62828"; // Vermelho escuro
            }
        }
    }
}