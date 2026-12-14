// Registro de matérias, tópicos e questões
const SUBJ = [];
const QBANK = [];
function sub(o) { o.topicos = []; SUBJ.push(o); return o; }
function T(s, id, titulo, ref, html, pontos, macetes) {
  s.topicos.push({ id, titulo, ref, html, pontos: pontos || [], macetes: macetes || [] });
}
// q(topico, enunciado, gabarito 'C'|'E', comentário, textoBase?)
const _qc = {};
function q(t, item, g, c, base) {
  _qc[t] = (_qc[t] || 0) + 1;
  QBANK.push({ id: t + '-' + _qc[t], t, item, g, c, base: base || '' });
}
