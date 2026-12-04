// Genera web/datos/guias.js a partir de las guías en Markdown de la carpeta superior.
// Uso: node web/construir.mjs   (desde Estudio-Examenes-Diciembre o desde cualquier sitio)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const GUIAS = {
  dwec: { archivo: '1-DWEC-JavaScript.md', omitir: /^Test/ },
  diw: { archivo: '2-DIW-Diseno-Interfaces.md' },
  despliegue: { archivo: '3-Despliegue.md' },
  ciber: { archivo: '4-Ciberseguridad.md' },
};

// ---------- Markdown → HTML (lo justo para estas guías) ----------
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inline(s) {
  const codigos = [];
  s = s.replace(/\\\|/g, '|');
  s = s.replace(/`([^`]+)`/g, (_, c) => { codigos.push(c); return `\u0000${codigos.length - 1}\u0000`; });
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => /^https?:/.test(u)
    ? `<a href="${u}" target="_blank" rel="noopener">${t}</a>` : t);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s.,;:)!?]|$)/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codigos[i])}</code>`);
}

const LISTA = /^(\s*)([-*]|\d+\.)\s+(.*)$/;
const sangria = l => l.match(/^\s*/)[0].length;

export function bloques(texto) {
  const L = texto.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    if (/^\s*```/.test(l)) {
      const ind = sangria(l), lang = l.trim().slice(3).trim();
      const cod = [];
      i++;
      while (i < L.length && !/^\s*```\s*$/.test(L[i])) { cod.push(L[i].slice(Math.min(ind, sangria(L[i])))); i++; }
      i++;
      out.push(`<pre class="codigo"${lang ? ` data-lang="${esc(lang)}"` : ''}><code>${esc(cod.join('\n'))}</code></pre>`);
      continue;
    }
    const h = l.match(/^(#{1,6})\s+(.*)$/);
    if (h) { const n = Math.min(h[1].length + 1, 6); out.push(`<h${n}>${inline(h[2])}</h${n}>`); i++; continue; }
    if (/^---+\s*$/.test(l)) { out.push('<hr>'); i++; continue; }
    if (/^\s*\|/.test(l)) {
      const filas = [];
      while (i < L.length && /^\s*\|/.test(L[i])) { filas.push(L[i].trim()); i++; }
      const celdas = f => f.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim());
      const cab = celdas(filas[0]);
      const cuerpo = filas.slice(2).map(celdas);
      out.push(`<div class="tabla"><table><thead><tr>${cab.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${cuerpo.map(f => `<tr>${f.map((c, k) => `<td data-l="${esc((cab[k] || '').replace(/[*`]/g, ''))}">${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^>\s?/.test(l)) {
      const q = [];
      while (i < L.length && /^>\s?/.test(L[i])) { q.push(L[i].replace(/^>\s?/, '')); i++; }
      out.push(`<blockquote>${bloques(q.join('\n'))}</blockquote>`);
      continue;
    }
    const m = l.match(LISTA);
    if (m) {
      const base = m[1].length, ordenada = /\d/.test(m[2]);
      const items = [];
      let inicio = ordenada ? parseInt(m[2], 10) : 1;
      while (i < L.length) {
        const mm = L[i].match(LISTA);
        if (mm && mm[1].length === base && /\d/.test(mm[2]) === ordenada) {
          const cuerpo = [mm[3]];
          const dentro = base + mm[2].length + 1;
          i++;
          while (i < L.length) {
            const s = L[i];
            if (!s.trim()) {
              const sig = L.slice(i + 1).find(x => x.trim());
              if (sig !== undefined && sangria(sig) > base) { cuerpo.push(''); i++; continue; }
              break;
            }
            if (sangria(s) <= base) break;
            cuerpo.push(s.slice(Math.min(dentro, sangria(s))));
            i++;
          }
          items.push(cuerpo.join('\n'));
          while (i < L.length && !L[i].trim()) {
            const sig = L.slice(i).find(x => x.trim());
            const ms = sig && sig.match(LISTA);
            if (ms && ms[1].length === base) i++; else break;
          }
        } else break;
      }
      const li = items.map(t => {
        const html = bloques(t);
        return `<li>${html.startsWith('<p>') && !html.slice(3).includes('<p>') ? html.slice(3, -4) : html}</li>`;
      }).join('');
      out.push(ordenada ? `<ol${inicio !== 1 ? ` start="${inicio}"` : ''}>${li}</ol>` : `<ul>${li}</ul>`);
      continue;
    }
    const p = [];
    while (i < L.length && L[i].trim() && !/^(\s*```|#{1,6}\s|\s*\||>|---+\s*$)/.test(L[i]) && !(p.length && LISTA.test(L[i]))) { p.push(L[i].trim()); i++; }
    out.push(`<p>${inline(p.join(' '))}</p>`);
  }
  return out.join('\n');
}

// ---------- Secciones de una guía ----------
function secciones(md) {
  const res = {};
  let actual = null;
  for (const l of md.replace(/\r/g, '').split('\n')) {
    const h = l.match(/^## (.*)$/);
    if (h) { actual = h[1].trim(); res[actual] = []; continue; }
    if (actual) res[actual].push(l);
  }
  for (const k in res) res[k] = res[k].join('\n').replace(/\n---\s*\n*$/, '\n').trim();
  return res;
}
const buscar = (sec, prefijo) => Object.keys(sec).find(k => k.startsWith(prefijo));

function temas(texto) {
  const lista = [];
  let t = null;
  for (const l of texto.split('\n')) {
    const h = l.match(/^### (.*)$/);
    if (h) { t = { titulo: h[1].trim(), md: [] }; lista.push(t); continue; }
    if (t) t.md.push(l);
  }
  return lista.map((x, i) => ({ id: `t${i + 1}`, titulo: x.titulo.replace(/^\d+\.\s*/, ''), html: bloques(x.md.join('\n')) }));
}

// Parte una sección de ejercicios o soluciones en unidades con clave (número o letra).
function unidades(texto) {
  const res = [];
  let grupo = '', u = null;
  const cerrar = () => { if (u) { res.push(u); u = null; } };
  for (const l of texto.split('\n')) {
    let m;
    if ((m = l.match(/^### ([A-Z]) · (.*)$/))) { cerrar(); grupo = ""; u = { grupo, clave: m[1], titulo: m[2].trim(), md: [] }; continue; }
    if ((m = l.match(/^### (.*)$/))) { cerrar(); grupo = m[1].trim(); u = { grupo, clave: null, titulo: '', md: [] }; continue; }
    if ((m = l.match(/^(\d+)\.\s+(.*)$/)) && !(u && /^[A-Z]$/.test(u.clave || ''))) { cerrar(); u = { grupo, clave: m[1], titulo: '', md: [m[2]] }; continue; }
    if ((m = l.match(/^\*\*([A-Z]) · ([^*]+?)\.?\*\*\s*(.*)$/))) { cerrar(); u = { grupo, clave: m[1], titulo: m[2].trim(), md: m[3] ? [m[3]] : [] }; continue; }
    if (/^---+\s*$/.test(l)) { cerrar(); continue; }
    if (!u) u = { grupo, clave: null, titulo: '', md: [] };
    u.md.push(/^\d/.test(u.clave || '') ? l.replace(/^ {1,4}/, '') : l);
  }
  cerrar();
  return res.filter(x => x.md.join('').trim() || x.clave);
}

function ejercicios(textoEj, textoSol, omitir) {
  const ej = unidades(textoEj).filter(u => !(omitir && omitir.test(u.grupo)));
  const sol = unidades(textoSol).filter(u => !(omitir && omitir.test(u.grupo)));
  const lista = [];
  for (const u of ej) {
    if (!u.clave) { lista.push({ tipo: 'nota', grupo: u.grupo, html: bloques(u.md.join('\n')) }); continue; }
    const s = sol.filter(x => x.clave === u.clave);
    lista.push({
      tipo: 'ejercicio', id: u.clave, grupo: u.grupo, titulo: u.titulo, html: bloques(u.md.join('\n')),
      solucion: s.map(x => (x.titulo ? `<h4>${inline(x.titulo)}</h4>` : '') + bloques(x.md.join('\n'))).join('\n'),
    });
  }
  return lista;
}

const salida = {};
for (const [id, g] of Object.entries(GUIAS)) {
  const md = readFileSync(join(aqui, '..', g.archivo), 'utf8');
  const sec = secciones(md);
  salida[id] = {
    intro: bloques(sec[buscar(sec, 'Qué entra')] || ''),
    temas: temas(sec[buscar(sec, 'Explicado')] || ''),
    chuleta: bloques(sec[buscar(sec, 'Chuleta')] || ''),
    ejercicios: ejercicios(sec[buscar(sec, 'Ejercicios')] || '', sec[buscar(sec, 'Soluciones')] || '', g.omitir),
  };
}
mkdirSync(join(aqui, 'datos'), { recursive: true });
writeFileSync(join(aqui, 'datos', 'guias.js'),
  `// Generado por construir.mjs a partir de las guías en Markdown. No lo edites a mano.\nwindow.GUIAS = ${JSON.stringify(salida, null, 1)};\n`);
for (const [id, g] of Object.entries(salida)) {
  const sinSol = g.ejercicios.filter(e => e.tipo === 'ejercicio' && !e.solucion).map(e => e.id);
  console.log(`${id}: ${g.temas.length} temas, ${g.ejercicios.filter(e => e.tipo === 'ejercicio').length} ejercicios${sinSol.length ? ` (sin solución: ${sinSol.join(', ')})` : ''}`);
}
