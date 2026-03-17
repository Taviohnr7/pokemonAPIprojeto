const lista = document.getElementById("pokemon-list");
const busca = document.getElementById("search");
const btnBusca = document.getElementById("btn-search");

// ==========================
// BUSCAR POKEMON POR NOME
// ==========================
async function pesquisarPokemon() {
  const nome = busca.value.toLowerCase().trim();

  if (nome === "") return;

  lista.innerHTML = `
    <div class="col-12 text-center">
      Carregando...
    </div>
  `;

  try {
    const resposta = await fetch(
      "https://pokeapi.co/api/v2/pokemon/" + nome
    );

    if (!resposta.ok) throw new Error();

    const pokemon = await resposta.json();

    mostrarPokemon(pokemon);
  } catch (erro) {
    lista.innerHTML = `
      <div class="col-12 text-center text-danger">
        Pokémon não encontrado
      </div>
    `;
  }
}

// ==========================
// MOSTRAR CARD
// ==========================
function mostrarPokemon(p) {
  lista.innerHTML = `
    <div class="col-12 col-md-4 col-lg-3 mx-auto">
      <div class="card text-center shadow-sm">
        <img src="${p.sprites.front_default}" class="card-img-top p-3">
        <div class="card-body">
          <h6>#${p.id.toString().padStart(3, "0")}</h6>
          <h5 class="text-capitalize">${p.name}</h5>
          <span class="badge bg-success">
            ${p.types[0].type.name}
          </span>
        </div>
      </div>
    </div>
  `;
}

// ==========================
// EVENTOS
// ==========================
btnBusca.addEventListener("click", pesquisarPokemon);

busca.addEventListener("keyup", function (e) {
  if (e.key === "Enter") {
    pesquisarPokemon();
  }
});

async function carregarIniciais() {
  lista.innerHTML = `
    <div class="col-12 text-center">
      Carregando...
    </div>
  `;

  const resposta = await fetch(
    "https://pokeapi.co/api/v2/pokemon?limit=12"
  );

  const dados = await resposta.json();

  let html = "";

  for (let i = 0; i < dados.results.length; i++) {
    const respPokemon = await fetch(dados.results[i].url);
    const p = await respPokemon.json();

    html += `
      <div class="col-6 col-md-4 col-lg-3">
        <div class="card text-center shadow-sm h-100">
          <img src="${p.sprites.front_default}" class="card-img-top p-3">
          <div class="card-body">
            <h6>#${p.id.toString().padStart(3, "0")}</h6>
            <h5 class="text-capitalize">${p.name}</h5>
            <span class="badge bg-success">
              ${p.types[0].type.name}
            </span>
          </div>
        </div>
      </div>
    `;
  }

  lista.innerHTML = html;
}
carregarIniciais();