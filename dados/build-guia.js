/* Guia da build "SSF Fire Spin2Win Smith of Kitava", de BlazeworksTV (versão de 23/12/2026), resumido em português.
   Fonte: https://mobalytics.gg/poe-2/builds/blazeworks-tv-fire-cyclone-smith-of-kitava (uso pessoal, não publicar).
   {Nome em inglês} vira o nome em português do jogo (ferramentas/gerar-build.py confere todos).
   passos: "nivel" = a partir de que nível aparece; "area" = só depois de visitar essa área. */
window.BUILD_GUIA = {
  macas: {
    curto: 'Maças', nome: 'Maças · nível 1 a 22', de: 1, prox: 'ciclone',
    resumo: 'Prepare o atordoamento com {Rolling Slam} e estoure com {Boneshatter}.',
    passos: [
      { id: 'planner', nivel: 1, t: 'No jogo, abra a árvore (**P**), clique no ícone do **Build Planner** (alto, à esquerda) e escolha **Level 1 - 22 (Maces)**.', d: 'As passivas da build ficam destacadas na árvore.' },
      { id: 'clava', nivel: 1, area: 'G1_4', t: 'Volte à cidade e compre uma **{Felled Greatclub}** ou dois **{Smithing Hammer}**.', d: 'Fica bem mais fácil deixar o inimigo pronto pra atordoar.' },
      { id: 'suportes', nivel: 1, area: 'G1_5', t: 'No Vale Vermelho, clique em **todos os suportes de armas**.', d: 'Podem dar {Smithing Hammer} e {Oak Greathammer}.' },
      { id: 'marreta', nivel: 11, t: 'Consiga uma **{Forge Maul}** mágica e gaste moeda nela.', d: 'Upgrade obrigatório: com bons atributos, leva você até o 22.' },
      { id: 'espada', nivel: 19, t: 'Comece a guardar uma **espada de duas mãos** com dano físico alto.', d: 'Ela entra no lugar da maça quando você pegar o {Cyclone}.' },
      { id: 'ascender', nivel: 22, t: 'Faça a **Provação das Sekhemas** e escolha **Ferreiro de Kitava**.', d: 'Os 2 primeiros pontos vão em {Coal Stoker}: resolve boa parte das resistências.' },
    ],
    jogar: {
      Grupos: ['{Rolling Slam}', 'Logo após o 1º golpe, segure {Boneshatter}: ele cancela o 2º', 'Sobrou alguém? {Mace Strike}'],
      Raros: ['{Rolling Slam}', '{Infernal Cry} logo após o 1º golpe', '{Boneshatter}'],
      Chefes: ['{Frost Bomb}', '{Mace Strike} até ele ficar pronto pra atordoar', '{Infernal Cry}', '{Boneshatter}', '{Perfect Strike}'],
    },
    dicas: ['Suba o nível de **{Boneshatter}** e depois **{Perfect Strike}**.', '**Não** suba {Rolling Slam}, {Pounce}, {Frost Bomb} nem {Infernal Cry}.', '{Pounce} usa o talismã no **conjunto de armas 2**.'],
  },
  ciclone: {
    curto: 'Ciclone', nome: 'Ciclone · nível 23 até os mapas', de: 23, prox: 'mapas',
    resumo: 'Entre na postura de areia com {Sand Scour} e só então use {Cyclone}.',
    // gemas que só existem depois de uma área (ascensão do Ato 3 e o companheiro)
    gemaArea: { 'Fire Spell on Hit': 'G3_5', Companion: 'G3_7' },
    passos: [
      { id: 'planner', nivel: 23, t: 'No **Build Planner** do jogo, troque pra **Level 23 - Maps (Swords)**.' },
      { id: 'troca', nivel: 23, t: 'Equipe a espada de duas mãos e corte **{Cyclone}** e **{Sand Scour}** com gemas nível 7.', d: 'Dano baixo? Quase sempre é arma fraca ou {Cyclone} fora da postura de areia.' },
      { id: 'guardar', nivel: 23, t: '**Guarde uma gema bruta nível 7 ou 8** pra {Living Bomb}.', d: 'As de nível 9 e 10 pedem bem mais Inteligência. Você usa no Ato 3.' },
      { id: 'caos', nivel: 23, area: 'G3_5', t: 'Faça a **Provação do Caos** e ponha 2 pontos em **{Heat of the Forge}**.', d: 'Libera {Fire Spell on Hit}: encaixe {Living Bomb} nela.' },
      { id: 'companheiro', nivel: 23, area: 'G3_7', t: 'Depois da Ignagduk (+30 de Espírito), pegue um **companheiro** nas **Terras Infestadas**.', d: 'Procure rastro de **fogo**, **gelo** ou **raio**. Morreu ou não veio? O ponto de controle deixa tentar de novo.' },
      { id: 'eviscerar', nivel: 41, t: 'Já dá pra trocar pra **{Eviscerate}**, se o {Cyclone} estiver fraco.', d: 'O autor fez essa troca. Precisa de duas **{Greentusk}** no conjunto 2; a árvore pode ficar como está.' },
    ],
    jogar: {
      Grupos: ['{Sand Scour} (postura de areia)', '{Whispers of the Damned} segurando {Sand Scour}', '{Cyclone}'],
      Raros: ['{Sand Scour}', 'Opcional: {Rending Dash} em quem tem a esfera azul na cabeça', '{Whispers of the Damned}', '{Cyclone}'],
      Chefes: ['{Ferocious Roar} (quebra a armadura)', '{Cyclone} até quase atordoar', '{Blade Conduit}', '{Sand Scour}: atordoa e entra na postura', '{Whispers of the Damned}', '{Cyclone}'],
    },
    dicas: ['Suba primeiro **{Cyclone}**, depois {Sand Scour} e {Whispers of the Damned}.', 'Espírito: {War Banner}, depois o companheiro, depois {Overwhelming Presence}.', 'Ascensão depois: {Forged in Flame} e {Smith\'s Masterwork} (essa pede **peitoral branco**).', 'Cinto **{Molten Tenet}** e botas **{Birth of Fury}** ajudam muito, mas não são obrigatórios.'],
  },
  mapas: {
    curto: 'Mapas', nome: 'Ciclone nos mapas · nível 65 a 85', de: 65,
    resumo: 'O mesmo {Cyclone}, agora com {Constricting Command} e chão eletrizado.',
    passos: [
      { id: 'planner', nivel: 65, t: 'No **Build Planner**, troque pra **Cyclone Early Endgame**.' },
      { id: 'comando', nivel: 65, t: 'Procure o elmo **{Constricting Command}**.', d: 'Com ele, 1 inimigo perto já conta como "cercado", e a árvore dá muito dano por isso.' },
      { id: 'infernal', nivel: 85, t: 'Com as **quatro ascensões**, dá pra ir pro **{Infernal Step}**.', d: 'Precisa da espada {Oro\'s Sacrifice}. A árvore muda bastante.' },
    ],
    jogar: {
      Grupos: ['{Sand Scour}', '{Blade Conduit} segurando {Sand Scour}', '{Cyclone}'],
      Raros: ['{Sand Scour}', '{Blade Conduit}', '{Cyclone}'],
      Chefes: ['{Ferocious Roar}', '{War Banner}', '{Blade Conduit}', '{Cyclone} até quase atordoar', '{Sand Scour}', '{Whispers of the Damned}', '{Cyclone}'],
    },
    dicas: ['A arma é o upgrade mais importante.', '1ª {Perfect Jeweller\'s Orb}: {Cyclone}.'],
  },
  eviscerar: {
    curto: 'Eviscerar', nome: 'Eviscerar · nível 41 em diante', de: 41, manual: true, arvore: 'mapas',
    resumo: '{Engage} junta cargas, {Eviscerate} limpa a tela.',
    passos: [
      { id: 'planner', nivel: 41, t: 'No **Build Planner**, troque pra **Eviscerate Swap**.', d: 'A árvore do {Cyclone} serve; mude com calma.' },
      { id: 'presas', nivel: 41, t: 'Ponha duas **{Greentusk}** no **conjunto 2** e deixe só {Engage} nele.', d: 'As duas espadas são obrigatórias pra esta versão.' },
      { id: 'gigante', nivel: 41, t: 'Pegue **{Giant\'s Blood}** pra usar espada de duas mãos com escudo.', d: 'Faltou atributo? Equipamento, pontos da árvore ou runas resolvem.' },
    ],
    jogar: {
      Grupos: ['{Engage} até encher as cargas', '{Eviscerate}'],
      Raros: ['{Blade Conduit}', '{Engage}', '{Eviscerate}'],
      Chefes: ['{War Banner}', '{Blade Conduit}', '{Engage}', '{Whispers of the Damned} (opcional)', '{Eviscerate}'],
    },
    dicas: ['{Smith\'s Masterwork} pede **peitoral branco**.', 'Suba {Eviscerate}, depois {Engage}.', 'O autor prometeu um guia só desta versão.'],
  },
  infernal: {
    curto: 'Infernal', nome: 'Passo Infernal · nível 85+', de: 85, manual: true,
    resumo: 'Só com as quatro ascensões e nível 85 ou mais.',
    passos: [
      { id: 'planner', nivel: 85, t: 'No **Build Planner**, troque pra **Infernal Step Endgame**.' },
      { id: 'oro', nivel: 85, t: 'Consiga **{Oro\'s Sacrifice}** e **{Chernobog\'s Pillar}**.' },
      { id: 'regen', nivel: 85, t: 'Junte **regeneração de vida** e resistência máxima a fogo.', d: '{Infernal Step} causa dano de fogo em você mesmo.' },
    ],
    jogar: {
      Grupos: ['{Infernal Step}', '{Ancestral Cry} com Glória', '{Echoing Strikes} com 3 cargas', '{Infernal Step}'],
      Chefes: ['{War Banner}', '{Infernal Step} até 3 cargas', '{Ancestral Cry}', '{Ferocious Roar}', '{Echoing Strikes}', '{Infernal Step}'],
    },
    dicas: ['Mire 80% ou mais de resistência a fogo e todas as outras no máximo.', 'Chance de bloqueio alta é a principal defesa.'],
  },
};

