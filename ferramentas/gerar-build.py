#!/usr/bin/env python3
"""Gera dados/builds.js a partir das pastas de builds/ e dos dados públicos do repoe-fork.

uso: python3 -I gerar-build.py PASTA_DOS_DADOS RAIZ_DO_OLHO
Cada pasta é "Classe - Ascensão - Apelido", com arquivos "NN - nível A-B - Etapa.build" (as de antigas/ ficam de fora).
PASTA_DOS_DADOS (de https://repoe-fork.github.io/poe2/ e .../poe2/Portuguese/):
  ascendancies.json, bi.json, tree.json, pt_base_items.json, pt_passive_skill_trees_Default.json, pt_uniques.json
"""
import json, pathlib, re, sys, unicodedata
from collections import defaultdict

# a build com guia escrito à mão (dados/build-guia.js): chave da etapa -> pedaço do nome do arquivo
PASTA_KITAVA = 'Guerreiro - Ferreiro de Kitava - Ciclone de fogo (a do Olho)'
ARQUIVOS = {'macas': 'Level 1 - 22 (Maces)', 'ciclone': 'Level 23 - Maps', 'mapas': 'Cyclone Early Endgame',
            'eviscerar': 'Eviscerate Swap', 'infernal': 'Infernal Step Endgame'}
ENDGAME = 65
SLOT = {'Weapon1': 'Arma', 'Weapon2': 'Conjunto 2', 'Offhand1': 'Mão secundária', 'Offhand2': 'Conjunto 2 (secundária)',
        'Helm1': 'Elmo', 'BodyArmour1': 'Peitoral', 'Gloves1': 'Luvas', 'Boots1': 'Botas', 'Amulet1': 'Amuleto',
        'Belt1': 'Cinto', 'Ring1': 'Anel', 'Ring2': 'Anel', 'Flask1': 'Frasco', 'Charm1': 'Patuá'}
