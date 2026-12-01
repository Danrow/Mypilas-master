/*
-----------------async-----------------
Uma função assíncrona é uma função que lida com operações que demoram (como falar com um servidor). ⁠ Ela sempre retorna uma Promise e permite usar await dentro dela. ⁠

Sem async, o JavaScript teria que "congelar" a página inteira esperando o servidor responder. Com async, a página continua funcionando enquanto espera.
---------------------------------------
*/

async function entrar() {

    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;
    /*
    -----------------await-----------------
    O await é um operador que pausa a execução de uma função assíncrona até que uma Promise seja resolvida ou rejeitada, retornando o valor final. ⁠
    Ele só pode ser usado dentro de funções declaradas com a palavra-chave async ou no nível superior de módulos. 
    ---------------------------------------

    -----------------fetch-----------------
    fetch é uma função nativa do navegador que faz uma requisição HTTP — ou seja, envia uma mensagem para um servidor e espera a resposta.
    ---------------------------------------
    ⁠*/
    let resposta = await fetch("/login", { // Envia uma requisição para a URL /login (relativa ao domínio do site)
        method: "POST", // Diz que estamos enviando dados ao servidor (em vez de apenas pedir dados, que seria GET)
        headers: {
            "Content-Type": "application/json" // Informa ao servidor que o formato dos dados enviados é JSON
        },
        body: JSON.stringify({ // Converte o objeto JavaScript em uma string JSON 
                               // (ex: {"usuario":"joao","senha":"123"}) para poder ser enviada
            usuario: usuario,
            senha: senha
        })
    });

    if (resposta.ok) {
        alert("Login realizado com sucesso!");
        window.location.href = "painel.html";
    }
    else {
        document.getElementById("mensagem").textContent = "Usuário ou senha incorretos!"
    }
    
}

function sair() {
    alert("Adeus");
    window.location.href = "login.html";
}