/* Dicas das outras builds, por etapa (as chaves são as de dados/builds.js). Só entra o que o autor disse.
   Behemoth, de Carnarius: vídeo de antes do lançamento (youtube.com/watch?v=tKk8P2W2gsI) + página do guia de 26/12/2026.
   Onde os dois discordam vale a página, que é mais nova. */
const BEHEMOTH_JOGAR = {
  Grupos: ['{Sunder}'],
  Raros: ['{Sunder}', 'Muito resistente? {Earthshatter}'],
  Chefes: ['{Armour Breaker}', '{Sunder} (aplica o efeito)', '{Infernal Cry}', '{Earthshatter}', 'Com pressa: só {Armour Breaker} e {Earthshatter}'],
};
const BEHEMOTH_FINAL = [
  'Use {Leap Slam} pra juntar cargas de tolerância: elas fazem o **{Ancestral Cry}** durar muito mais. Tente deixar ele sempre ativo.',
  'Vida não volta? Ponha **{Soul Core of Jiquani}** numa das armas, ou consiga vida por inimigo morto em anel, joia ou arma.',
  'Joias perdidas no tempo: ponha duas com o alcance **sobreposto**. {Hulking Form} aumenta o bônus que elas dão às passivas pequenas.',
];
window.BUILD_DICAS = {
  'tita-behemoth-aftershock-1': {
    resumo: 'Prepare com {Rolling Slam} e estoure com {Boneshatter}.',
    passos: [
      { id: 'armas', nivel: 1, t: 'Procure **o maior dano possível nas armas**.', d: 'Físico é melhor, elemental também serve. Um pouco de dano de raio ajuda em chefes.' },
      { id: 'talisma', nivel: 6, t: 'Ponha qualquer **talismã** no **conjunto de armas 2**.', d: 'É ele que libera o {Pounce}, pra andar mais rápido.' },
      { id: 'escudo', nivel: 18, t: 'Comece a guardar um **escudo com muita armadura**.', d: 'No 22 entra {Shield Wall}, e o dano dela vem da armadura do escudo.' },
    ],
    jogar: {
      Grupos: ['{Rolling Slam}', 'Logo após o 1º golpe, {Boneshatter}: cancela a animação e explode o grupo'],
      Chefes: ['{Frost Bomb}', '{Mace Strike} pra ganhar Fúria', 'Atordoe primeiro', '{Perfect Strike}: solte na hora certa, senão quase não dá dano'],
    },
    dicas: ['Nas outras peças: armadura com **vida e resistências**. Velocidade nas **botas** o quanto antes.', 'Dano adicionado nos **anéis** ajuda bastante.', 'Duas maças de uma mão ou uma de duas mãos: aqui o dano é parecido, mas com duas o ritmo é melhor.'],
  },
  'tita-behemoth-aftershock-2': {
    resumo: 'O dano agora vem da armadura do escudo, com {Shield Wall}.',
    passos: [{ id: 'escudo', nivel: 22, t: 'Equipe o **escudo com mais armadura** que tiver e corte **{Shield Wall}**.', d: 'Pra essa habilidade, armadura no escudo vale mais que dano na arma.' }],
    dicas: ['No resto do equipamento: **armadura, vida e resistências**.', 'O autor considera {Shield Wall} a melhor opção de Guerreiro pra campanha.'],
  },
  'tita-behemoth-aftershock-3': {
    resumo: '{Sunder} pra limpar, {Earthshatter} pra chefe.',
    passos: [{ id: 'cadeado', nivel: 40, t: 'No inventário, clique com o **botão direito no cadeado** acima das armas.', d: 'As mesmas armas passam a valer nos dois conjuntos.' }],
    jogar: BEHEMOTH_JOGAR,
    dicas: ['**Tremor secundário** repete o golpe com o mesmo dano. A chance pode passar de 100%: é o atributo principal da build.', 'Duas boas maças de uma mão ganham de uma de duas mãos.'],
  },
  'tita-behemoth-aftershock-4': {
    resumo: 'Junte armadura e chance de tremor secundário.',
    jogar: BEHEMOTH_JOGAR,
    dicas: ['Nas maças, procure **chance de tremor secundário** e **+nível de habilidades corpo a corpo**.', 'Opcional: o elmo **{Blood Price}** dá dano físico conforme o custo de vida das habilidades.', 'Vá guardando pro **{Xoph\'s Blood}**: é a próxima virada da build.', ...BEHEMOTH_FINAL],
  },
  'tita-behemoth-aftershock-5': {
    resumo: 'Troca pra fogo: só quando tiver o {Xoph\'s Blood}.',
    jogar: BEHEMOTH_JOGAR,
    dicas: ['**{Xoph\'s Blood}** faz parte de todo dano recebido virar fogo, e a armadura segura melhor golpes divididos.', 'Suba a **resistência máxima a fogo**: 82% já basta, 85% é ótimo.', 'O cinto **{Molten Tenet}** devolve em vida parte do dano de fogo evitado: bom até o {Mageblood}.', ...BEHEMOTH_FINAL],
  },
  'tita-behemoth-aftershock-6': { resumo: 'Troca do cinto: só quando tiver o {Mageblood}.', jogar: BEHEMOTH_JOGAR, dicas: BEHEMOTH_FINAL },
  'tita-behemoth-aftershock-7': {
    resumo: 'Versão final, com equipamento caro.',
    jogar: BEHEMOTH_JOGAR,
    dicas: ['O peitoral **{Loreweave}** pode dar dano físico conforme a sua vida máxima: procure essa versão.', ...BEHEMOTH_FINAL],
  },
};