# os números do arquivo são exemplos de rolagem: aqui fica só o atributo a procurar
MOD = {
    '+# to Maximum Rage': 'Fúria máxima', '#% increased Physical Damage': '% de dano físico',
    '+# to Accuracy Rating': 'precisão', '#% increased Attack Speed': 'velocidade de ataque',
    'Adds # to # Physical Damage': 'dano físico adicionado', '+# to Level of all Melee Skills': '+nível de habilidades corpo a corpo',
    '+#% to Chaos Resistance': 'resistência a caos', '+# to maximum Life': 'vida', '+#% to Fire Resistance': 'resistência a fogo',
    '+#% of Armour also applies to Elemental Damage': 'armadura vale contra dano elemental', '+# to Armour': 'armadura',
    '#% increased Armour': '% de armadura', 'Adds # to # Fire Damage': 'dano de fogo adicionado', '+# to all Attributes': 'todos os atributos',
    '#% increased maximum Life': '% de vida', '#% increased Charges gained': 'cargas ganhas', '#% of Recovery applied Instantly': 'recuperação instantânea',
    '#% increased Amount Recovered': 'quantidade recuperada', '+#% to Maximum Fire Resistance': 'resistência máxima a fogo',
    '#% increased Block chance': 'chance de bloqueio', '#% additional Physical Damage Reduction': 'redução de dano físico',
    'Adds # to # Fire damage to Attacks': 'dano de fogo nos ataques', '+# to Dexterity': 'Destreza', '+# to Strength': 'Força', '+# to Intelligence': 'Inteligência',
    '#% increased Rarity of Items found': 'raridade de itens', '#% increased Movement Speed': 'velocidade de movimento', '+# to Spirit': 'Espírito',
    '#% increased Fire Damage': '% de dano de fogo', '+#% to Fire and Chaos Resistances': 'resistência a fogo e caos',
    'Adds # to # Lightning Damage': 'dano de raio adicionado',
    '+#% to Cold Resistance': 'resistência a gelo', '+#% to Lightning Resistance': 'resistência a raio', '+# to maximum Mana': 'mana',
    '+# to Evasion Rating': 'evasão', '+# to maximum Energy Shield': 'escudo de energia', 'Adds # to # Physical Damage to Attacks': 'dano físico nos ataques',
    'Adds # to # Cold damage to Attacks': 'dano de gelo nos ataques', '#% increased Evasion Rating': '% de evasão',
    'Adds # to # Lightning damage to Attacks': 'dano de raio nos ataques', '# Life Regeneration per second': 'regeneração de vida',
    '#% increased Cast Speed': 'velocidade de conjuração', '#% increased Spell Damage': '% de dano mágico', '#% increased Energy Shield': '% de escudo de energia',
    '+# to Level of all Spell Skills': '+nível de magias', '+#% to all Elemental Resistances': 'todas as resistências elementais',
    '#% increased maximum Energy Shield': '% de escudo de energia máximo', '#% Chance to gain a charge when you kill an enemy': 'chance de ganhar carga ao matar',
    'Adds # to # Cold Damage': 'dano de gelo adicionado', '+# to Stun Threshold': 'limiar de atordoamento',
    '#% increased Elemental Damage with Attacks': 'dano elemental com ataques', '#% increased Evasion and Energy Shield': '% de evasão e escudo de energia',
    '+# to Level of all Minion Skills': '+nível de habilidades de lacaios', 'Gain Deflection Rating equal to #% of Evasion Rating': 'deflexão a partir da evasão',
    '+# to Level of all Attack Skills': '+nível de habilidades de ataque', 'Gain # Mana per enemy killed': 'mana por inimigo morto',
    '#% increased Critical Hit Chance': '% de chance de crítico', '+# to Level of all Projectile Skills': '+nível de habilidades de projétil',
    '#% increased maximum Charges': 'cargas máximas', '#% reduced Charges per use': 'menos cargas por uso', '#% more Spell Damage': 'mais dano mágico',
    'Gain #% of Damage as Extra Fire Damage': 'dano extra de fogo', 'Gain # Life per enemy killed': 'vida por inimigo morto',
    '#% increased Mana Regeneration Rate': 'regeneração de mana', 'Leech #% of Physical Attack Damage as Mana': 'roubo de mana',
    '#% increased Armour and Energy Shield': '% de armadura e escudo de energia', '#% increased Duration': 'duração',
    '#% increased Global Armour, Evasion and Energy Shield': '% global de armadura, evasão e escudo de energia', 'Causes #% increased Stun Buildup': 'acúmulo de atordoamento',
    'Also grants # Guard': 'também dá Guarda', '+# to Level of all Chaos Spell Skills': '+nível de magias de caos',
    '#% increased effect of Socketed Augment Items': 'efeito dos itens encaixados', '#% increased Light Radius': 'raio de luz',
    'Leech #% of Physical Attack Damage as Life': 'roubo de vida', '+#% to Critical Hit Chance': 'chance de crítico', '#% increased Chaos Damage': '% de dano de caos',
    'Grants # Life per Enemy Hit': 'vida por inimigo atingido', '+# to Level of all Trap Skills': '+nível de armadilhas',
    'Allies in your Presence deal #% increased Damage': 'aliados na sua Presença causam mais dano', '+#% to Critical Damage Bonus': 'dano crítico',
    '#% increased Armour and Evasion': '% de armadura e evasão', '#% increased Projectile Speed': 'velocidade de projétil', '#% increased Damage with Bow Skills': 'dano com arco',
    '#% faster start of Energy Shield Recharge': 'recarga do escudo começa antes', 'Minions have #% increased maximum Life': 'vida dos lacaios',
    '#% increased Flask Life Recovery rate': 'recuperação de vida dos frascos', 'Recover # Mana when Used': 'recupera mana ao usar',
    '#% chance to gain Onslaught on Killing Hits with this Weapon': 'chance de Investida ao matar', 'Gains # Charges per Second': 'ganha cargas por segundo',
    'Instant Recovery': 'recuperação instantânea', '#% reduced Amount Recovered': 'recupera menos (faz parte do modificador)',
    'Allies in your Presence have #% increased Attack Speed': 'velocidade de ataque dos aliados na Presença', '#% increased Spirit': '% de Espírito',
    '#% increased Armour from Equipped Body Armour': '% de armadura do peitoral', 'Recover #% of maximum Life on Kill': 'recupera vida ao matar',
    'Leeches #% of Physical Damage as Mana': 'roubo de mana', '+#% of Armour also applies to Chaos Damage': 'armadura vale contra dano de caos',
    '#% Surpassing chance for Slam Skills you use yourself to cause an Aftershock': 'chance de tremor secundário nos golpes de impacto',
    '#% reduced Attack Speed': 'ataque mais lento (faz parte do modificador)', '# to # Physical Thorns damage': 'dano de espinhos', '#% increased Charm Charges gained': 'cargas de patuá ganhas',
    '#% increased Critical Damage Bonus': '% de dano crítico', 'Allies in your Presence have +#% to all Elemental Resistances': 'resistências dos aliados na Presença',
    '#% increased Presence Area of Effect': 'área da Presença', 'Gain # Rage on Melee Hit': 'Fúria ao acertar corpo a corpo', 'Grants #% of Life Recovery to Minions': 'cura os lacaios',
    'Companions have #% increased Attack Speed': 'velocidade de ataque dos companheiros',
    '#% increased Skill Speed while in Storm Skills you use yourself': 'velocidade de habilidade dentro das suas tempestades',
    'Gain #% of Damage as Extra Cold Damage': 'dano extra de gelo', 'Gain #% of Elemental Damage as Extra Cold Damage': 'dano elemental extra como gelo', '#% increased Skill Speed': 'velocidade de habilidade',
    '#% reduced Flask Charges used': 'frascos gastam menos cargas', 'Break #% of Armour on Heavy Stunning an Enemy': 'quebra armadura ao atordoar forte',
    '#% of Physical Damage from Hits taken as Chaos Damage': 'dano físico recebido vira caos', '#% reduced Ignite Duration on you': 'queimadura dura menos em você',
    '#% reduced Attribute Requirements': 'menos requisito de atributo', '#% increased Life Recovered': 'vida recuperada',
    'Removes #% of Life Recovered from Mana when used': 'gasta mana ao usar (faz parte do modificador)', 'Grenades have #% chance to activate a second time': 'chance de a granada ativar de novo',
    'Enemies you Mark take #% increased Damage': 'inimigos marcados recebem mais dano', '#% more Recovery if used while on Low Life': 'recupera mais com vida baixa',
    '#% increased Cold Damage': '% de dano de gelo', '+#% to Lightning and Chaos Resistances': 'resistência a raio e caos',
    '#% increased Energy Shield Recharge Rate': 'recarga do escudo de energia', '#% increased Energy Shield from Equipped Body Armour': '% de escudo de energia do peitoral',
    '+#% to Maximum Lightning Resistance': 'resistência máxima a raio', 'Attacks Gain #% of Damage as Extra Fire Damage': 'dano extra de fogo nos ataques',
    'Attacks Gain #% of Damage as Extra Cold Damage': 'dano extra de gelo nos ataques', 'Attacks Gain #% of Damage as Extra Lightning Damage': 'dano extra de raio nos ataques',
    '#% chance to gain a Power Charge on Critical Hit': 'chance de Carga de Poder no crítico', '#% increased Recovery rate': 'velocidade de recuperação',
}


