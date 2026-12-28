/* Olho de gato: a lógica do guia de build (o que pegar agora). Sem tela: quem desenha é o render.js.
   Só usa o que o jogo escreve no Client.txt (nível, área e passivas) e o que você marca. */
(function (raiz) {
  const novo = () => ({ pas: {}, ate: '', ok: {}, etapa: null, qual: null });

  // progresso que veio do disco: só os campos conhecidos passam
  function limpar(p) {
    const o = p && typeof p === 'object' ? p : {};
    return { pas: { ...(o.pas || {}) }, ate: String(o.ate || ''), ok: { ...(o.ok || {}) }, etapa: o.etapa || null, qual: o.qual || null };
  }

  // a build do personagem: a que você escolheu, ou a da classe dele ('nenhuma' desliga)
  function qual(lista, classe, escolhida) {
    if (escolhida === 'nenhuma') return null;
    const minha = lista.find((b) => b.id === escolhida);
    if (minha || !classe) return minha || lista[0];
    return lista.find((b) => b.asc === classe) || lista.find((b) => b.classes.includes(classe)) || null;
  }

  // passivas do log: cada linha tem uma chave que só cresce, então reler o log não desfaz o que você marcou
  function aplicarLog(p, eventos, perso) {
    const novos = (eventos || []).filter((e) => e.perso === perso && e.k > p.ate);
    if (!novos.length) return p;
    const pas = { ...p.pas };
    for (const e of novos) { if (e.on) pas[e.id] = 1; else delete pas[e.id]; }
    return { ...p, pas, ate: novos[novos.length - 1].k };
  }

  // a etapa pelo nível, ou a que você escolheu
  function etapaDe(guia, nivel, escolhida) {
    if (escolhida && guia[escolhida]) return escolhida;
    let r = null;
    for (const [k, e] of Object.entries(guia)) if (!e.manual && (!r || (nivel || 1) >= e.de)) r = k;
    return r;
  }

  // as próximas passivas, na ordem da build; acabou a etapa, segue pela próxima
  function proximas(build, guia, etapa, pas, n) {
    const ids = [...build.etapas[etapa].passivas, ...(guia[etapa].prox ? build.etapas[guia[etapa].prox].passivas : [])];
    return [...new Set(ids)].filter((id) => !pas[id]).slice(0, n);
  }

  // conjunto de armas (1 ou 2) em que a passiva entra; 0 = ponto comum
  function conjunto(build, guia, etapa, id) {
    const e = [etapa, guia[etapa].prox].filter(Boolean).map((k) => build.etapas[k]).find((x) => x.passivas.includes(id));
    return (e && e.ws[id]) || 0;
  }

  // passivas que você tem e a build não usa (as de ascensão ficam de fora: a ordem delas está nos passos)
  function sobras(build, guia, etapa, pas) {
    const g = guia[etapa];
    const vale = new Set([etapa, g.prox, g.arvore].filter(Boolean).flatMap((e) => build.etapas[e].passivas));
    return Object.keys(pas).filter((id) => !vale.has(id) && !id.startsWith('Ascendancy'));
  }

  // nomes seguidos iguais viram um só: "3× Dano Corpo a Corpo"
  function agrupar(nomes) {
    return nomes.reduce((l, n) => (l.length && l[l.length - 1].n === n ? [...l.slice(0, -1), { n, q: l[l.length - 1].q + 1 }] : [...l, { n, q: 1 }]), []);
  }

  const chave = (etapa, tipo, id) => `${etapa}:${tipo}:${id}`;
  // o que já dá pra fazer nesta etapa e ainda não foi marcado
  function pendentes(build, guia, etapa, nivel, vistas, ok) {
    const nv = nivel || 1, e = build.etapas[etapa];
    const livre = (tipo, id) => !ok[chave(etapa, tipo, id)];
    const visitou = (area) => !area || (vistas || []).includes(area);
    return {
      passos: guia[etapa].passos.filter((x) => x.nivel <= nv && visitou(x.area) && livre('passo', x.id)),
      gemas: e.gemas.filter((x) => x.nivel <= nv && livre('gema', x.en) && visitou((guia[etapa].gemaArea || {})[x.en])),
      itens: e.itens.map((x, i) => ({ ...x, i })).filter((x) => x.nivel <= nv && livre('item', x.i)),
    };
  }

  // o que abriu entre um nível e outro (pro aviso de subir de nível)
  function abriu(build, guia, etapa, de, ate) {
    const entre = (x) => x.nivel > de && x.nivel <= ate;
    return { gemas: build.etapas[etapa].gemas.filter(entre), passos: guia[etapa].passos.filter((x) => entre(x) && !x.area), itens: build.etapas[etapa].itens.filter(entre) };
  }

  const build = { novo, limpar, qual, aplicarLog, etapaDe, proximas, conjunto, sobras, agrupar, chave, pendentes, abriu };
  if (typeof module !== 'undefined' && module.exports) module.exports = build;
  else raiz.logicaBuild = build;
})(typeof window !== 'undefined' ? window : globalThis);