/* Dicas tiradas dos vídeos + páginas dos guias (fontes em builds/<pasta>/). Vídeo de antes do lançamento cede pra página. */
const SOMBRA_BASE = ['**Velocidade nas botas** é obrigatória: olhe o vendedor a cada 1 ou 2 níveis.', 'Luvas e anéis: **dano adicionado aos ataques**. Resto: vida e resistências.', 'Troque os frascos nos níveis 10, 16, 23, 30, 40, 50 e 60; no de vida, prefira **recuperação instantânea**.'];
const SOMBRA_ARMADILHA = 'Na armadilha (arma): **% de dano físico** primeiro, depois físico adicionado e nível de habilidades de armadilha.';
const URSO_CHEFE = ['{Walking Calamity}', '{Maul} pra ficar de pé', '{Furious Slam}'];
const DUELO_CICLONE = { Grupos: ['{Cyclone} na postura de sangue'], Chefes: ['{Engage}', '{Gladiator\'s Prowess} (entra nas duas posturas)', '{Cyclone}', 'Repita a cada 6 a 8 segundos'] };
const DUELO_DICAS = ['{Engage} e {Gladiator\'s Prowess} só no **conjunto 3**, com {Greentusk}; {Cyclone} só no **conjunto 1**. No console o conjunto 3 tem defeito: use o 2.', 'Botas com **{Bat Idol}** deixam o {Cyclone} em um botão só. Sem ele, use {Sevira\'s Devotion} no {Herald of Blood}.', 'Não recupera vida? Precisa de **10% ou mais de roubo de vida** em arma, anel ou luvas.'];
const PERMAFROST = { Grupos: ['{Permafrost Bolts} de perto, até estilhaçar'], Raros: ['{Permafrost Bolts} até congelar', '{Fragmentation Rounds}'] };
const PERMAFROST_CHEFE = { ...PERMAFROST, Chefes: ['{Freezing Mark}', '{Permafrost Bolts} até congelar', '{Fragmentation Rounds}', 'Com {Shard Scavenger} ativo, segure {Permafrost Bolts}: não recarrega'] };
const PERMAFROST_DICAS = ['**Velocidade de projétil** é o que mais melhora {Permafrost Bolts}.', 'Trave a mesma besta nos dois conjuntos (cadeado no inventário): {Permafrost Bolts} no **1**, {Fragmentation Rounds} no **2**.', 'Morreu ou trocou de arma? Carregue os virotes de novo.'];
const ORBES = { Grupos: ['{Orb of Storms}', 'Segure {Ember Fusillade} dentro dela: cada projétil dispara raios', 'Pegue as infusões e solte'], Chefes: ['{Frost Bomb} embaixo do chefe', '{Orb of Storms}', '{Ember Fusillade}'] };
const ORBES_DICAS = ['Mantenha a **{Frost Bomb}** no máximo 1 ou 2 níveis atrás das outras: fraca demais, ela não funciona no chefe.', 'Habilidades de dano só no **conjunto 1**; {Frost Bomb} e maldição só no **conjunto 2**.', 'Cajado mágico no chão? Pegue e melhore: é de onde vem quase todo o dano.'];
const MONGE_SINO = ['3 sinos com {Killing Palm}: 3 cargas de poder', '{Charged Staff}', '{Tempest Bell}', '{Whirling Assault}'];
Object.assign(window.BUILD_DICAS, {
  // Monge, de Ronarray: vídeo youtu.be/3EF6S_7RzdE (antes do lançamento) + página
  'artista-marcial-whirling-trinity-1': {
    resumo: '{Glacial Cascade} de longe: o fim da onda é que dá dano.',
    jogar: { Grupos: ['{Frozen Locus}'], Chefes: ['{Frost Bomb}', '{Glacial Cascade}, acertando com a ponta da onda'] },
    dicas: ['Fique **a certa distância**: acertar com o fim da onda aumenta muito o dano.', 'Usando {Cold Attunement}, evite arma com dano de fogo ou raio.', 'Na árvore, o objetivo é chegar em **{Hollow Palm Technique}** até o 23.'],
  },
  'artista-marcial-whirling-trinity-2': {
    resumo: 'Troca pro combate sem arma, com {Storm Wave}.',
    passos: [{ id: 'troca', nivel: 23, t: 'Com uma gema bruta **nível 7**, corte **{Storm Wave}**.', d: 'Funciona como {Glacial Cascade}, mas com raio. Antes, tenha {Hollow Palm Technique}.' }],
    dicas: ['Primeira ascensão: **{Hollow Focus Technique}**. Bata nos sinos com {Killing Palm} pra ganhar cargas de poder.', 'Junte cargas **antes** de usar as habilidades que gastam carga.'],
  },
  'artista-marcial-whirling-trinity-5': { jogar: { Chefes: MONGE_SINO }, dicas: ['Luvas: **dano físico adicionado + dois elementos**. {Way of the Stonefist} transforma isso em dano extra.', 'Anéis: dano aos ataques, e **roubo de mana** em um deles.'] },
  'artista-marcial-whirling-trinity-6': { jogar: { Chefes: MONGE_SINO }, dicas: ['Com **{Chaos Inoculation}**, o frasco de mana **não pode** ter "mana recuperada removida da vida": mata na hora.', '{Shavronne\'s Satchel} só funciona direito com frasco de vida de **recuperação instantânea**.'] },
  'artista-marcial-whirling-trinity-7': { resumo: 'Área na tela toda: só quando o dano já sobrar.', jogar: { Chefes: MONGE_SINO }, dicas: ['Faltou dano? Tire **{Resolute Reach}** e ponha os pontos em dano.', 'Com **{Chaos Inoculation}**, o frasco de mana **não pode** ter "mana recuperada removida da vida": mata na hora.'] },
  // Druida, de Ronarray: vídeo youtu.be/DFf4ffwOILY (antes do lançamento) + página
  'xama-urso-1': {
    resumo: '{Maul} pra ficar de pé, {Furious Slam} pra bater.',
    passos: [
      { id: 'sup1', nivel: 1, t: 'Primeiros suportes: **{Rapid Attacks I}** em {Maul}, depois **{Fist of War I}** em {Furious Slam}.', d: 'Em seguida, {Rage I} em {Maul}.' },
      { id: 'totem', nivel: 6, t: 'Com uma gema bruta nível 3, corte **{Shockwave Totem}**.', d: 'É pra chefes. Primeiro suporte dele: {Overabundance I}.' },
      { id: 'asc', nivel: 22, t: 'Ascensão: **{Druidic Champion}** e depois **{Furious Wellspring}**.', d: 'Quer dano antes? Comece por {Turning of the Seasons}. {Reactive Growth} fica por último.' },
    ],
    jogar: { Grupos: ['{Maul} algumas vezes: ganha Fúria e fica de pé', '{Furious Slam}'], Chefes: ['{Shockwave Totem}', '{Maul}', '{Furious Slam}'] },
    dicas: ['Arma: **dano físico** primeiro, depois velocidade de ataque. Com {Cold Attunement}, sem fogo nem raio na arma.', '**Anel de Ferro** ajuda muito. Botas: velocidade. Resto: vida, resistências e armadura.', 'Travou num chefe? Melhore o equipamento e troque os frascos pelos do seu nível.'],
  },
  'xama-urso-2': { jogar: { Grupos: ['Segure {Rampage} passando perto dos inimigos', 'Acabou? {Maul} e {Furious Slam}'], Chefes: URSO_CHEFE }, dicas: ['{Rampage} parou? Você soltou o botão, bateu na parede ou entrou **dentro** do grupo: corra ao lado.', 'Com {Furious Wellspring} a Fúria se enche sozinha: use {Maul} só uma vez, pra ficar de pé.'] },
  'xama-urso-3': { jogar: { Grupos: ['{Walking Calamity}', 'Segure {Rampage}'], Chefes: URSO_CHEFE }, dicas: ['**Roubo de mana** no anel ou na arma é obrigatório, ou a mana acaba.', 'Talismã: dano físico alto, **dano extra como físico** e +nível de habilidades de ataque.'] },
  'xama-urso-4': { jogar: { Grupos: ['{Lunar Assault} num inimigo até congelar (dá o bônus)', '{Walking Calamity}', 'Segure {Rampage}'], Chefes: URSO_CHEFE }, dicas: ['{Walking Calamity} e {Lunar Assault} no **conjunto 2**; as outras ativas no **conjunto 1**. A arma principal vai travada nos dois.', '**Roubo de mana** no anel ou na arma é obrigatório.', 'Suba a resistência a **caos** e use frasco de vida com recuperação instantânea.'] },
  'xama-urso-5': { jogar: { Grupos: ['{Lunar Assault} num inimigo até congelar', '{Walking Calamity}', 'Segure {Rampage}'], Chefes: URSO_CHEFE }, dicas: ['As explosões de {Herald of Ice} pedem o anel **{Polcirkeln}** e bastante dano de gelo em anéis e luvas.', '{Walking Calamity} e {Lunar Assault} no **conjunto 2**; as outras ativas no **conjunto 1**.', 'Cetro com **140 ou mais de Espírito**.'] },
  // Duelista, de Ronarray: vídeo youtu.be/9xQGKWvzuWo (depois do lançamento, versão barata do final) + página
  'mestre-de-armas-ciclone-e-charged-slash-1': { resumo: '{Bloodied Blade} prepara, {Charged Slash} dá o dano.', jogar: { Todos: ['Segure {Bloodied Blade} até entrar na postura', '{Charged Slash} na hora', 'Repita'] }, dicas: ['Suba sempre {Charged Slash} **primeiro**.', 'Espada com dano físico e velocidade de ataque.'] },
  'mestre-de-armas-ciclone-e-charged-slash-2': { jogar: { Todos: ['Segure {Bloodied Blade} até entrar na postura', '{Charged Slash}'] }, dicas: ['{Cyclone} fraco? O autor recomenda ficar no **{Charged Slash}** até o fim da campanha.', 'Pra trocar com conforto: **{Wake of Destruction}** e **{Hiltless}**, depois {Greentusk}.'] },
  'mestre-de-armas-ciclone-e-charged-slash-3': { dicas: ['{Cyclone} fraco? Fique no **{Charged Slash}** até ter **{Wake of Destruction}**, **{Hiltless}** e {Greentusk}.', ...DUELO_DICAS.slice(0, 1)] },
  'mestre-de-armas-ciclone-e-charged-slash-4': { jogar: DUELO_CICLONE, dicas: DUELO_DICAS },
  'mestre-de-armas-ciclone-e-charged-slash-5': { jogar: DUELO_CICLONE, dicas: DUELO_DICAS },
  'mestre-de-armas-ciclone-e-charged-slash-6': { jogar: DUELO_CICLONE, dicas: DUELO_DICAS },
  'mestre-de-armas-ciclone-e-charged-slash-7': { resumo: 'Versão rápida e barata, sem joias caras.', jogar: DUELO_CICLONE, dicas: ['Ordem de compra: **botas** e {Bat Idol}, elmo **{Constricting Command}** (4 inimigos a menos), peitoral **{The Fallen Formation}**, depois a espada.', '{Enduring Legacy} no nível **18 ou mais**: os estandartes viram auras.', 'Espada: +nível corpo a corpo ou de ataque, e cerca de 630 de dano físico por segundo.', ...DUELO_DICAS] },
  'mestre-de-armas-ciclone-e-charged-slash-8': { jogar: DUELO_CICLONE, dicas: ['{Enduring Legacy} no nível **18 ou mais**: os estandartes viram auras.', ...DUELO_DICAS] },
  // Sombra, de Fubgun: vídeo youtube.com/watch?v=B0ZDPKvdfjo (antes do lançamento) + página
  'infiltrador-leveling-1': {
    resumo: 'Furtivo com {Shroud}, facas e armadilha de gelo.',
    passos: [
      { id: 'devorador', nivel: 1, t: 'Mate o **Devorador** antes do resto.', d: 'Dá uma gema de habilidade ({Freezing Trap}) e uma de suporte.' },
      { id: 'argila', nivel: 4, t: 'No Vale Vermelho, pegue uma **{Clay Trap}** e chegue ao **nível 5** antes do Rei da Ferrugem.', d: 'Use transmutação e ampliação nela.' },
    ],
    jogar: { Todos: ['{Shroud}', '{Ethereal Knives} (só furtivo)', '{Freezing Trap}', 'Sem armadilha? {Viper Strike}'] },
    dicas: ['Matar qualquer inimigo renova o {Shroud} e devolve uma carga das armadilhas.', 'Deixe uma **adaga** no outro conjunto: sem ela não dá pra usar {Shroud}.', ...SOMBRA_BASE],
  },
  'infiltrador-leveling-2': {
    resumo: 'Congele e exploda com {Concussive Trap}.',
    passos: [{ id: 'garra', nivel: 11, t: 'Pegue a **{Clamping Trap}** com mais dano que achar.', d: 'Não gaste moeda boa nela: guarde pra {Urn Trap} do nível 16.' }],
    jogar: { Grupos: ['{Shroud}', '{Freezing Trap}'], Chefes: ['{Shroud}', '{Freezing Trap} até congelar', '{Concussive Trap}'] },
    dicas: [SOMBRA_ARMADILHA, ...SOMBRA_BASE],
  },
  'infiltrador-leveling-3': {
    passos: [
      { id: 'urna', nivel: 16, t: 'Faça uma **{Urn Trap}** com 6 modificadores e 2 encaixes.', d: 'É aqui que vão as moedas guardadas: alquimia, exaltados e artífice.' },
      { id: 'asc', nivel: 22, t: 'Primeira ascensão: **{Expert Planning}**.', d: 'Mais uma carga e recarga menor em todas as armadilhas.' },
    ],
    jogar: { Chefes: ['{Frost Bomb}', '{Freezing Trap} até congelar', '{Concussive Trap}'] }, dicas: [SOMBRA_ARMADILHA, 'Mantenha a {Frost Bomb} no nível da área, senão ela não funciona.', ...SOMBRA_BASE],
  },
  'infiltrador-leveling-4': { jogar: { Chefes: ['{Frost Bomb}', '{Freezing Trap} até congelar', '{Concussive Trap}'] }, dicas: [SOMBRA_ARMADILHA, 'Entre 30 e 40, procure um peitoral com muito escudo de energia e evasão.', ...SOMBRA_BASE] },
  'infiltrador-leveling-5': { resumo: '{Null Trap} limpa os grupos, {Concussive Trap} mata chefe.', jogar: { Grupos: ['{Shroud}', '{Null Trap}'], Chefes: ['{Frost Bomb}', '{Freezing Trap} até congelar', '{Concussive Trap}'] }, dicas: [SOMBRA_ARMADILHA, 'Depois da campanha, o autor manda trocar pro guia de final de jogo dele.', ...SOMBRA_BASE] },
  // Balrog, de Skadoosh: vídeo youtube.com/watch?v=FOAstHrY4KE (versão final) + página
  'ferreiro-de-kitava-balrog-urso-de-fogo-6': {
    resumo: 'Só com o talismã {Fury of the King}. Você mata andando.',
    jogar: { Grupos: ['{Walking Calamity}', 'Com 6 cargas de tolerância e 100 de glória: {Ferocious Roar}', 'Ande e role por cima dos inimigos'], Chefes: ['{Ancestral Warrior Totem} antes de ele aparecer', '{Infernal Cry}', '{Forge Hammer}', 'Ande sobre as fissuras'] },
    dicas: ['**Cuidado:** só pegue {Self Immolation} **depois** de {One With Flame}. Sem ela, a sua própria queimadura mata você.', 'Ponha {Ancestral Cry} **dentro** de {Ferocious Roar} e marque os **dois conjuntos**.', '{Vaal Pact} só com a joia {Undying Hate}.', 'Não dá pra usar pontos de conjunto? Você precisa ter o mesmo número de pontos comuns livres.'],
  },
  // Mercenário, de Pohx: a página é da 1.0; o vídeo (DlysTMq1IMU) é da 0.5 e só entrou no que a página confirma
  'cacador-de-bruxas-permafrost-ssf-1': { jogar: { Grupos: ['{Permafrost Bolts} até congelar', '{Fragmentation Rounds}'], Chefes: ['{Frost Bomb}', '{Permafrost Bolts} até congelar', '{Fragmentation Rounds}'] }, dicas: ['Besta com **dano físico ou de gelo**. Se tiver outros elementos, tire {Cold Attunement}.', '**Velocidade de projétil** é o que mais melhora {Permafrost Bolts}.', 'Os atos 1 e 2 são lentos; a build engrena no 3.'] },
  'cacador-de-bruxas-permafrost-ssf-2': {
    passos: [
      { id: 'besta', nivel: 20, t: 'Procure uma **{Dyad Crossbow}**.', d: 'Dispara um virote a mais nas duas habilidades.' },
      { id: 'asc', nivel: 22, t: 'Na 1ª ascensão, o autor recomenda **Estrategista**, por **{Supporting Fire}**.', d: 'Mais tarde ele troca pra Caçador de Bruxas.' },
    ],
    jogar: PERMAFROST, dicas: PERMAFROST_DICAS,
  },
  'cacador-de-bruxas-permafrost-ssf-3': { jogar: PERMAFROST, dicas: PERMAFROST_DICAS },
  'cacador-de-bruxas-permafrost-ssf-4': { jogar: PERMAFROST, dicas: ['Esta etapa **refaz parte da árvore**: tenha ouro.', ...PERMAFROST_DICAS] },
  'cacador-de-bruxas-permafrost-ssf-5': { jogar: PERMAFROST_CHEFE, dicas: PERMAFROST_DICAS },
  'cacador-de-bruxas-permafrost-ssf-6': { jogar: PERMAFROST_CHEFE, dicas: ['Só chefes? Troque {Zealous Inquisition} e {Pitiless Killer} por **{Witchbane}** e **{No Mercy}**: uns 30% a mais de dano.', ...PERMAFROST_DICAS] },
  'cacador-de-bruxas-permafrost-ssf-7': { resumo: 'Troca vida por {Sorcery Ward}: só a partir do nível 80 e poucos.', jogar: PERMAFROST_CHEFE, dicas: ['Antes da troca, tenha cerca de **13 mil de evasão**.', ...PERMAFROST_DICAS] },
  // Feiticeira, de animeprincess: vídeo youtube.com/watch?v=vFbZ0P4f7C4 (antes do lançamento)
  'tempesta-spark-e-comet-1': {
    passos: [{ id: 'orbe', nivel: 14, t: 'Com a gema bruta **nível 5** do fim do Ato 1, corte **{Orb of Storms}**.', d: 'Passe {Unleash} pra ela e tire {Contagion}. Uma 2ª gema nível 5 vira {Ember Fusillade}.' }],
    jogar: { Grupos: ['{Contagion} num inimigo', '{Spark} até ele morrer: espalha pro grupo'], Chefes: ['{Frost Bomb} embaixo do chefe', '{Flame Wall}', '{Spark} através da parede'] },
    dicas: ['Este é o ato mais difícil da build: melhora com {Orb of Storms}.', 'Cajado mágico no chão? Pegue e melhore: é de onde vem quase todo o dano.', 'Botas com velocidade: olhe o vendedor quando subir de nível.'],
  },
  'tempesta-spark-e-comet-2': { resumo: '{Ember Fusillade} dentro de {Orb of Storms}.', jogar: ORBES, dicas: ['Na árvore, **{Secrets of the Orb}** é obrigatória: libera a 3ª esfera.', ...ORBES_DICAS] },
  'tempesta-spark-e-comet-3': { jogar: ORBES, dicas: ORBES_DICAS },
  'tempesta-spark-e-comet-4': { jogar: ORBES, dicas: ORBES_DICAS },
  'tempesta-spark-e-comet-5': { jogar: ORBES, dicas: ORBES_DICAS },
  'tempesta-spark-e-comet-6': { jogar: ORBES, dicas: ['No fim deste ato entra **{Elemental Equilibrium}**: é ela que permite voltar pra {Spark}.', ...ORBES_DICAS] },
  'tempesta-spark-e-comet-7': { resumo: 'Volta pra {Spark}, com infusões de gelo.', jogar: { Grupos: ['{Orb of Storms}', '{Spark} dentro dela'], Chefes: ['{Frost Bomb} embaixo do chefe', '{Orb of Storms}', '{Spark}'] }, dicas: ['Próxima meta: **160 de Espírito** (100 + 30 + 30). Procure no peitoral e no anel {Ventor\'s Gamble}.', 'Vá atrás do anel **{Call of the Brotherhood}** pra próxima etapa.'] },
  'tempesta-spark-e-comet-8': { resumo: '{Comet} cai sozinho: só com 160 de Espírito.', jogar: { Grupos: ['{Orb of Storms}', '{Spark} dentro dela'], Chefes: ['{Frost Bomb} embaixo do chefe', '{Orb of Storms}', '{Spark}'] }, dicas: ['Precisa do anel **{Call of the Brotherhood}**: congelar gera 10 vezes mais energia que eletrizar.', 'Consiga **dano extra de fogo** no cajado, pra também incendiar.', '**{Chaos Inoculation}** só com 4 mil ou mais de escudo de energia.'] },
});

