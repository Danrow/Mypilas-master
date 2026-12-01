// https://servicodados.ibge.gov.br/api/docs/
async function carregarEstados() {
  let url = "https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome";
  let resposta = await fetch(url);
  let estados = await resposta.json();
  let selecionarEstado = document.getElementById("estado");
  for (let estado of estados){
    selecionarEstado.innerHTML += 
      `<option value="${estado.sigla}">${estado.nome}</option>`;
  }
}

async function carregarCidades() {
  let estado = document.getElementById("estado").value;
  let url = `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estado}/municipios?orderBy=nome`;
  let resposta = await fetch(url);
  let cidades = await resposta.json();
  let selecionarCidade = document.getElementById("cidade");
  selecionarCidade.innerHTML = '<option value="">Selecione</options>';
  for (let cidade of cidades){
    selecionarCidade.innerHTML += 
      `<option value="${cidade.nome}">${cidade.nome}</option>`;
  }

  selecionarCidade.disabled = false;
}

carregarEstados();