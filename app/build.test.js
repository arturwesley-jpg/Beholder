// node app/build.test.js
const assert = require('assert');
globalThis.window = {};
require('../dados/build-guia.js'); require('../dados/builds.js');
const { BUILDS: BS, BUILD_GUIA: G, BUILD_DICAS: D } = window;
const B = { ...BS.lista[0], passivas: BS.passivas, nomes: BS.nomes };
delete globalThis.window;
const L = require('./build.js');

// etapa por nível, e a escolhida na mão
assert.deepStrictEqual([null, 1, 22, 23, 64, 65, 99].map((n) => L.etapaDe(G, n)), ['macas', 'macas', 'macas', 'ciclone', 'ciclone', 'mapas', 'mapas']);
assert.strictEqual(L.etapaDe(G, 50, 'eviscerar'), 'eviscerar');

// log: só do personagem certo, sem repetir, e desalocar tira
const ev = [{ k: '1', id: 'melee17', on: true, perso: 'a' }, { k: '2', id: 'melee18', on: true, perso: 'b' }, { k: '3', id: 'melee18', on: true, perso: 'a' }, { k: '4', id: 'melee18', on: false, perso: 'a' }];
let p = L.aplicarLog(L.novo(), ev, 'a');
assert.deepStrictEqual(p.pas, { melee17: 1 });
const marcado = { ...p, pas: { ...p.pas, melee25: 1 } };
assert.strictEqual(L.aplicarLog(marcado, ev, 'a'), marcado);

// com a 1ª passiva pega, a próxima é a 2ª; no fim das maças, segue pro ciclone
assert.strictEqual(L.proximas(B, G, 'macas', p.pas, 1)[0], 'melee18');
const todas = Object.fromEntries(B.etapas.macas.passivas.map((id) => [id, 1]));
assert.ok(B.etapas.ciclone.passivas.includes(L.proximas(B, G, 'macas', todas, 1)[0]));
assert.deepStrictEqual(L.sobras(B, G, 'ciclone', { ...todas, AscendancyWarrior3Small1: 1, foraXYZ: 1 }), ['foraXYZ']);

// passo com área só aparece depois de visitar; marcado some
const ids = (n, v, ok) => L.pendentes(B, G, 'macas', n, v, ok || {}).passos.map((x) => x.id);
assert.ok(!ids(5, []).includes('clava')); assert.ok(ids(5, ['G1_4']).includes('clava'));
assert.ok(!ids(5, ['G1_4'], { 'macas:passo:clava': 1 }).includes('clava'));
assert.deepStrictEqual(L.abriu(B, G, 'macas', 13, 14).gemas.map((g) => g.en), ['Perfect Strike']);

const gemas = (v) => L.pendentes(B, G, 'ciclone', 30, v, {}).gemas.map((g) => g.en);
assert.ok(!gemas([]).includes('Fire Spell on Hit')); assert.ok(gemas(['G3_5']).includes('Fire Spell on Hit'));
assert.deepStrictEqual(L.agrupar(['a', 'a', 'b', 'a']), [{ n: 'a', q: 2 }, { n: 'b', q: 1 }, { n: 'a', q: 1 }]);

// a ordem de escolha só cita gemas da própria etapa
for (const [k, g] of Object.entries(G)) for (const x of g.escolha || []) assert(BS.lista.find((b) => !b.guia).etapas[k].gemas.some((y) => y.en === x.en), `${k}: ${x.en}`);
// todo {Nome} do guia tem tradução conferida
for (const [, n] of JSON.stringify([G, D]).matchAll(/\{([A-Z][^{}":]*)\}/g)) assert.ok(B.nomes[n], n);
// a build do personagem: escolhida > ascensão > classe; classe sem build e 'nenhuma' ficam sem
const q = (classe, esc) => (L.qual(BS.lista, classe, esc) || {}).id;
assert.strictEqual(q(null), 'kitava'); assert.strictEqual(q('Guerreiro'), 'kitava'); assert.strictEqual(q('Ferreiro de Kitava'), 'kitava');
assert.strictEqual(q('Titã'), 'tita-behemoth-aftershock'); assert.strictEqual(q('Bruxa'), 'lich-ed-contagion');
assert.strictEqual(q('Templário'), undefined); assert.strictEqual(q('Guerreiro', 'nenhuma'), undefined);
assert.strictEqual(q('Guerreiro', 'lich-ed-contagion'), 'lich-ed-contagion'); assert.strictEqual(q('Guerreiro', 'apagada'), 'kitava');

// todas as builds: ids únicos, toda etapa tem guia, passivas com nome, e a próxima etapa existe
const chaves = BS.lista.flatMap((b) => Object.keys(b.etapas));
assert.strictEqual(new Set(chaves).size, chaves.length);
for (const k of Object.keys(D)) assert.ok(chaves.includes(k), k);
for (const b of BS.lista) {
  const g = b.guia || G;
  assert.deepStrictEqual(Object.keys(b.etapas).sort(), Object.keys(g).sort(), b.id);
  for (const [k, e] of Object.entries(b.etapas)) {
    for (const id of [...e.passivas, ...e.asc]) assert.ok(BS.passivas[id].n, id);
    if (g[k].prox) assert.ok(b.etapas[g[k].prox], k);
  }
  for (let n = 1; n <= 100; n++) { const k = L.etapaDe(g, n); L.pendentes(b, g, k, n, [], {}); assert.ok(L.proximas(b, g, k, {}, 1)[0], b.id + n); }
}
// conjunto de armas: só o marcado, inclusive quando a passiva vem da próxima etapa
const T = BS.lista.find((b) => b.id === 'tita-behemoth-aftershock'), t = (n) => `${T.id}-${n}`;
const so1 = Object.keys(T.etapas[t(3)].ws).filter((id) => T.etapas[t(3)].ws[id] === 1);
assert.strictEqual(so1.length, 7); assert.strictEqual(Object.keys(T.etapas[t(3)].ws).length, 14);
assert.strictEqual(L.conjunto(T, T.guia, t(3), so1[0]), 1); assert.strictEqual(L.conjunto(T, T.guia, t(3), 'melee17'), 0);
const vem = so1.find((id) => !T.etapas[t(2)].passivas.includes(id));
assert.strictEqual(L.conjunto(T, T.guia, t(2), vem), 1);
console.log('build ok');
