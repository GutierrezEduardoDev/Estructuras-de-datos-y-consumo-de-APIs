//17. Cazador de Pokémons
fetch("https://pokeapi.co/api/v2/pokemon/ditto")
.then(respuesta => respuesta.json())
.then(pokemon => {
    console.log("Nombre:", pokemon.name);
    console.log("Peso:", pokemon.weight);
})
.catch(error => console.log(error));
