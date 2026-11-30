async function entrar() {
    let usuario = document.getElementById("usuario").Value;
    let senha = document.getElementById("senha").value;
    let resposta = await fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "appliacation/json"
        },
        body: JSON.stringify({
            usuario: usuario,
            senha: senha
        })
    });

    if (resposta.ok) {
        alert("Login realizado com sucesso!");
        window.location.href = "painel.html";
    }
    else {
        document.getElementById("mensagem").textContent = ""
    }
}

function sair() {
    alert("Adeus");
    window.location.href = "login.html";
}