def mod(linha):
    return MOD[re.sub(r'\(?\d+(?:\.\d+)?(?:–\d+(?:\.\d+)?\))?', '#', re.sub(r'^\d+\. ', '', linha))]


def ordenar(ids, por_id, vizinhos, raizes):
    """Mantém a ordem do arquivo, mas só põe uma passiva depois de alguma vizinha dela; as que não encostam vão pro fim."""
    pego, ordem, falta = set(raizes), [], list(ids)
    while True:
        i = next((i for i in falta if vizinhos[por_id[i]['hash']] & pego), None)
        if i is None:
            return ordem, falta
        falta.remove(i); ordem.append(i); pego.add(por_id[i]['hash'])


def etapas_da_pasta(pasta, ident):
    """[(chave, arquivo, guia)] pelos nomes dos arquivos; do endgame, só a primeira entra sozinha (as outras dependem do seu equipamento)."""
    lista, tem_endgame = [], False
    for n, arq in enumerate(sorted(pasta.glob('*.build')), 1):
        de, ate, nome = re.match(r'\d+ - nível (\d+)(?:-(\d+)|\+) - (.+)\.build$', arq.name).groups()
        de = int(de)
        nome = re.sub(r'(?i)\bacts?\b', 'Ato', re.sub(r'(?i)^lvl', 'Nível', nome))
        faixa = f'{de}-{ate}' if ate else f'{de}+'
        guia = {'de': de, 'curto': faixa if de < ENDGAME else nome, 'nome': nome,
                'resumo': f'Do nível {de} ao {ate}.' if ate else f'Do nível {de} em diante.', 'passos': [], 'jogar': {}, 'dicas': []}
        if de >= ENDGAME:
            if tem_endgame: guia['manual'] = 1
            tem_endgame = True
        lista.append((f'{ident}-{n}', arq, guia))
    autos = [(c, g) for c, _, g in lista if not g.get('manual')]
    for (_, g), (c, _) in zip(autos, autos[1:]): g['prox'] = c
    return lista


