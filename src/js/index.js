const botaoAlterarTema = document.getElementById("botao-alterar-tema");
const body = document.querySelector("body");
const imagemBotaoTrocaDeTema = document.querySelector(".imagem-botao");

botaoAlterarTema.addEventListener("click", () => {
  const modoEscuroEstaAtivo = body.classList.contains("modo-escuro");

  body.classList.toggle("modo-escuro");

  if (modoEscuroEstaAtivo) {
    imagemBotaoTrocaDeTema.setAttribute("src", "./src/imagens/sun.png");
  } else {
    imagemBotaoTrocaDeTema.setAttribute("src", "./src/imagens/moon.png");
  }
});

const typeTranslations = {
    grass: 'grama',
    poison: 'veneno',
    fire: 'fogo',
    water: 'agua',
    bug: 'inseto',
    flying: 'voador',
    normal: 'normal',
    electric: 'eletrico',
    ground: 'terra',
    fairy: 'fada',
    fighting: 'lutador',
    psychic: 'psiquico',
    rock: 'pedra',
    steel: 'metal',
    ice: 'gelo',
    ghost: 'fantasma',
    dragon: 'dragao'
};



function renderizarPokemons() {
    const listaPokemon = document.getElementById("lista-pokemon");
    if (!listaPokemon) return;

    let html = "";
    
    pokemonData.forEach(pokemon => {
        const idFormatado = "#" + pokemon.id.toString().padStart(3, '0');
        const descricao = descricoesOriginais[pokemon.id] || pokemon.description;
        
        let tiposHtml = "";
        pokemon.types.forEach(tipoIngles => {
            const tipoPt = typeTranslations[tipoIngles] || tipoIngles;
            const classeTipo = tipoPt.toLowerCase();
            tiposHtml += `<li class="tipo ${classeTipo}">${tipoPt.charAt(0).toUpperCase() + tipoPt.slice(1)}</li>`;
        });
        
        // Listas de IDs com Mega e Gmax da Gen 1
        const temMega = [3, 6, 9, 15, 18, 65, 80, 94, 115, 127, 130, 142, 150];
        const temGmax = [3, 6, 9, 12, 25, 52, 68, 94, 99, 131, 133, 143];
        
        let badgesHtml = "";
        
        const megaSvg = `
        <svg class="badge-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" title="Possui Mega Evolução">
            <defs>
                <linearGradient id="mega" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#41A4F5"/>
                    <stop offset="30%" stop-color="#8E44AD"/>
                    <stop offset="70%" stop-color="#E74C3C"/>
                    <stop offset="100%" stop-color="#F1C40F"/>
                </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="46" fill="url(#mega)" stroke="#fff" stroke-width="4"/>
            <path d="M 50 15 L 80 50 L 50 85 L 20 50 Z" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
            <path d="M 50 30 Q 75 50 50 70 Q 25 50 50 30" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
            <circle cx="50" cy="50" r="7" fill="#fff"/>
        </svg>`;

        const gmaxSvg = `
        <svg class="badge-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" title="Possui forma Gigantamax">
            <circle cx="50" cy="50" r="46" fill="#D32F2F" stroke="#fff" stroke-width="4"/>
            <rect x="35" y="30" width="30" height="12" rx="6" fill="#FFCDD2"/>
            <rect x="25" y="50" width="50" height="14" rx="7" fill="#FFCDD2"/>
            <rect x="15" y="70" width="70" height="16" rx="8" fill="#FFCDD2"/>
        </svg>`;

        if (temMega.includes(pokemon.id) || temGmax.includes(pokemon.id)) {
            badgesHtml += `<div class="badges-formas">`;
            if (temMega.includes(pokemon.id)) {
                badgesHtml += megaSvg;
            }
            if (temGmax.includes(pokemon.id)) {
                badgesHtml += gmaxSvg;
            }
            badgesHtml += `</div>`;
        }
        
        html += `
            <li class="cartao-pokemon" onclick="abrirModal(${pokemon.id})">
                ${badgesHtml}
                <div class="informacoes">
                    <span>${pokemon.name}</span>
                    <span>${idFormatado}</span>
                </div>
                <img src="${pokemon.gif}" alt="${pokemon.name}" class="gif">

                <ul class="tipos">
                    ${tiposHtml}
                </ul>

                <p class="descricao">${descricao}</p>
            </li>
        `;
    });
    
    listaPokemon.innerHTML = html;
}

// Chamar a função quando o script for carregado
if (typeof pokemonData !== 'undefined') {
    renderizarPokemons();
} else {
    console.error("pokemonData não foi carregado corretamente.");
}

// Lógica do Modal
const modal = document.getElementById("modal-pokemon");
const fecharModalBtn = document.getElementById("fechar-modal");
const btnNormal = document.getElementById("btn-normal");
const btnShiny = document.getElementById("btn-shiny");
const imgModal = document.getElementById("modal-imagem");
const nomeModal = document.getElementById("modal-nome");
const divFormas = document.getElementById("modal-formas");
const containerFormas = document.getElementById("container-formas");
const containerAtributos = document.getElementById("container-atributos");
const containerHabilidades = document.getElementById("container-habilidades");

