// Confere a paridade entre idiomas: PT-BR × EN-US e ES × EN-US.
// Mesmas chaves, mesmas lições, mesmos passos e campos; os comandos das dicas de prova são idênticos.
import { loadSite } from './load.mjs';

const w = loadSite(['i18n/labels.js', 'i18n/pt.js', 'i18n/en.js', 'i18n/es.js']);
const en = w.TXT.en;
const errors = [];
const keys = o => Object.keys(o || {}).sort();
const diff = (a, b) => a.filter(k => !b.includes(k));

function check(X, NAME, sameCmds) {
  const x = w.TXT[X];
  if (!x || !x.les) { errors.push(`${NAME}: idioma não carregado`); return; }
  for (const sec of ['ui', 'lbl', 'kinds', 'lv']) {
    const a = keys(x[sec]), b = keys(en[sec]);
    diff(a, b).forEach(k => errors.push(`${sec}.${k}: está em ${NAME}, falta em EN`));
    diff(b, a).forEach(k => errors.push(`${sec}.${k}: falta em ${NAME}`));
  }
  if ((x.mods || []).length !== (en.mods || []).length) errors.push(`mods: quantidade diferente em ${NAME}`);

  const lessons = [...new Set([...keys(x.les), ...keys(en.les)])];
  for (const id of lessons) {
    const a = x.les[id], b = en.les[id];
    if (!a || !b) { errors.push(`les.${id}: falta em ${a ? 'EN' : NAME}`); continue; }
    if (a.steps.length !== b.steps.length) errors.push(`les.${id}: ${a.steps.length} passos em ${NAME}, ${b.steps.length} em EN`);
    if ((a.ml || []).length !== (b.ml || []).length) errors.push(`les.${id}.ml: tamanho diferente (${NAME})`);
    if ((a.goals || []).length !== (b.goals || []).length) errors.push(`les.${id}.goals: tamanho diferente (${NAME})`);
    for (const ex of ['exam', 'examD', 'examS']) {
      if (!!a[ex] !== !!b[ex]) errors.push(`les.${id}.${ex}: só em um idioma (${NAME})`);
      if (a[ex] && b[ex] && (a[ex].t.length !== b[ex].t.length || (a[ex].c || []).length !== (b[ex].c || []).length)) errors.push(`les.${id}.${ex}: itens diferentes (${NAME})`);
      if (sameCmds && a[ex] && b[ex] && JSON.stringify(a[ex].c || []) !== JSON.stringify(b[ex].c || [])) errors.push(`les.${id}.${ex}.c: comandos diferentes de EN (${NAME})`);
    }
    a.steps.forEach((s, i) => {
      const t = b.steps[i]; if (!t) return;
      const fa = keys(s).filter(k => s[k] != null), fb = keys(t).filter(k => t[k] != null);
      if (fa.join() !== fb.join()) errors.push(`les.${id}[${i + 1}]: campos ${NAME}=${fa} EN=${fb}`);
      if ((s.p || []).length !== (t.p || []).length) errors.push(`les.${id}[${i + 1}].p: parágrafos ${s.p.length}×${t.p.length} (${NAME})`);
      if ((s.m || []).length !== (t.m || []).length) errors.push(`les.${id}[${i + 1}].m: métricas diferentes (${NAME})`);
      if ((s.chg || []).length !== (t.chg || []).length) errors.push(`les.${id}[${i + 1}].chg: mudanças diferentes (${NAME})`);
    });
    const ca = (x.cap || {})[id], cb = (en.cap || {})[id];
    if ((ca || []).length !== (cb || []).length) errors.push(`cap.${id}: legendas ${ca?.length}×${cb?.length} (${NAME})`);
  }
  return lessons;
}

const lessons = check('pt', 'PT', false);
check('es', 'ES', true);

const total = lessons.reduce((n, id) => n + (en.les[id]?.steps.length || 0), 0);
if (errors.length) { console.error(`✗ Paridade PT/EN/ES: ${errors.length} problema(s)\n  ` + errors.join('\n  ')); process.exit(1); }
console.log(`✓ Paridade PT/EN/ES: ${lessons.length} lições, ${total} passos em cada idioma`);