/* Monge (meio da campanha) e Bruxa, de DEADRABB1T: vídeo youtu.be/XzJ48I2ZVy8 (uma semana depois do lançamento) + página.
   Os .build da Bruxa usam {Soul Extraction}; no vídeo ele já troca por {Soulrend}. */
const LICH = { Grupos: ['{Contagion}', '{Essence Drain}: ela se espalha junto', '{Dark Effigy}'], Chefes: ['{Contagion}', '{Essence Drain}', '{Despair}', '{Dark Effigy}', '{Soul Extraction}'] };
const LICH_CAJADO = 'Cajado ou varinha: **+nível de magias de caos**, depois dano mágico e velocidade de conjuração. Amuleto: +nível de magias.';
const LICH_DICAS = [LICH_CAJADO, '{Dark Effigy} dispara mais quanto mais efeitos o alvo tiver: ponha **por último**. Uma só basta, duas secam a mana.', '{Despair} no **conjunto 2**; as de dano no **conjunto 1**, com o mesmo cajado nos dois.', 'Falta mana? Suporte {Efficiency II}, mana por inimigo morto ou regeneração.'];
const MONGE_ASC = 'Ordem da ascensão: {Hollow Focus Technique}, {Hollow Resonance Technique}, {Way of the Stonefist} e por último {Hollow Form Technique}.';
Object.assign(window.BUILD_DICAS, {
  'artista-marcial-whirling-trinity-3': { dicas: [MONGE_ASC, 'Bata nos sinos com {Killing Palm} pra juntar cargas **antes** de {Falling Thunder} ou {Rend}.'] },
  'artista-marcial-whirling-trinity-4': { jogar: { Chefes: MONGE_SINO }, dicas: [MONGE_ASC, 'Botas: velocidade. Anéis: dano aos ataques, e **roubo de mana** em um deles.'] },
  'lich-ed-contagion-1': {
    resumo: '{Contagion} espalha; {Essence Drain} assume no nível 6.',
    passos: [
      { id: 'forca', nivel: 1, t: 'Consiga um pouco de **Força** (item ou 1 ponto na árvore).', d: '{Entangle} e {Volcano} pedem.' },
      { id: 'dreno', nivel: 6, t: 'Com a gema **nível 3** do Rei da Ferrugem, corte **{Essence Drain}**.', d: 'Suportes: {Swift Affliction I} e depois {Chain I}.' },
      { id: 'ossos', nivel: 14, t: 'Com a gema **nível 5** da missão do Leitis, corte **{Bonestorm}**.', d: 'É o dano contra chefes no resto do começo.' },
    ],
    jogar: { Grupos: ['{Contagion}', '{Entangle} ou {Essence Drain}'], Chefes: ['{Volcano}', 'Depois do 14: {Bonestorm}'] },
    dicas: [LICH_CAJADO, 'Vida em tudo, e **resistência a gelo** pro chefe do Ato 1.', 'Suba nesta ordem: {Essence Drain}, {Contagion}, {Bonestorm}.', 'Na árvore: dano primeiro, escudo de energia depois.'],
  },
  'lich-ed-contagion-2': { jogar: { Grupos: ['{Contagion}', '{Essence Drain}'], Chefes: ['{Contagion}', '{Essence Drain}', '{Bonestorm}'] }, dicas: [LICH_CAJADO, 'Suba nesta ordem: {Essence Drain}, {Contagion}, {Bonestorm}.', 'Comece a juntar peças com escudo de energia.'] },
  'lich-ed-contagion-3': { jogar: { Grupos: LICH.Grupos, Chefes: ['{Contagion}', '{Essence Drain}', '{Despair}', '{Dark Effigy}', '{Bonestorm}'] }, dicas: LICH_DICAS },
  'lich-ed-contagion-4': { jogar: LICH, dicas: LICH_DICAS },
  'lich-ed-contagion-5': { jogar: LICH, dicas: ['{Convalescence} é o botão de emergência: recarrega o escudo na hora.', 'Quer trocar {Soul Extraction} por **{Soulrend}**? O autor faz isso assim que acha um bom {Rending Staff}.', ...LICH_DICAS] },
  'lich-ed-contagion-6': { resumo: 'Vida baixa de propósito, com muito escudo de energia.', jogar: LICH, dicas: ['{Execute III} só na **{Dark Effigy}**: não funciona em dano contínuo.', '{Convalescence} é o botão de emergência.', ...LICH_DICAS] },
});

