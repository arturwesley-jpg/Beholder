// As buscas salvas (regex) da caixa de procurar do baú e da loja: nome + texto. Só contas, sem Electron.
// O texto vai pro jogo do jeito que está aqui. A caixa do jogo aceita até 250 letras e corta o resto.
const LIMITE = 250, MAXIMO = 30, NOME = 40;

const umaLinha = (t) => String(t == null ? '' : t).replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').trim();
const novoId = (usados) => { let i = 1; while (usados.has(`b${i}`)) i++; return `b${i}`; };

// o que está gravado (ou o que veio da janela) → a lista certa: sem item vazio, sem id repetido, nada maior que o jogo aceita
function arrumar(lista) {
  const out = [], usados = new Set();
  for (const b of Array.isArray(lista) ? lista : []) {
    if (!b || typeof b !== 'object' || out.length >= MAXIMO) continue;
    const texto = umaLinha(b.texto).slice(0, LIMITE), nome = umaLinha(b.nome).slice(0, NOME);
    if (!texto && !nome) continue;
    let id = /^b\d{1,4}$/.test(String(b.id)) && !usados.has(b.id) ? b.id : null;
    if (!id) id = novoId(new Set([...usados, ...lista.map((x) => x && x.id)]));
    usados.add(id);
    out.push({ id, nome: nome || texto.slice(0, NOME), texto });
  }
  return out;
}
// as que dão pra usar no jogo (com texto)
const prontas = (lista) => arrumar(lista).filter((b) => b.texto);
const achar = (lista, id) => prontas(lista).find((b) => b.id === id) || null;

module.exports = { LIMITE, MAXIMO, arrumar, prontas, achar };
