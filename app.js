
/**
 * Ejercicio 1: Buscar y mostrar información del Pokemon con FETCH
 */
/**
 * Función para buscar pokemon ejercicio 1 y 2.
 * 
*/

/* FUNCIÓN ASÍNCRONA
async function buscarPokemon() {
    const input = document.getElementById('pokemon-input').value.toLowerCase().trim();
    const resultSection = document.getElementById('result-section');
    const pokemonDiv = document.getElementById('pokemon-data');

    if (input === "") {
        alert("Por favor, escribe el nombre de un Pokémon");
        return;
    }

    try {
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${input}`);

        if (!respuesta.ok) {
            throw new Error("Pokémon no encontrado");
        }

        const datos = await response.json();

        pokemonDiv.innerHTML = `
            <h3>${datos.nombre.toUpperCase()}</h3>
            <p><strong>ID:</strong> ${datos.id}</p>
            <img src="${datos.sprites.front_default}" alt="Imagen de ${datos.nombre}">
        `;

        resultSection.classList.remove('hidden');

    } catch (error) {
        pokemonDiv.innerHTML = `<p>${error.message}</p>`;
        resultSection.classList.remove('hidden');
    }
}
*/

function buscarPokemon() {
    const input = document.getElementById('pokemon-input').value.toLowerCase().trim();
    const resultSection = document.getElementById('result-section');
    const pokemonDiv = document.getElementById('pokemon-data');

    if (input === "") {
        alert("Por favor, escribe el nombre de un Pokémon");
        return;
    }

    fetch(`https://pokeapi.co/api/v2/pokemon/${input}`)
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error("Pokémon no encontrado");
            }
            return respuesta.json();
        })
        .then(poke => {
            pokemonDiv.innerHTML = `
                <h3>${poke.nombre.toUpperCase()}</h3>
                <p><strong>ID:</strong> ${poke.id}</p>
                <img src="${poke.sprites.front_default}" alt="Imagen de ${poke.nombre}">
                <br><button id="add-collection-btn">Agregar a la colección</button>
            `;

            resultSection.classList.remove('hidden');

            document.getElementById('add-collection-btn').addEventListener('click', () => {
                const pokemon = {
                    nombre: poke.nombre,
                    sprite: poke.sprites.front_default
                };

                agregarPokemonAColeccion(pokemon)
                    .then(mensaje => {
                        alert(mensaje);
                    });
            });
        })

        
        .catch(error => {
            pokemonDiv.innerHTML = `
                <p style="color: red;">
                    El Pokémon no fue encontrado. Intenta con otro nombre.
                </p>
            `;
            resultSection.classList.remove('hidden');
            console.error(error);
        });
}

document.getElementById('search-btn').addEventListener('click', buscarPokemon);

/**
 * Ejercicio 3: buscar pokemon con JQuery AJAX.
 */

function buscarPokemonJQueryAJAX(){
    const nombrePokemon = $('#pokemon-input').val().toLowerCase().trim();
    const resultSection = $('#result-section');
    const pokemonDiv = $('#pokemon-data');

    if (nombrePokemon === "") {
        alert("Por favor, escribe el nombre de un Pokémon");
        return;
    }

    $.ajax({
        url: `https://pokeapi.co/api/v2/pokemon/${nombrePokemon}`,
        method: 'GET',
        dataType: 'json',

        success: function (poke) {
            pokemonDiv.html(`
                <h3>${poke.nombre.toUpperCase()}</h3>
                <p><strong>ID:</strong> ${poke.id}</p>
                <img src="${poke.sprites.front_default}" alt="Imagen de ${poke.nombre}">
            `);

            resultSection.removeClass('hidden');
        },

        error: function () {
            pokemonDiv.html(`
                <p style="color: red;">
                    El Pokémon no fue encontrado. Intenta con otro nombre.
                </p>
            `);

            resultSection.removeClass('hidden');
        }
    });
}

/**
 * Haciendo uso de JQuery, descomentar para usar la función buscarPokemonJQueryAJAX
*/
$(document).ready(function(){
    $('#search-btn').on('click', buscarPokemonJQueryAJAX);
}); 

/*
    Ejercicio 4: Crear una lista de Pokémon capturados 
*/

const coleccionPokemon = [];

function agregarPokemonAColeccion(pokemon) {
    return new Promise((resolve) => {
        setTimeout(() => {
            coleccionPokemon.push(pokemon);
            resolve("Pokémon agregado a la colección");
        }, 500);
    });
}

function mostrarColeccion() {
    const collectionSection = document.getElementById('collection-section');
    const collectionList = document.getElementById('collection-list');

    collectionList.innerHTML = "";

    if (coleccionPokemon.length === 0) {
        collectionList.innerHTML = "<p>No has capturado ningún Pokémon.</p>";
    } else {
        coleccionPokemon.forEach(pokemon => {
            const div = document.createElement('div');
            div.innerHTML = `
                <h4>${pokemon.nombre.toUpperCase()}</h4>
                <img src="${pokemon.sprite}" alt="${pokemon.nombre}">
            `;
            collectionList.appendChild(div);
        });
    }

    collectionSection.classList.remove('hidden');
}

document.getElementById('view-collection-btn').addEventListener('click', mostrarColeccion);