/* Balrog antes da etapa final: só o que a página diz. O autor não explica a rotação dos níveis 1 a 51. */
const BALROG_ITENS = 'Prioridade dos itens: velocidade nas botas, resistências, vida, armadura e escudo de energia, **Força**.';
const BALROG_MORTE = '**Cuidado:** só pegue {Self Immolation} **depois** de {One With Flame}. Sem ela, a sua própria queimadura mata você.';
const BALROG_GRITO = 'Ponha {Ancestral Cry} **dentro** de {Ferocious Roar} e marque os **dois conjuntos**.';
Object.assign(window.BUILD_DICAS, {
  'ferreiro-de-kitava-balrog-urso-de-fogo-1': { dicas: [BALROG_ITENS] },
  'ferreiro-de-kitava-balrog-urso-de-fogo-2': { dicas: [BALROG_MORTE, BALROG_ITENS] },
  'ferreiro-de-kitava-balrog-urso-de-fogo-3': { dicas: [BALROG_MORTE, BALROG_ITENS] },
  'ferreiro-de-kitava-balrog-urso-de-fogo-4': { dicas: [BALROG_MORTE, BALROG_GRITO, 'Um pouco de **Inteligência** ajuda a subir {Living Bomb}.', BALROG_ITENS] },
  'ferreiro-de-kitava-balrog-urso-de-fogo-5': { resumo: 'Mantenha {Walking Calamity} e o grito ativos: os passos matam.', jogar: { Todos: ['{Walking Calamity}', 'Com 6 cargas de tolerância e 100 de glória: {Ferocious Roar}', 'Ande e role por cima dos inimigos'] }, dicas: [BALROG_MORTE, BALROG_GRITO, 'Vá pra última etapa só com o talismã **{Fury of the King}**, ou se já passou do nível desta.', BALROG_ITENS] },
});

