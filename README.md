# Pokédex - Projeto Evolutivo

Este projeto é uma Pokédex interativa que passou por uma grande evolução. O projeto foi transformado de uma página estática simples para uma aplicação web dinâmica e rica em recursos, consumindo dados em tempo real.

## 🕰️ Como era antes (Versão Inicial Estática)

Na sua versão original, o projeto funcionava de forma totalmente estática e manual:
- **Apenas 10 Pokémon:** A listagem lateral mostrava apenas 10 opções de Pokémon.
- **Dados Fixos (Hardcoded):** Todas as informações (nomes, tipos, HP, ataque, defesa e descrições) estavam escritas diretamente e fixas dentro do arquivo HTML.
- **Arquivos Locais (src/):** As imagens de fundo, ícones e, principalmente, os GIFs animados e imagens de cada Pokémon eram arquivos físicos salvos dentro da pasta `src/` do projeto. Isso impedia o crescimento da aplicação, pois adicionar novos Pokémon exigiria baixar e configurar os arquivos um por um manualmente.
- **Lógica Simples:** O JavaScript apenas alternava a classe "ativo" para exibir ou esconder os elementos que já existiam na tela.

## 🚀 Como está agora (Versão Dinâmica com API)

O código foi completamente refatorado com JavaScript moderno para se tornar uma aplicação dinâmica, escalável e conectada à internet:
- **Geração 1 Completa:** A Pokédex agora renderiza automaticamente todos os 151 Pokémon originais de Kanto.
- **Integração com a PokéAPI:** Os dados não estão mais no HTML. O JavaScript faz requisições em tempo real para a [PokéAPI](https://pokeapi.co/) para buscar atributos, tipos e estatísticas.
- **Mídia via Nuvem:** As imagens oficiais e sprites não ficam mais ocupando espaço na pasta local. Elas são puxadas dinamicamente via URL da API.
- **Novas Funcionalidades Premium:**
  - O HTML é montado de forma dinâmica (`renderList`).
  - As descrições dos Pokémon são buscadas na API e traduzidas/filtradas para o Português.
  - Foi adicionado um **Modal Interativo** para exibir variações e formas especiais.
  - Indicadores visuais e acesso fácil para formas **Shiny**, **Mega Evoluções** e **Gigantamax** de cada Pokémon.

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura base da aplicação.
- **CSS3:** Estilização, variáveis de cores baseadas nos tipos de Pokémon, responsividade e animações.
- **JavaScript (Vanilla):** Lógica principal, manipulação avançada do DOM, e consumo assíncrono de API (`fetch`, `async/await`, `Promises`).
- **PokéAPI:** API REST pública e gratuita que fornece todos os dados do universo Pokémon.

