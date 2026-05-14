const pokemonData = [  {
    "id": 1,
    "name": "Bulbasaur",
    "types": ["grass","poison"],
    "description": "Una rara semilla le fue plantada en el lomo al nacer. La planta brota y crece con este Pokémon.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/1.gif"
  },  {
    "id": 2,
    "name": "Ivysaur",
    "types": ["grass","poison"],
    "description": "Este Pokémon tiene un bulbo en el lomo. Dicen que, al absorber nutrientes, el bulbo se transforma en una flor grande.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/2.gif"
  },  {
    "id": 3,
    "name": "Venusaur",
    "types": ["grass","poison"],
    "description": "Llena su cuerpo de energía con los rayos solares que captan los anchos pétalos de su flor.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/3.gif"
  },  {
    "id": 4,
    "name": "Charmander",
    "types": ["fire"],
    "description": "La llama de su cola indica la fuerza vital de Charmander. Será brillante si está sano.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/4.gif"
  },  {
    "id": 5,
    "name": "Charmeleon",
    "types": ["fire"],
    "description": "Suele usar la cola para derribar a su rival. Cuando lo tira, se vale de sus afiladas garras para acabar con él.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/5.gif"
  },  {
    "id": 6,
    "name": "Charizard",
    "types": ["fire","flying"],
    "description": "Cuando lanza una descarga de fuego supercaliente, la roja llama de su cola brilla más intensamente.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/6.gif"
  },  {
    "id": 7,
    "name": "Squirtle",
    "types": ["water"],
    "description": "Se protege con su caparazón y luego contraataca lanzando agua a presión cuando tiene oportunidad.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/7.gif"
  },  {
    "id": 8,
    "name": "Wartortle",
    "types": ["water"],
    "description": "Si es golpeado, esconderá su cabeza. Aun así, su cola puede seguir golpeando.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/8.gif"
  },  {
    "id": 9,
    "name": "Blastoise",
    "types": ["water"],
    "description": "Para acabar con su enemigo, lo aplasta con el peso de su cuerpo. En momentos de apuro, se esconde en el caparazón.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/9.gif"
  },  {
    "id": 10,
    "name": "Caterpie",
    "types": ["bug"],
    "description": "Para protegerse despide un hedor horrible de sus antenas, con el que repele a sus enemigos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/10.gif"
  },  {
    "id": 11,
    "name": "Metapod",
    "types": ["bug"],
    "description": "Su frágil cuerpo está recubierto de una coraza dura como el acero. Permanece quieto en su desarrollo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/11.gif"
  },  {
    "id": 12,
    "name": "Butterfree",
    "types": ["bug","flying"],
    "description": "Adora el néctar de las flores. Puede localizar hasta las más pequeñas cantidades de polen.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/12.gif"
  },  {
    "id": 13,
    "name": "Weedle",
    "types": ["bug","poison"],
    "description": "Suele habitar bosques y praderas. Tiene un afilado y venenoso aguijón de unos 5 cm encima de la cabeza.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/13.gif"
  },  {
    "id": 14,
    "name": "Kakuna",
    "types": ["bug","poison"],
    "description": "Casi incapaz de moverse, este Pokémon solo puede endurecer su caparazón para protegerse.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/14.gif"
  },  {
    "id": 15,
    "name": "Beedrill",
    "types": ["bug","poison"],
    "description": "Tiene 3 aguijones venenosos en sus patas y cola. Suelen pinchar a sus enemigos repetidas veces.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/15.gif"
  },  {
    "id": 16,
    "name": "Pidgey",
    "types": ["normal","flying"],
    "description": "Muy común en bosques y selvas. Aletea al nivel del suelo para levantar la gravilla.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/16.gif"
  },  {
    "id": 17,
    "name": "Pidgeotto",
    "types": ["normal","flying"],
    "description": "Tiene unas garras desarrolladas. Puede atrapar un Exeggcute y transportarlo desde una distancia de casi 100 km.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/17.gif"
  },  {
    "id": 18,
    "name": "Pidgeot",
    "types": ["normal","flying"],
    "description": "Cuando caza, vuela muy deprisa a ras del agua y sorprende a inocentes presas como Magikarp.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/18.gif"
  },  {
    "id": 19,
    "name": "Rattata",
    "types": ["normal"],
    "description": "Vive allí donde haya comida disponible. Busca todo el día, sin descanso, algo comestible.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/19.gif"
  },  {
    "id": 20,
    "name": "Raticate",
    "types": ["normal"],
    "description": "Lima sus colmillos royendo objetos duros. Con ellos puede destruir incluso paredes de hormigón.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/20.gif"
  },  {
    "id": 21,
    "name": "Spearow",
    "types": ["normal","flying"],
    "description": "Muy protector de su territorio, mueve sus cortas alas sin descanso para lanzarse a toda velocidad.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/21.gif"
  },  {
    "id": 22,
    "name": "Fearow",
    "types": ["normal","flying"],
    "description": "Con sus enormes y magníficas alas, puede seguir volando sin tener que aterrizar para descansar.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/22.gif"
  },  {
    "id": 23,
    "name": "Ekans",
    "types": ["poison"],
    "description": "Cuanto más viejo, más crece este Pokémon. Por la noche, descansa en las ramas de los árboles.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/23.gif"
  },  {
    "id": 24,
    "name": "Arbok",
    "types": ["poison"],
    "description": "El dibujo que tiene en la panza aterroriza. Los rivales más débiles salen huyendo al verlo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/24.gif"
  },  {
    "id": 25,
    "name": "Pikachu",
    "types": ["electric"],
    "description": "Levanta su cola para vigilar los alrededores. A veces, puede ser alcanzado por un rayo en esa pose.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/25.gif"
  },  {
    "id": 26,
    "name": "Raichu",
    "types": ["electric"],
    "description": "Cuando se carga de electricidad, sus músculos se tensan y se vuelve más agresivo de lo normal.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/26.gif"
  },  {
    "id": 27,
    "name": "Sandshrew",
    "types": ["ground"],
    "description": "Este Pokémon permanece bajo tierra. Si se siente amenazado, se enrosca para defenderse.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/27.gif"
  },  {
    "id": 28,
    "name": "Sandslash",
    "types": ["ground"],
    "description": "Si cava a gran velocidad, puede que se le caigan las garras y púas. Vuelven a crecerle en un día.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/28.gif"
  },  {
    "id": 29,
    "name": "Nidoran-f",
    "types": ["poison"],
    "description": "Aunque pequeñas, sus venenosas púas son muy peligrosas. Tienen un cuerno más pequeño que los machos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/29.gif"
  },  {
    "id": 30,
    "name": "Nidorina",
    "types": ["poison"],
    "description": "Tiene un carácter afable. Emite ondas ultrasónicas para confundir al enemigo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/30.gif"
  },  {
    "id": 31,
    "name": "Nidoqueen",
    "types": ["poison","ground"],
    "description": "Usa su cuerpo duro y escamoso para sellar la entrada a su madriguera y protegerse de los depredadores.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/31.gif"
  },  {
    "id": 32,
    "name": "Nidoran-m",
    "types": ["poison"],
    "description": "Saca las orejas por encima de la hierba para explorar el territorio. Le protege su cuerno venenoso.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/32.gif"
  },  {
    "id": 33,
    "name": "Nidorino",
    "types": ["poison"],
    "description": "Levanta sus grandes orejas para vigilar. Si detecta algo, atacará de inmediato.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/33.gif"
  },  {
    "id": 34,
    "name": "Nidoking",
    "types": ["poison","ground"],
    "description": "Es fácil reconocerlo por tener una dura piel y un gran cuerno lleno de peligrosísimo veneno.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/34.gif"
  },  {
    "id": 35,
    "name": "Clefairy",
    "types": ["fairy"],
    "description": "Se dice que la felicidad llegará a quien vea a un grupo de Clefairy bailando a la luz de la luna llena.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/35.gif"
  },  {
    "id": 36,
    "name": "Clefable",
    "types": ["fairy"],
    "description": "Su oído es tan agudo que puede oír una aguja caer a 1 km. Vive en montañas solitarias.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/36.gif"
  },  {
    "id": 37,
    "name": "Vulpix",
    "types": ["fire"],
    "description": "Cuando nace solo tiene una cola, pero a medida que crece, esta se va dividiendo desde la punta.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/37.gif"
  },  {
    "id": 38,
    "name": "Ninetales",
    "types": ["fire"],
    "description": "Tiene nueve colas y un pelaje de color dorado. Dicen que este Pokémon llega a vivir 1000 años.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/38.gif"
  },  {
    "id": 39,
    "name": "Jigglypuff",
    "types": ["normal","fairy"],
    "description": "Cautiva con la mirada a su enemigo y hace que se quede profundamente dormido mientras entona una dulce melodía.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/39.gif"
  },  {
    "id": 40,
    "name": "Wigglytuff",
    "types": ["normal","fairy"],
    "description": "Su piel es tan suave que si dos de ellos se acurrucan juntos, no querrán separarse nunca.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/40.gif"
  },  {
    "id": 41,
    "name": "Zubat",
    "types": ["poison","flying"],
    "description": "Aunque carezca de ojos, puede detectar obstáculos con las ondas ultrasónicas que emite su boca.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/41.gif"
  },  {
    "id": 42,
    "name": "Golbat",
    "types": ["poison","flying"],
    "description": "Cuando ataque, seguirá chupando energía de su víctima, aunque pese tanto que ya no pueda volar.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/42.gif"
  },  {
    "id": 43,
    "name": "Oddish",
    "types": ["grass","poison"],
    "description": "Durante el día, se agazapa en el frío subsuelo huyendo del sol. La luz de la luna le hace crecer mucho.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/43.gif"
  },  {
    "id": 44,
    "name": "Gloom",
    "types": ["grass","poison"],
    "description": "¡Huele bastante mal! De todas formas, una de cada mil personas aprecian su fétido olor.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/44.gif"
  },  {
    "id": 45,
    "name": "Vileplume",
    "types": ["grass","poison"],
    "description": "Cuanto mayores son sus pétalos, más tóxico es su polen. Le pesa la cabeza y le cuesta mantenerla erguida.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/45.gif"
  },  {
    "id": 46,
    "name": "Paras",
    "types": ["bug","grass"],
    "description": "Lleva en el lomo dos setas parásitas llamadas tochukaso, que crecen con él.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/46.gif"
  },  {
    "id": 47,
    "name": "Parasect",
    "types": ["bug","grass"],
    "description": "Parasect está dominado por una seta parásita mayor que él. Dispersa esporas venenosas.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/47.gif"
  },  {
    "id": 48,
    "name": "Venonat",
    "types": ["bug","poison"],
    "description": "Sus grandes ojos son en realidad grupos de ojos diminutos. Por la noche se siente atraído por la luz.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/48.gif"
  },  {
    "id": 49,
    "name": "Venomoth",
    "types": ["bug","poison"],
    "description": "Lanza unas escamas que paralizan a cualquiera. Quien las toque, no podrá ni ponerse de pie.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/49.gif"
  },  {
    "id": 50,
    "name": "Diglett",
    "types": ["ground"],
    "description": "Vive un metro por debajo del suelo, donde se alimenta de raíces. También aparece en la superficie.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/50.gif"
  },  {
    "id": 51,
    "name": "Dugtrio",
    "types": ["ground"],
    "description": "En combate, cava la tierra, se esconde y sale de repente para golpear a su rival. Nunca se sabe por dónde puede aparecer.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/51.gif"
  },  {
    "id": 52,
    "name": "Meowth",
    "types": ["normal"],
    "description": "Es de naturaleza nocturna. Le atraen los objetos brillantes.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/52.gif"
  },  {
    "id": 53,
    "name": "Persian",
    "types": ["normal"],
    "description": "Aunque es muy admirado por el pelo, es difícil de entrenar como mascota, porque es un poco travieso.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/53.gif"
  },  {
    "id": 54,
    "name": "Psyduck",
    "types": ["water"],
    "description": "Padece continuamente dolores de cabeza. Cuando son muy fuertes, empieza a usar misteriosos poderes.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/54.gif"
  },  {
    "id": 55,
    "name": "Golduck",
    "types": ["water"],
    "description": "Aparece en ríos al anochecer. Puede usar poderes telequinéticos si su frente brilla misteriosamente.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/55.gif"
  },  {
    "id": 56,
    "name": "Mankey",
    "types": ["fighting"],
    "description": "Es peligroso acercarse si se enfada sin razón aparente, ya que no distingue entre amigos y enemigos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/56.gif"
  },  {
    "id": 57,
    "name": "Primeape",
    "types": ["fighting"],
    "description": "Solo se calma cuando nadie está cerca. Llegar a ver ese momento es realmente difícil.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/57.gif"
  },  {
    "id": 58,
    "name": "Growlithe",
    "types": ["fire"],
    "description": "Es muy agradable y leal. Para ahuyentar al enemigo, se pone a ladrar y a dar bocados.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/58.gif"
  },  {
    "id": 59,
    "name": "Arcanine",
    "types": ["fire"],
    "description": "Un Pokémon muy admirado desde la antigüedad por su belleza. Corre ágilmente como si tuviera alas.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/59.gif"
  },  {
    "id": 60,
    "name": "Poliwag",
    "types": ["water"],
    "description": "Tiene una piel extraordinaria, fina y húmeda, que deja entrever las vísceras que tiene dispuestas en espiral.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/60.gif"
  },  {
    "id": 61,
    "name": "Poliwhirl",
    "types": ["water"],
    "description": "Capaz de vivir dentro o fuera del agua. Fuera del agua suda para mantener baboso su cuerpo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/61.gif"
  },  {
    "id": 62,
    "name": "Poliwrath",
    "types": ["water","fighting"],
    "description": "Tiene músculos muy desarrollados. Es capaz de nadar en el océano sin descanso.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/62.gif"
  },  {
    "id": 63,
    "name": "Abra",
    "types": ["psychic"],
    "description": "Duerme 18 horas al día y mientras lo hace es capaz de usar una serie de poderes extrasensoriales.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/63.gif"
  },  {
    "id": 64,
    "name": "Kadabra",
    "types": ["psychic"],
    "description": "Cuando utiliza su poder psíquico, emite poderosas ondas alfa que pueden destruir dispositivos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/64.gif"
  },  {
    "id": 65,
    "name": "Alakazam",
    "types": ["psychic"],
    "description": "Sus neuronas se multiplican continuamente durante su vida. Por eso, siempre lo recuerda todo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/65.gif"
  },  {
    "id": 66,
    "name": "Machop",
    "types": ["fighting"],
    "description": "Levanta un Graveler para mantener sus músculos en forma. Domina todas las artes marciales.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/66.gif"
  },  {
    "id": 67,
    "name": "Machoke",
    "types": ["fighting"],
    "description": "Su musculoso cuerpo es tan fuerte que usa un cinto antifuerza para controlar sus movimientos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/67.gif"
  },  {
    "id": 68,
    "name": "Machamp",
    "types": ["fighting"],
    "description": "Tiene cuatro brazos tan bien desarrollados que puede dar una serie de 1000 puñetazos en cuestión de dos segundos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/68.gif"
  },  {
    "id": 69,
    "name": "Bellsprout",
    "types": ["grass","poison"],
    "description": "Aunque su cuerpo es extremadamente delgado, es muy rápido a la hora de capturar sus presas.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/69.gif"
  },  {
    "id": 70,
    "name": "Weepinbell",
    "types": ["grass","poison"],
    "description": "Las hojas que tiene actúan como cuchillas en combate. Otra de sus armas es el corrosivo fluido que expulsa.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/70.gif"
  },  {
    "id": 71,
    "name": "Victreebel",
    "types": ["grass","poison"],
    "description": "Dicen que vive en grandes colonias en el interior de las junglas, aunque nadie ha podido verificarlo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/71.gif"
  },  {
    "id": 72,
    "name": "Tentacool",
    "types": ["water","poison"],
    "description": "Su cuerpo se compone casi en exclusiva de agua. Lanza extraños rayos con sus ojos cristalinos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/72.gif"
  },  {
    "id": 73,
    "name": "Tentacruel",
    "types": ["water","poison"],
    "description": "Cuando caza, extiende los cortos tentáculos que tiene para atrapar e inmovilizar a su presa.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/73.gif"
  },  {
    "id": 74,
    "name": "Geodude",
    "types": ["rock","ground"],
    "description": "Aparecen en llanos y montañas. Como parecen rocas, la gente se tropieza con ellos o los pisa.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/74.gif"
  },  {
    "id": 75,
    "name": "Graveler",
    "types": ["rock","ground"],
    "description": "De naturaleza descuidada y libre, no le importa dañarse cuando baja rodando montañas.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/75.gif"
  },  {
    "id": 76,
    "name": "Golem",
    "types": ["rock","ground"],
    "description": "Se lanza montaña abajo y deja un surco desde la cima hasta el pie. Es mejor mantenerse alejado.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/76.gif"
  },  {
    "id": 77,
    "name": "Ponyta",
    "types": ["fire"],
    "description": "Cuando nace, apenas puede tenerse en pie. Pero va fortaleciendo las patas en cuanto empieza a galopar.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/77.gif"
  },  {
    "id": 78,
    "name": "Rapidash",
    "types": ["fire"],
    "description": "Galopa a casi 240 km por hora. Su crin ardiente parece una flecha cuando corre.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/78.gif"
  },  {
    "id": 79,
    "name": "Slowpoke",
    "types": ["water","psychic"],
    "description": "Descansa ocioso junto al agua. Si algo muerde su cola, no lo notará en todo el día.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/79.gif"
  },  {
    "id": 80,
    "name": "Slowbro",
    "types": ["water","psychic"],
    "description": "Tiene una cola tan apetecible, que el Shellder que va enganchado a ella no se soltará por nada del mundo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/80.gif"
  },  {
    "id": 81,
    "name": "Magnemite",
    "types": ["electric","steel"],
    "description": "Las unidades a los lados de su cuerpo generan energía antigravitatoria para mantenerlo en el aire.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/81.gif"
  },  {
    "id": 82,
    "name": "Magneton",
    "types": ["electric","steel"],
    "description": "Lo constituye un grupo de Magnemite. Descarga potentes ondas magnéticas de alto voltaje.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/82.gif"
  },  {
    "id": 83,
    "name": "Farfetchd",
    "types": ["normal","flying"],
    "description": "El puerro que lleva es su mejor arma. Suele usarlo como espada para cortar cosas.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/83.gif"
  },  {
    "id": 84,
    "name": "Doduo",
    "types": ["normal","flying"],
    "description": "Este Pokémon de dos cabezas es el resultado de una mutación. Cuando corre, puede alcanzar casi 100 km por hora.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/84.gif"
  },  {
    "id": 85,
    "name": "Dodrio",
    "types": ["normal","flying"],
    "description": "Más vale no perder de vista ninguna de las tres cabezas. De lo contrario, el número de picotazos será enorme.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/85.gif"
  },  {
    "id": 86,
    "name": "Seel",
    "types": ["water"],
    "description": "Este Pokémon vive en icebergs. Nada en el mar y usa el cuerno de su cabeza para romper el hielo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/86.gif"
  },  {
    "id": 87,
    "name": "Dewgong",
    "types": ["water","ice"],
    "description": "Está recubierto de un luminoso pelaje blanco. Este Pokémon aumenta su actividad cuando bajan las temperaturas.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/87.gif"
  },  {
    "id": 88,
    "name": "Grimer",
    "types": ["poison"],
    "description": "Nace de lodo alterado al filtrarse en el agua los rayos X reflejados por la Luna. Se alimenta de sustancias desagradables.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/88.gif"
  },  {
    "id": 89,
    "name": "Muk",
    "types": ["poison"],
    "description": "Les encanta reunirse en zonas apestosas donde se acumula el lodo, haciendo su olor más insoportable.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/89.gif"
  },  {
    "id": 90,
    "name": "Shellder",
    "types": ["water"],
    "description": "La concha lo protege de cualquier tipo de ataque. Solo es vulnerable cuando se abre.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/90.gif"
  },  {
    "id": 91,
    "name": "Cloyster",
    "types": ["water","ice"],
    "description": "A los Cloyster que viven en las fuertes corrientes marinas les crecen largas y afiladas púas en la concha.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/91.gif"
  },  {
    "id": 92,
    "name": "Gastly",
    "types": ["ghost","poison"],
    "description": "Su etéreo cuerpo está hecho de gas. Puede envolver a un oponente de cualquier tamaño hasta ahogarlo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/92.gif"
  },  {
    "id": 93,
    "name": "Haunter",
    "types": ["ghost","poison"],
    "description": "Cuando tienes la sensación de que te están observando, seguro que es porque Haunter está cerca.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/93.gif"
  },  {
    "id": 94,
    "name": "Gengar",
    "types": ["ghost","poison"],
    "description": "Se esconde entre las sombras. Se dice que donde Gengar acecha, la temperatura baja 5 °C.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/94.gif"
  },  {
    "id": 95,
    "name": "Onix",
    "types": ["rock","ground"],
    "description": "Cava a gran velocidad en busca de comida. Los túneles que deja son usados por los Diglett.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/95.gif"
  },  {
    "id": 96,
    "name": "Drowzee",
    "types": ["psychic"],
    "description": "Adormece a sus enemigos y se come sus sueños. A veces se pone enfermo si come pesadillas.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/96.gif"
  },  {
    "id": 97,
    "name": "Hypno",
    "types": ["psychic"],
    "description": "Lleva un péndulo en la mano. Una vez, hizo desaparecer a un niño al que había hipnotizado.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/97.gif"
  },  {
    "id": 98,
    "name": "Krabby",
    "types": ["water"],
    "description": "Ante el peligro, se camufla con las burbujas que desprende su boca, para parecer más grande.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/98.gif"
  },  {
    "id": 99,
    "name": "Kingler",
    "types": ["water"],
    "description": "La pinza tan grande que tiene posee una fuerza de 10 000 caballos de potencia. Pero, por su gran tamaño, cuesta moverla.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/99.gif"
  },  {
    "id": 100,
    "name": "Voltorb",
    "types": ["electric"],
    "description": "Fue descubierto cuando se crearon las Poké Balls. Se dice que tiene algo que ver con ellas.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/100.gif"
  },  {
    "id": 101,
    "name": "Electrode",
    "types": ["electric"],
    "description": "Explotan a la mínima. Por eso se les tiene mucho miedo. Estos Pokémon reciben el mote de Bomba Ball.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/101.gif"
  },  {
    "id": 102,
    "name": "Exeggcute",
    "types": ["grass","psychic"],
    "description": "Estos seis huevos se comunican por telepatía. Si se separan, se pueden reunir rápidamente.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/102.gif"
  },  {
    "id": 103,
    "name": "Exeggutor",
    "types": ["grass","psychic"],
    "description": "Sus tres cabezas piensan de forma independiente. Sin embargo, son amigas y no suelen discutir nunca.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/103.gif"
  },  {
    "id": 104,
    "name": "Cubone",
    "types": ["ground"],
    "description": "Lleva puesto el cráneo de su madre. Cuando se siente solo se pone a gritar muy fuerte.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/104.gif"
  },  {
    "id": 105,
    "name": "Marowak",
    "types": ["ground"],
    "description": "Es pequeño y siempre ha sido muy débil. Cuando empezó a usar huesos, se volvió más violento.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/105.gif"
  },  {
    "id": 106,
    "name": "Hitmonlee",
    "types": ["fighting"],
    "description": "Encoge y estira las patas a su antojo. Cuando las estira, es capaz de propinar una buena patada al enemigo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/106.gif"
  },  {
    "id": 107,
    "name": "Hitmonchan",
    "types": ["fighting"],
    "description": "Los potentes golpes de sus brazos pueden pulverizar el hormigón. Descansa tras luchar tres minutos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/107.gif"
  },  {
    "id": 108,
    "name": "Lickitung",
    "types": ["normal"],
    "description": "Su larga lengua, recubierta de saliva pegajosa, se pega a todo, por lo que es muy útil.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/108.gif"
  },  {
    "id": 109,
    "name": "Koffing",
    "types": ["poison"],
    "description": "Tiene forma de globo y es muy ligero. Está compuesto por gases tóxicos y apesta.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/109.gif"
  },  {
    "id": 110,
    "name": "Weezing",
    "types": ["poison"],
    "description": "Si uno de los gemelos Koffing se infla, el otro se desinfla. Mezclan constantemente sus venenosos gases.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/110.gif"
  },  {
    "id": 111,
    "name": "Rhyhorn",
    "types": ["ground","rock"],
    "description": "Es muy fuerte, pero no especialmente listo. Es capaz de derribar rascacielos usando Placaje varias veces.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/111.gif"
  },  {
    "id": 112,
    "name": "Rhydon",
    "types": ["ground","rock"],
    "description": "La piel le sirve de escudo protector. Puede vivir en lava líquida a 2000 °C de temperatura.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/112.gif"
  },  {
    "id": 113,
    "name": "Chansey",
    "types": ["normal"],
    "description": "Se dice que reparte felicidad. Se caracteriza por su compasión y reparte sus huevos entre la gente herida.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/113.gif"
  },  {
    "id": 114,
    "name": "Tangela",
    "types": ["grass"],
    "description": "Se camufla con la multitud de lianas que envuelven su cuerpo y que no dejan de crecer a lo largo de toda su vida.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/114.gif"
  },  {
    "id": 115,
    "name": "Kangaskhan",
    "types": ["normal"],
    "description": "Lleva a su cría en la bolsa de su panza. Solo deja que su cría salga a jugar cuando no siente peligro.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/115.gif"
  },  {
    "id": 116,
    "name": "Horsea",
    "types": ["water"],
    "description": "Es famoso por derribar a bichos voladores lanzando tinta desde la superficie del agua.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/116.gif"
  },  {
    "id": 117,
    "name": "Seadra",
    "types": ["water"],
    "description": "Las afiladas púas que le recubren el cuerpo se le erizan y pueden causar el debilitamiento con solo tocarlo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/117.gif"
  },  {
    "id": 118,
    "name": "Goldeen",
    "types": ["water"],
    "description": "Nada a una velocidad de cinco nudos. Si siente peligro, golpea con su afilado cuerno.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/118.gif"
  },  {
    "id": 119,
    "name": "Seaking",
    "types": ["water"],
    "description": "En otoño, cuando se reproducen, se les puede ver nadando con energía por ríos y arroyos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/119.gif"
  },  {
    "id": 120,
    "name": "Staryu",
    "types": ["water"],
    "description": "Aunque sus brazos se rompan podrán regenerarse, siempre y cuando su núcleo siga intacto.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/120.gif"
  },  {
    "id": 121,
    "name": "Starmie",
    "types": ["water","psychic"],
    "description": "Su núcleo central brilla con los colores del arcoíris. Para algunos tiene el valor de una gema.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/121.gif"
  },  {
    "id": 122,
    "name": "Mr-mime",
    "types": ["psychic","fairy"],
    "description": "Para repeler ataques, solidifica el aire y crea muros invisibles con emanaciones de sus dedos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/122.gif"
  },  {
    "id": 123,
    "name": "Scyther",
    "types": ["bug","flying"],
    "description": "Destroza a su presa con las guadañas que tiene. No es común que use las alas para volar.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/123.gif"
  },  {
    "id": 124,
    "name": "Jynx",
    "types": ["ice","psychic"],
    "description": "Camina moviendo las caderas de forma llamativa. Puede hacer que la gente baile a su ritmo.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/124.gif"
  },  {
    "id": 125,
    "name": "Electabuzz",
    "types": ["electric"],
    "description": "Por la superficie de su piel corre la electricidad. En la oscuridad, su cuerpo se torna blanquecino.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/125.gif"
  },  {
    "id": 126,
    "name": "Magmar",
    "types": ["fire"],
    "description": "A este Pokémon se lo encontraron cerca de un volcán. Esta criatura ígnea tiene una temperatura corporal de unos 1200 °C.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/126.gif"
  },  {
    "id": 127,
    "name": "Pinsir",
    "types": ["bug"],
    "description": "Atrapa presas con sus pinzas hasta que las parte en dos. Lanza lejos lo que no puede quebrar.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/127.gif"
  },  {
    "id": 128,
    "name": "Tauros",
    "types": ["normal"],
    "description": "Después de animarse a luchar fustigándose con sus tres colas, carga a toda velocidad.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/128.gif"
  },  {
    "id": 129,
    "name": "Magikarp",
    "types": ["water"],
    "description": "No es precisamente rápido ni fuerte. Es el Pokémon más debilucho y simplón de todos los que hay.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/129.gif"
  },  {
    "id": 130,
    "name": "Gyarados",
    "types": ["water","flying"],
    "description": "En la literatura antigua se dice que un Gyarados rebosante de violencia arrasó un poblado.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/130.gif"
  },  {
    "id": 131,
    "name": "Lapras",
    "types": ["water","ice"],
    "description": "Son buenos de corazón. Muchos fueron capturados por ser tan pacíficos. Ahora hay muchos menos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/131.gif"
  },  {
    "id": 132,
    "name": "Ditto",
    "types": ["normal"],
    "description": "Puede alterar por completo su estructura celular para emular cualquier objeto que vea.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/132.gif"
  },  {
    "id": 133,
    "name": "Eevee",
    "types": ["normal"],
    "description": "Un extraño Pokémon que se adapta a los entornos más hostiles gracias a sus diferentes evoluciones.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/133.gif"
  },  {
    "id": 134,
    "name": "Vaporeon",
    "types": ["water"],
    "description": "Prefiere las bellas costas. Con células parecidas al agua, podría fundirse en la misma.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/134.gif"
  },  {
    "id": 135,
    "name": "Jolteon",
    "types": ["electric"],
    "description": "Todos los pelos de su cuerpo se ponen de punta si empieza a cargarse de electricidad.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/135.gif"
  },  {
    "id": 136,
    "name": "Flareon",
    "types": ["fire"],
    "description": "Almacena llamas en su cuerpo, que alcanza una temperatura de 900 °C antes de un combate.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/136.gif"
  },  {
    "id": 137,
    "name": "Porygon",
    "types": ["normal"],
    "description": "Pokémon creado por el hombre tras muchas investigaciones. Sus habilidades son básicas.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/137.gif"
  },  {
    "id": 138,
    "name": "Omanyte",
    "types": ["rock","water"],
    "description": "Pokémon prehistórico que vivió en el océano primordial. Para nadar se valía de sus 10 tentáculos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/138.gif"
  },  {
    "id": 139,
    "name": "Omastar",
    "types": ["rock","water"],
    "description": "Tiene los tentáculos tan desarrollados que le sirven de manos y pies. Con ellos atrapa a su presa y le da un bocado.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/139.gif"
  },  {
    "id": 140,
    "name": "Kabuto",
    "types": ["rock","water"],
    "description": "Se cree que habitó las playas hace 300 millones de años. Se protege con una dura concha.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/140.gif"
  },  {
    "id": 141,
    "name": "Kabutops",
    "types": ["rock","water"],
    "description": "Repliega sus extremidades en el agua para hacerse más compacto, y mueve su concha para nadar rápido.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/141.gif"
  },  {
    "id": 142,
    "name": "Aerodactyl",
    "types": ["rock","flying"],
    "description": "Se regeneró a partir de material genético de un dinosaurio encontrado en ámbar. Cuando vuela emite escandalosos alaridos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/142.gif"
  },  {
    "id": 143,
    "name": "Snorlax",
    "types": ["normal"],
    "description": "No se encuentra satisfecho hasta que no se come 400 kg de comida cada día. Cuando acaba de comer, se queda dormido.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/143.gif"
  },  {
    "id": 144,
    "name": "Articuno",
    "types": ["ice","flying"],
    "description": "Legendario Pokémon pájaro capaz de generar ventiscas congelando la humedad del aire.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/144.gif"
  },  {
    "id": 145,
    "name": "Zapdos",
    "types": ["electric","flying"],
    "description": "Es un legendario pájaro Pokémon. Dicen que aparece entre las nubes lanzando enormes rayos brillantes.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/145.gif"
  },  {
    "id": 146,
    "name": "Moltres",
    "types": ["fire","flying"],
    "description": "Es más conocido como el legendario pájaro de fuego. Con cada aleteo crea brillantes llamas.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/146.gif"
  },  {
    "id": 147,
    "name": "Dratini",
    "types": ["dragon"],
    "description": "Se le llama el Pokémon Espejismo porque son muy pocos los que lo han visto. Se encontró su muda.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/147.gif"
  },  {
    "id": 148,
    "name": "Dragonair",
    "types": ["dragon"],
    "description": "Sus cristalinos orbes parecen darle al Pokémon el poder de controlar el clima libremente.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/148.gif"
  },  {
    "id": 149,
    "name": "Dragonite",
    "types": ["dragon","flying"],
    "description": "A pesar del tamaño que tiene y de lo pesado que es, puede volar. Es capaz de dar la vuelta al mundo en solo 16 horas.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/149.gif"
  },  {
    "id": 150,
    "name": "Mewtwo",
    "types": ["psychic"],
    "description": "Fue creado por un científico tras años de horribles experimentos de ingeniería genética.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/150.gif"
  },  {
    "id": 151,
    "name": "Mew",
    "types": ["psychic"],
    "description": "Varios científicos lo consideran el antecesor de los Pokémon porque usa todo tipo de movimientos.",
    "gif": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/151.gif"
  }];