/* Ordem pra tela em que o jogo manda escolher uma gema. As primeiras seguem a prioridade do autor; o resto segue a rotação dele. */
window.BUILD_GUIA.macas.escolha = [
  { en: 'Boneshatter', d: 'Seu golpe mais forte: explode quem está pronto pra atordoar. É a primeira a subir de nível.' },
  { en: 'Rolling Slam', d: 'Vem antes de {Boneshatter}: deixa o grupo pronto pra atordoar. Não precisa subir de nível.' },
  { en: 'Infernal Cry', d: 'Grito que aumenta o dano de {Boneshatter} em raros e chefes.' },
  { en: 'Perfect Strike', d: 'Golpe pra chefes. É a segunda a subir de nível.' },
  { en: 'Frost Bomb', d: 'Use no começo da luta contra chefes. Não precisa subir de nível.' },
  { en: 'Pounce', d: 'Usa o talismã no conjunto de armas 2. Não precisa subir de nível.' },
];
window.BUILD_GUIA.ciclone.escolha = [
  { en: 'Cyclone', d: 'O dano principal da build. É a primeira a subir de nível.' },
  { en: 'Sand Scour', d: 'Coloca você na postura de areia, que o {Cyclone} precisa.' },
  { en: 'Whispers of the Damned', d: 'Use segurando {Sand Scour}, antes do {Cyclone}.' },
  { en: 'Ferocious Roar', d: 'Quebra a armadura dos chefes.' },
  { en: 'Blade Conduit', d: 'Eletriza o chão na luta contra chefes.' },
  { en: 'Rending Dash', d: 'Opcional: avança em quem tem a esfera azul na cabeça.' },
];
