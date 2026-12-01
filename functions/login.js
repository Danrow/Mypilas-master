/*
No Cloudflare Pages, tem um recurso chamado Pages Functions:

Qualquer arquivo dentro da pasta functions/ vira automaticamente uma rota (endpoint) no servidor. O nome do arquivo define a URL.

---------------------------------------------------------------------
|Arquivo                             |Rota gerada                   |
|------------------------------------|------------------------------|
|functions/login.js                  |POST /login                   |
|functions/api/dados.js              |GET/POST /api/dados           |
---------------------------------------------------------------------

Então quando o frontend faz:

fetch("/login", { method: "POST", ... })

o Cloudflare Pages automaticamente roteia essa requisição para o arquivo functions/login.js, sem nenhum <script> ou import.
_________________________________________________________________________________________________________________
*/



/* --------------------------------------------------------------------------------------------------------------

onRequestPost → é o handler que responde especificamente a requisições POST na rota /login. (Existem também onRequestGet, onRequestDelete, etc.)

context → objeto que a plataforma passa com os dados da requisição. ⁠

-------------------------------------------------------------------------------------------------------------- */
export async function onRequestPost(context) {

    // Lê o corpo (body) da requisição e converte o JSON em objeto JavaScript. É o { usuario, senha } que o frontend enviou.
    const dados = await context.request.json(); 

     // context.env → variáveis de ambiente (segredos) configuradas no painel do Cloudflare (Dashboard → Pages → seu projeto → Settings → Environment Variables). Ali-se define um usuário e uma senha válidos.
    const usuario = context.env.usuario;
    const senha = context.env.senha;

    /* ---------------------------------------------------------
    Compara o que o usuário digitou com os segredos do servidor.

    200 → ok (o frontend vê resposta.ok === true)
    401 → não autorizado (o frontend vê resposta.ok === false)
    --------------------------------------------------------- */
    if (dados.usuario === usuario && dados.senha === senha){
        return new Response ("Autorizado", {status: 200})
    } else{
        return new Response ("Acesso Negado", {status: 401})
    }
}

/* ----------------------------------------------------------

-----------------------Resumo do fluxo-----------------------

Navegador (login.html)
    │
    │  fetch("/login", POST, {usuario, senha})
    ▼
Cloudflare Pages (servidor)
    │
    │  Roteia para functions/login.js → onRequestPost
    │  Compara com context.env.usuario / context.env.senha
    │
    │  Responde: 200 ou 401
    ▼
Navegador
    │
    │  resposta.ok → painel.html
    │  !resposta.ok  → "Usuário ou senha incorretos!"
---------------------------------------------------------- */