def main(dados, raiz):
    raiz = pathlib.Path(raiz)
    ler = lambda f: json.loads((pathlib.Path(dados) / f).read_text())
    itens, itens_pt, uni_pt = ler('bi.json'), ler('pt_base_items.json'), ler('pt_uniques.json')
    arv, arv_pt = ler('tree.json'), ler('pt_passive_skill_trees_Default.json')['passives']
    por_id = {p['id']: p for p in arv['passives'].values()}
    pt_id = {p['id']: p['name'] for p in arv_pt.values()}
    viz = defaultdict(set)
    for g in arv['groups']:
        for p in g['passives']:
            for c in p.get('connections') or []:
                viz[p['hash']].add(c); viz[c].add(p['hash'])
    asc_en = {k: v['name'] for k, v in ler('ascendancies.json').items() if v.get('name')}
    limpo = lambda n: n.replace(': {0}', '')
    nomes = {}
    for k, v in itens.items(): nomes.setdefault(limpo(v['name']), limpo((itens_pt.get(k) or v)['name']))
    for i, p in por_id.items(): nomes.setdefault(p['name'], pt_id.get(i) or p['name'])
    for v in uni_pt.values(): nomes[v['id']] = v['name']
    sem_pt, passivas = set(), {}

    def pt(n):
        if n not in nomes: sem_pt.add(n)
        return nomes.get(n, n)

    def ler_etapa(b, raizes):
        conj = defaultdict(set)
        for p in b['passives']: conj[p['id']].add(p.get('weapon_set', 0))
        ids = list(conj)
        ordem, soltas = ordenar([i for i in ids if not i.startswith('Ascendancy')], por_id, viz, raizes)
        inicio = {p['hash'] for p in por_id.values() if re.match(b['ascendancy'] + 'Start', p['id'].removeprefix('Ascendancy'))}
        asc, asc_soltas = ordenar([i for i in ids if i.startswith('Ascendancy') and por_id[i]['hash'] not in inicio], por_id, viz, inicio)
        for i in ordem + soltas + asc + asc_soltas:
            passivas[i] = {'n': pt_id.get(i) or por_id[i]['name'], **({'notavel': 1} if por_id[i]['is_notable'] or por_id[i]['is_keystone'] else {})}
        gemas = []
        for s in b['skills']:
            n = limpo(itens[s['id']]['name'])
            gemas.append({'n': pt(n), 'en': n, 'nivel': (s.get('level_interval') or [1])[0],
                          'sup': [pt(limpo(itens[x['id']]['name'])) for x in s.get('support_skills', [])]})
        pecas = []
        for s in b.get('inventory_slots', []):
            base, *mods = (s.get('additional_text') or '').split('\n')
            n = s.get('unique_name') or base
            peca = {'slot': SLOT[s['inventory_id']], 'n': pt(n), 'nivel': (s.get('level_interval') or [1])[0], 'mods': list(dict.fromkeys(mod(m) for m in mods))}
            if s.get('unique_name'): peca['unico'] = 1
            if peca not in pecas: pecas.append(peca)
        return {'passivas': ordem + soltas, 'asc': asc + asc_soltas, 'gemas': gemas, 'itens': pecas,
                # ponto só de um conjunto de armas; se também aparece sem marca, é ponto comum
                'ws': {i: max(c) for i, c in conj.items() if len(c) == 1 and 0 not in c}}, soltas + asc_soltas

    lista = []
    for pasta in sorted((p for p in (raiz / 'builds').iterdir() if p.is_dir()), key=lambda p: (p.name != PASTA_KITAVA, p.name)):
        classe, asc, apelido = pasta.name.split(' - ', 2)
        if pasta.name == PASTA_KITAVA:
            ident = 'kitava'
            etapas = [(k, next(f for f in pasta.glob('*.build') if t in f.name), None) for k, t in ARQUIVOS.items()]
        else:
            ident = re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFD', f'{asc} {apelido}'.lower()).encode('ascii', 'ignore').decode()).strip('-')
            etapas = etapas_da_pasta(pasta, ident)
        arqs = [json.loads(a.read_text()) for _, a, _ in etapas]
        # o ponto de partida da classe é o que alcança mais passivas da 1ª etapa
        primeira = [p['id'] for p in arqs[0]['passives'] if not p['id'].startswith('Ascendancy')]
        raizes = {max(arv['roots'], key=lambda r: len(ordenar(primeira, por_id, viz, {r})[0]))}
        b = {'id': ident, 'nome': re.sub(r' \(.*\)$', '', apelido), 'classe': classe, 'asc': asc, 'autor': arqs[0]['author'],
             'classes': [classe, asc, re.sub(r'\d.*', '', arqs[0]['ascendancy'])] + [asc_en[arqs[0]['ascendancy']]], 'etapas': {}}
        for (chave, _, _), arq in zip(etapas, arqs):
            b['etapas'][chave], soltas = ler_etapa(arq, raizes)
            if soltas: print(chave, 'sem ligação direta (ficam por último):', len(soltas), 'de', len(b['etapas'][chave]['passivas']))
        if ident != 'kitava': b['guia'] = {c: g for c, _, g in etapas}
        lista.append(b)

    usados = {}
    for n in re.findall(r"\{((?:[^{}\\\n]|\\')+)\}", re.sub(r'(?s)/\*.*?\*/', '', (raiz / 'dados/build-guia.js').read_text())):
        if re.match(r"^[A-Z][^:]*$", n): usados[n.replace("\\'", "'")] = pt(n.replace("\\'", "'"))
    saida = {'lista': lista, 'passivas': passivas, 'nomes': usados}
    (raiz / 'dados/builds.js').write_text('/* Gerado por ferramentas/gerar-build.py: não edite na mão. */\nwindow.BUILDS = '
                                          + json.dumps(saida, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print(len(lista), 'builds,', sum(len(b['etapas']) for b in lista), 'etapas; sem nome em português:', sorted(sem_pt))


if __name__ == '__main__':
    main(*sys.argv[1:3])
