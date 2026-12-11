// "async" avisa que dentro da função vamos esperar respostas da internet
const buscarPokemon = async () => {
    // 1. Pega o nome digitado, em letras minúsculas (a API só aceita assim)
    const nome = document.getElementById("nomePokemon").value.toLowerCase().trim();
    const resultado = document.getElementById("resultado");

    // 2. Faz o pedido para a API, montando o endereço com o nome digitado
    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);

    // 3. Se o Pokémon não existir, a API responde com erro
    if (!resposta.ok) {
        resultado.innerHTML = "<p>Pokémon não encontrado. Confira o nome.</p>";
        return;
    }

    // 4. Transforma a resposta em objeto
    const pokemon = await resposta.json();

    // 5. Os tipos vêm numa lista, então usamos map para pegar só os nomes
    const tipos = pokemon.types.map((item) => item.type.name).join(", ");

    // 6. Mostra as informações na tela
    resultado.innerHTML = `
        <h2>${pokemon.name}</h2>
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
        <p>Número: ${pokemon.id}</p>
        <p>Tipo: ${tipos}</p>
        <p>Altura: ${pokemon.height / 10} m</p>
        <p>Peso: ${pokemon.weight / 10} kg</p>
    `;
};