let pokemonAtualId = 1;
let formaAtualId = 1;

async function abrirModal(id) {
    pokemonAtualId = id;
    formaAtualId = id;
    
    const pokemon = pokemonData.find(p => p.id === id);
    if (!pokemon) return;

    nomeModal.innerText = pokemon.name;
    imgModal.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
    
    // Resetar botões
    btnNormal.classList.add("ativo");
    btnShiny.classList.remove("ativo");
    
    modal.classList.remove("escondido");
    
    buscarInfoExtra(formaAtualId);
    
    // Buscar variações na API
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}/`);
        const data = await response.json();
        
        divFormas.innerHTML = "";
        
        // Se houver mais de uma variedade (como Megas ou Alola)
        if (data.varieties && data.varieties.length > 1) {
            containerFormas.classList.remove("escondido");
            
            data.varieties.forEach(variety => {
                const urlParts = variety.pokemon.url.split("/");
                const formId = urlParts[urlParts.length - 2];
                let formName = variety.pokemon.name.replace(pokemon.name.toLowerCase() + "-", "").replace("-", " ");
                
                if (variety.is_default) {
                    formName = "Padrão";
                }
                
                const btnForma = document.createElement("button");
                btnForma.className = variety.is_default ? "btn-alternancia ativo" : "btn-alternancia";
                btnForma.innerText = formName;
                btnForma.onclick = () => {
                    // Remover ativo de todos os botões de forma
                    Array.from(divFormas.children).forEach(b => b.classList.remove("ativo"));
                    btnForma.classList.add("ativo");
                    
                    formaAtualId = formId;
                    atualizarImagemModal();
                    buscarInfoExtra(formaAtualId);
                };
                
                divFormas.appendChild(btnForma);
            });
        } else {
            containerFormas.classList.add("escondido");
        }
    } catch (err) {
        console.error("Erro ao buscar formas:", err);
        containerFormas.classList.add("escondido");
    }
}

function atualizarImagemModal() {
    const isShiny = btnShiny.classList.contains("ativo");
    const shinyStr = isShiny ? "shiny/" : "";
    imgModal.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${shinyStr}${formaAtualId}.png`;
}

btnNormal.onclick = () => {
    btnNormal.classList.add("ativo");
    btnShiny.classList.remove("ativo");
    atualizarImagemModal();
};

btnShiny.onclick = () => {
    btnShiny.classList.add("ativo");
    btnNormal.classList.remove("ativo");
    atualizarImagemModal();
};

fecharModalBtn.onclick = () => {
    modal.classList.add("escondido");
};

// Fechar modal ao clicar fora
window.onclick = (event) => {
    if (event.target == modal) {
        modal.classList.add("escondido");
    }
};

const nomesAtributosPt = {
    hp: "HP",
    attack: "Ataque",
    defense: "Defesa",
    "special-attack": "Sp. Atk",
    "special-defense": "Sp. Def",
    speed: "Veloc."
};

async function buscarInfoExtra(idBusca) {
    containerAtributos.innerHTML = "<p>Carregando...</p>";
    containerHabilidades.innerHTML = "<p>Carregando...</p>";
    
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${idBusca}/`);
        const data = await response.json();
        
        // Renderizar Atributos
        let htmlAtributos = "";
        data.stats.forEach(statObj => {
            const nomePt = nomesAtributosPt[statObj.stat.name] || statObj.stat.name;
            const valor = statObj.base_stat;
            const porcentagem = Math.min((valor / 255) * 100, 100);
            
            htmlAtributos += `
                <div class="stat-linha">
                    <span class="stat-nome">${nomePt}</span>
                    <span class="stat-valor">${valor}</span>
                    <div class="stat-barra-bg">
                        <div class="stat-barra-fill" style="width: ${porcentagem}%;"></div>
                    </div>
                </div>
            `;
        });
        containerAtributos.innerHTML = htmlAtributos;
        
        // Renderizar Habilidades com Tipos
        let htmlHabilidades = "";
        const movesLimitados = data.moves.slice(0, 4);
        
        // Buscar os detalhes de cada golpe simultaneamente para obter seus tipos
        const movesDetails = await Promise.all(
            movesLimitados.map(m => fetch(m.move.url).then(res => res.json()))
        );

        movesDetails.forEach(moveData => {
            const moveName = moveData.name.replace("-", " ");
            const moveTypeEn = moveData.type.name;
            const moveTypePt = typeTranslations[moveTypeEn] || moveTypeEn;
            const classeTipo = moveTypePt.toLowerCase(); // Usa as classes CSS já existentes (fogo, agua, etc)
            
            htmlHabilidades += `<span class="tag-habilidade tipo-golpe ${classeTipo}">${moveName}</span>`;
        });
        
        if(movesLimitados.length === 0) {
            htmlHabilidades = "<p>Nenhuma habilidade encontrada.</p>";
        }
        containerHabilidades.innerHTML = htmlHabilidades;
        
    } catch (err) {
        console.error("Erro ao buscar info extra:", err);
        containerAtributos.innerHTML = "<p>Erro ao carregar.</p>";
        containerHabilidades.innerHTML = "<p>Erro ao carregar.</p>";
    }
}