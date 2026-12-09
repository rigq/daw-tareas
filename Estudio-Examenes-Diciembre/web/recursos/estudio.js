// Motor de la web de estudio: progreso, Aprende, Chuleta, Tarjetas, Test, Ejercicios y piezas para los laboratorios.
{
  // ---------- Utilidades ----------
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  // Markdown mínimo para textos de datos: `código`, **negrita** y saltos de línea.
  const mi = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
  const mezclar = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const norm = s => String(s).toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/'/g, '"').replace(/\s+/g, '').trim();

  // ---------- Progreso guardado en el navegador ----------
  const CLAVE = 'estudio-diciembre:v1';
  let datos = {};
  try { datos = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { datos = {}; }
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch { /* sin almacenamiento: se pierde al cerrar */ } };
  const de = m => (datos[m] ??= { temas: {}, cartas: {}, test: { mejor: null, fallos: {} }, ej: {} });

  const idCarta = c => hash(c.a);
  const idPregunta = p => hash(p.q + '|' + (p.c || ''));

  // Resumen de progreso de una materia (lo usan la cabecera y la portada).
  function resumen(m) {
    const D = window.MATERIAS?.[m], G = window.GUIAS?.[m], p = de(m);
    const temas = G ? G.temas.length : 0;
    const cartas = D ? D.tarjetas.length : 0;
    return {
      temas, temasOk: G ? G.temas.filter(t => p.temas[t.id]).length : 0,
      cartas, cartasOk: D ? D.tarjetas.filter(c => p.cartas[idCarta(c)] === 'ok').length : 0,
      preguntas: D ? D.test.length : 0, mejor: p.test.mejor,
      fallos: D ? D.test.filter(q => p.test.fallos[idPregunta(q)]) : [],
      cartasMal: D ? D.tarjetas.filter(c => p.cartas[idCarta(c)] === 'mal') : [],
      ejMal: G ? G.ejercicios.filter(e => e.tipo === 'ejercicio' && p.ej[e.id]?.marca === 'mal') : [],
    };
  }

  // ---------- Piezas para los laboratorios ----------
  // Texto con huecos: [[respuesta|alternativa]]. Lo de fuera se muestra tal cual.
  function rellena(el, plantilla, { titulo = '' } = {}) {
    const respuestas = [];
    const html = esc(plantilla).replace(/\[\[(.+?)\]\]/g, (_, r) => {
      const alts = r.split('|').map(x => x.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
      respuestas.push(alts);
      const ancho = Math.max(4, ...alts.map(a => a.length)) + 1;
      return `<input class="hueco" data-i="${respuestas.length - 1}" size="${ancho}" aria-label="Hueco ${respuestas.length}" autocomplete="off" spellcheck="false">`;
    });
    el.innerHTML = `${titulo ? `<p class="nota">${mi(titulo)}</p>` : ''}<div class="salida rellena">${html}</div>
      <div class="barra" style="margin-top:12px"><button class="prim" data-a="comprobar">Comprobar</button><button data-a="ver">Ver respuestas</button><button data-a="borrar">Borrar</button><span class="crece"></span><span class="nota" data-r></span></div>`;
    const huecos = [...el.querySelectorAll('.hueco')];
    el.addEventListener('click', e => {
      const a = e.target.closest('button')?.dataset.a;
      if (!a) return;
      let ok = 0;
      huecos.forEach(h => {
        const alts = respuestas[h.dataset.i];
        if (a === 'ver') h.value = alts[0];
        if (a === 'borrar') { h.value = ''; h.classList.remove('bien', 'mal'); return; }
        const bien = alts.some(x => norm(x) === norm(h.value));
        h.classList.toggle('bien', bien); h.classList.toggle('mal', !bien);
        if (bien) ok++;
      });
      $('[data-r]', el).textContent = a === 'borrar' ? '' : `${ok} de ${huecos.length} bien`;
    });
  }

  // Clasificador: muestra una situación y eliges entre varias opciones.
  function clasificador(el, { pregunta, opciones, items }) {
    let orden = mezclar(items), i = 0, aciertos = 0, hechas = 0, respondida = false;
    el.innerHTML = `<p class="nota">${mi(pregunta)}</p><div class="clasif"><div class="escena" aria-live="polite"></div><div class="botones"></div><div class="explica" hidden></div>
      <div class="barra" style="margin-top:12px"><button class="prim" data-sig>Siguiente</button><span class="crece"></span><span class="nota" data-r></span></div></div>`;
    const escena = $('.escena', el), botones = $('.botones', el), explica = $('.explica', el);
    botones.innerHTML = opciones.map(o => `<button data-o="${esc(o)}">${esc(o)}</button>`).join('');
    const pinta = () => {
      const [texto] = orden[i];
      escena.innerHTML = mi(texto); explica.hidden = true; respondida = false;
      botones.querySelectorAll('button').forEach(b => { b.className = ''; });
      $('[data-r]', el).textContent = `${aciertos} de ${hechas} · quedan ${orden.length - i}`;
    };
    botones.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || respondida) return;
      const [, resp, porque] = orden[i];
      const validas = [].concat(resp);
      respondida = true; hechas++;
      const bien = validas.includes(b.dataset.o);
      if (bien) aciertos++;
      botones.querySelectorAll('button').forEach(x => { if (validas.includes(x.dataset.o)) x.className = 'bien'; });
      if (!bien) b.className = 'mal';
      explica.hidden = false;
      explica.innerHTML = `<span class="${bien ? 'ok' : 'ko'}">${bien ? 'Correcto' : 'No'}.</span> ${mi(porque || '')}`;
      $('[data-r]', el).textContent = `${aciertos} de ${hechas} · quedan ${orden.length - i - 1}`;
    });
    $('[data-sig]', el).addEventListener('click', () => {
      i++;
      if (i >= orden.length) { escena.innerHTML = `Has terminado: <strong>${aciertos} de ${hechas}</strong>. Vuelve a empezar para repasar.`; orden = mezclar(items); i = -1; aciertos = 0; hechas = 0; return; }
      pinta();
    });
    pinta();
  }

  // Ordenar pasos: pulsa los pasos en el orden correcto.
  function ordenar(el, { pregunta, pasos }) {
    let siguiente = 0, fallos = 0;
    const pinta = () => {
      siguiente = 0; fallos = 0;
      const desorden = mezclar(pasos.map((p, i) => [p, i]));
      el.innerHTML = `<p class="nota">${mi(pregunta)}</p><div class="pasos">${desorden.map(([p, i]) => `<button data-i="${i}">${mi(p)}</button>`).join('')}</div>
        <div class="barra" style="margin-top:12px"><button data-otra>Desordenar otra vez</button><span class="crece"></span><span class="nota" data-r aria-live="polite">Pulsa primero el paso 1</span></div>`;
    };
    el.addEventListener('click', e => {
      if (e.target.closest('[data-otra]')) { pinta(); return; }
      const b = e.target.closest('.pasos button'); if (!b || b.disabled) return;
      const r = $('[data-r]', el);
      if (+b.dataset.i === siguiente) {
        siguiente++; b.disabled = true; b.classList.add('elegido');
        b.innerHTML = `<strong>${siguiente}.</strong> ${b.innerHTML}`;
        r.textContent = siguiente === pasos.length ? `Terminado con ${fallos} fallo${fallos === 1 ? '' : 's'}` : `Bien. Ahora el paso ${siguiente + 1}`;
      } else { fallos++; b.classList.add('mal'); setTimeout(() => b.classList.remove('mal'), 600); r.textContent = `Ese no es el paso ${siguiente + 1}`; }
    });
    pinta();
  }

  window.Estudio = { esc, mi, mezclar, rellena, clasificador, ordenar, resumen, datos: () => datos, de, guardar, idCarta, idPregunta };

  // ---------- Página de asignatura ----------
  const M = document.body.dataset.materia;
  const D = window.MATERIAS?.[M], G = window.GUIAS?.[M];
  if (M && D && G) {
    const P = de(M);
    const VISTAS = ['aprende', 'chuleta', 'tarjetas', 'test', 'ejercicios', 'laboratorio'];
    const marcarTablas = raiz => raiz.querySelectorAll('table').forEach(t => { if (t.rows[0]?.cells.length >= 3) t.classList.add('apila'); });

    const cabecera = () => {
      const r = resumen(M);
      $('#medidas').innerHTML = [
        [`${r.temasOk}/${r.temas}`, 'temas entendidos'],
        [`${r.cartasOk}/${r.cartas}`, 'tarjetas sabidas'],
        [r.mejor == null ? '—' : `${r.mejor} %`, 'mejor test'],
      ].map(([b, s]) => `<div class="medida"><b>${b}</b><span>${s}</span></div>`).join('');
    };

    // Aprende
    const vAprende = $('#v-aprende');
    const pintaAprende = () => {
      vAprende.innerHTML = `<div class="hoja intro"><h2>Qué entra y cómo es el examen</h2>${G.intro}</div>
        <div class="aprende"><nav class="indice" aria-label="Temas">${G.temas.map((t, i) => `<button data-ir="${t.id}" class="${P.temas[t.id] ? 'hecho' : 'pend'}">${i + 1}. ${esc(t.titulo)}</button>`).join('')}</nav>
        <div>${G.temas.map((t, i) => `<article class="hoja tema" id="${t.id}"><h2>${i + 1}. ${esc(t.titulo)}</h2>${t.html}
          <div class="pie"><button class="${P.temas[t.id] ? 'bien' : 'prim'}" data-entendido="${t.id}">${P.temas[t.id] ? 'Entendido (quitar)' : 'Lo he entendido'}</button></div></article>`).join('')}</div></div>`;
      marcarTablas(vAprende);
    };
    vAprende.addEventListener('click', e => {
      const ir = e.target.closest('[data-ir]');
      if (ir) { document.getElementById(ir.dataset.ir)?.scrollIntoView({ behavior: 'smooth' }); return; }
      const b = e.target.closest('[data-entendido]');
      if (!b) return;
      const id = b.dataset.entendido;
      if (P.temas[id]) delete P.temas[id]; else P.temas[id] = true;
      guardar(); cabecera();
      b.className = P.temas[id] ? 'bien' : 'prim';
      b.textContent = P.temas[id] ? 'Entendido (quitar)' : 'Lo he entendido';
      const idx = vAprende.querySelector(`[data-ir="${id}"]`);
      if (idx) idx.className = P.temas[id] ? 'hecho' : 'pend';
    });

    // Chuleta
    const vChuleta = $('#v-chuleta');
    const puedeImprimir = window.self === window.top;
    vChuleta.innerHTML = `<div class="barra no-imprimir"><span class="crece nota">Léela en voz alta, tápala y repítela.</span>${puedeImprimir ? '<button data-imprimir>Imprimir</button>' : ''}</div><div class="hoja"><h2>Chuleta · ${esc(D.nombre)}</h2>${G.chuleta}</div>`;
    vChuleta.addEventListener('click', e => { if (e.target.closest('[data-imprimir]')) { try { window.print(); } catch { /* no permitido */ } } });

    // Tarjetas
    const vTarjetas = $('#v-tarjetas');
    const temasCartas = [...new Set(D.tarjetas.map(c => c.t))];
    let mazo = [], iC = 0, filtro = 'todas';
    const hazMazo = (mezcla = true) => {
      const base = D.tarjetas.filter(c => filtro === 'todas' ? true : filtro === 'repasar' ? P.cartas[idCarta(c)] !== 'ok' : c.t === filtro);
      mazo = mezcla ? mezclar(base) : base; iC = 0;
    };
    const pintaCarta = () => {
      const caja = $('.zona', vTarjetas);
      if (!mazo.length) { caja.innerHTML = `<div class="hoja" style="text-align:center"><h2>No quedan tarjetas aquí</h2><p>Las sabes todas. Elige "Todas" para repasar el mazo entero.</p></div>`; return; }
      const c = mazo[iC], est = P.cartas[idCarta(c)];
      caja.innerHTML = `<div class="tarjeta"><div class="gira" tabindex="0" role="button" aria-label="Girar la tarjeta">
          <div class="cara"><span class="tema-t">${esc(c.t)}${est ? ` · ${est === 'ok' ? 'la sabías' : 'por repasar'}` : ''}</span><div class="txt">${mi(c.a)}</div><span class="gira-ayuda">Pulsa la tarjeta o la barra espaciadora para ver la respuesta</span></div>
          <div class="cara atras"><span class="tema-t">Respuesta</span><div class="txt">${mi(c.b)}</div></div></div></div>
        <div class="mando"><button data-c="ant" aria-label="Anterior">Anterior</button><button class="mal" data-c="mal">No la sé</button><button class="bien" data-c="ok">La sé</button><button data-c="sig" aria-label="Siguiente">Siguiente</button></div>
        <p class="contador">${iC + 1} de ${mazo.length} · sabidas ${resumen(M).cartasOk} de ${D.tarjetas.length}</p>`;
    };
    vTarjetas.innerHTML = `<div class="barra"><label for="filtro-cartas">Mazo</label><select id="filtro-cartas"><option value="todas">Todas</option><option value="repasar">Las que no sé</option>${temasCartas.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}</select><button data-c="mezclar">Mezclar</button><span class="crece"></span><button data-c="reiniciar">Olvidar mi progreso</button></div><div class="zona"></div>`;
    const accionCarta = a => {
      if (a === 'girar') { $('.tarjeta', vTarjetas)?.classList.toggle('vuelta'); return; }
      if (a === 'mezclar') { hazMazo(); pintaCarta(); return; }
      if (a === 'reiniciar') { P.cartas = {}; guardar(); cabecera(); hazMazo(); pintaCarta(); return; }
      if (!mazo.length) return;
      if (a === 'ok' || a === 'mal') {
        P.cartas[idCarta(mazo[iC])] = a; guardar(); cabecera();
        if (a === 'mal' && filtro !== 'repasar') mazo.splice(Math.min(mazo.length, iC + 4), 0, mazo[iC]); // vuelve a salir pronto
        if (a === 'ok' && filtro === 'repasar') { mazo.splice(iC, 1); if (iC >= mazo.length) iC = 0; pintaCarta(); return; }
      }
      if (a === 'ant') iC = (iC - 1 + mazo.length) % mazo.length; else iC = (iC + 1) % mazo.length;
      pintaCarta();
    };
    vTarjetas.addEventListener('click', e => {
      const b = e.target.closest('[data-c]');
      if (b) { accionCarta(b.dataset.c); return; }
      if (e.target.closest('.gira')) accionCarta('girar');
    });
    $('#filtro-cartas').addEventListener('change', e => { filtro = e.target.value; hazMazo(); pintaCarta(); });

    // Test
    const vTest = $('#v-test');
    let tanda = [], iT = 0, aciertosT = 0, falladasT = [], respondida = false;
    vTest.innerHTML = `<div class="barra"><label for="cuantas">Preguntas</label><select id="cuantas"><option value="10">10</option><option value="20" selected>20</option><option value="0">Todas (${D.test.length})</option><option value="fallos">Solo las que fallé</option></select><button class="prim" data-t="empezar">Empezar de nuevo</button></div><div class="hoja zona-test"></div>`;
    const zonaT = $('.zona-test', vTest);
    const empezar = (lista) => {
      const sel = $('#cuantas').value;
      let base = lista || (sel === 'fallos' ? D.test.filter(q => P.test.fallos[idPregunta(q)]) : D.test);
      base = mezclar(base);
      if (!lista && +sel > 0) base = base.slice(0, +sel);
      tanda = base.map(q => ({ q, opciones: mezclar([q.ok, ...q.no]) }));
      iT = 0; aciertosT = 0; falladasT = [];
      if (!tanda.length) { zonaT.innerHTML = `<h2>No tienes preguntas falladas</h2><p>Elige otra cantidad para hacer un test.</p>`; return; }
      pintaPregunta();
    };
    const pintaPregunta = () => {
      const { q, opciones } = tanda[iT];
      respondida = false;
      zonaT.innerHTML = `<div class="pregunta"><p class="nota">Pregunta ${iT + 1} de ${tanda.length} · ${aciertosT} bien</p><div class="progreso"><i style="width:${(iT / tanda.length) * 100}%"></i></div>
        <p class="enun">${mi(q.q)}</p>${q.c ? `<pre class="codigo"><code>${esc(q.c)}</code></pre>` : ''}
        <div class="opciones">${opciones.map((o, k) => `<button data-k="${k}"><strong>${'ABCD'[k] || k + 1}.</strong> ${mi(o)}</button>`).join('')}</div>
        <div class="explica" hidden aria-live="polite"></div>
        <div class="barra" style="margin-top:14px"><span class="crece nota">Teclas 1-4 para responder, Intro para seguir</span><button class="prim" data-t="sig" hidden>Siguiente</button></div></div>`;
    };
    const responder = k => {
      if (respondida || !tanda[iT]) return;
      const { q, opciones } = tanda[iT];
      respondida = true;
      const bien = opciones[k] === q.ok, id = idPregunta(q);
      if (bien) { aciertosT++; delete P.test.fallos[id]; } else { falladasT.push(q); P.test.fallos[id] = true; }
      guardar();
      zonaT.querySelectorAll('.opciones button').forEach((b, j) => { b.disabled = true; if (opciones[j] === q.ok) b.classList.add('correcta'); else if (j === k) b.classList.add('fallada'); });
      const ex = $('.explica', zonaT); ex.hidden = false;
      ex.innerHTML = `<span class="${bien ? 'ok' : 'ko'}">${bien ? 'Correcto.' : `Incorrecto. Era: ${mi(q.ok)}.`}</span> ${mi(q.e || '')}`;
      const sig = $('[data-t="sig"]', zonaT); sig.hidden = false; sig.textContent = iT + 1 < tanda.length ? 'Siguiente' : 'Ver resultado'; sig.focus();
    };
    const final = () => {
      const pct = Math.round((aciertosT / tanda.length) * 100);
      if (tanda.length >= 10 && (P.test.mejor == null || pct > P.test.mejor)) P.test.mejor = pct;
      guardar(); cabecera();
      zonaT.innerHTML = `<div class="resultado"><p class="nota">Resultado</p><div class="nota-grande">${(aciertosT / tanda.length * 10).toFixed(1).replace('.', ',')}</div>
        <p>${aciertosT} de ${tanda.length} bien (${pct} %)${tanda.length < 10 ? ' · los test de menos de 10 preguntas no cuentan como mejor nota' : ''}</p>
        <div class="barra" style="justify-content:center">${falladasT.length ? '<button class="prim" data-t="repetir">Repetir las falladas</button>' : ''}<button data-t="empezar">Otro test</button></div>
        ${falladasT.length ? `<ol class="falladas">${falladasT.map(q => `<li>${mi(q.q)}${q.c ? `<pre class="codigo"><code>${esc(q.c)}</code></pre>` : ' '}<span class="ok">${mi(q.ok)}</span>. ${mi(q.e || '')}</li>`).join('')}</ol>` : '<p class="ok">Sin fallos.</p>'}</div>`;
    };
    vTest.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.k != null) responder(+b.dataset.k);
      else if (b.dataset.t === 'sig') { iT++; if (iT < tanda.length) pintaPregunta(); else final(); }
      else if (b.dataset.t === 'empezar') empezar();
      else if (b.dataset.t === 'repetir') empezar([...falladasT]);
    });

    // Ejercicios
    const vEj = $('#v-ejercicios');
    let grupo = null;
    vEj.innerHTML = `<p class="nota">Hazlos primero en papel. Aquí puedes apuntar tu respuesta (se guarda sola) y después ver la solución.</p>` + G.ejercicios.map(e => {
      let cab = '';
      if (e.grupo && e.grupo !== grupo) { grupo = e.grupo; cab = `<h2 class="grupo-t">${esc(e.grupo)}</h2>`; }
      if (e.tipo === 'nota') return cab + `<div class="nota">${e.html}</div>`;
      const st = P.ej[e.id] || {};
      return cab + `<article class="hoja ej ${st.marca ? `marcado-${st.marca}` : ''}" data-ej="${esc(e.id)}"><h3><span class="num">${esc(e.id)}</span><span>${esc(e.titulo || 'Ejercicio ' + e.id)}</span></h3>${e.html}
        <label class="nota" for="r-${esc(e.id)}">Tu respuesta</label><textarea id="r-${esc(e.id)}" spellcheck="false">${esc(st.txt || '')}</textarea>
        <div class="acciones"><button class="prim" data-e="sol">${e.solucion ? 'Ver solución' : 'Sin solución'}</button><button class="bien" data-e="bien">Me salió bien</button><button class="mal" data-e="mal">Tengo que repasarlo</button><span class="nota" data-estado>${st.marca === 'bien' ? 'Marcado: bien' : st.marca === 'mal' ? 'Marcado: repasar' : ''}</span></div>
        <div class="sol" hidden>${e.solucion || '<p>Este no tiene solución: es tu práctica. Compárala con el ejercicio M.</p>'}</div></article>`;
    }).join('');
    marcarTablas(vEj);
    vEj.addEventListener('click', e => {
      const b = e.target.closest('[data-e]'); if (!b) return;
      const art = b.closest('[data-ej]'), id = art.dataset.ej;
      if (b.dataset.e === 'sol') { const s = $('.sol', art); s.hidden = !s.hidden; b.textContent = s.hidden ? 'Ver solución' : 'Ocultar solución'; return; }
      const st = (P.ej[id] ??= {});
      st.marca = st.marca === b.dataset.e ? undefined : b.dataset.e;
      guardar();
      art.classList.remove('marcado-bien', 'marcado-mal'); if (st.marca) art.classList.add(`marcado-${st.marca}`);
      $('[data-estado]', art).textContent = st.marca === 'bien' ? 'Marcado: bien' : st.marca === 'mal' ? 'Marcado: repasar' : '';
    });
    let pausa;
    vEj.addEventListener('input', e => {
      const art = e.target.closest('[data-ej]'); if (!art || e.target.tagName !== 'TEXTAREA') return;
      (P.ej[art.dataset.ej] ??= {}).txt = e.target.value;
      clearTimeout(pausa); pausa = setTimeout(guardar, 400);
    });

    // Laboratorio
    const vLab = $('#v-laboratorio');
    try { D.lab(vLab, window.Estudio); } catch (err) { vLab.innerHTML = `<p class="ko">No se pudo cargar el laboratorio: ${esc(err.message)}</p>`; }

    // Navegación por pestañas (#aprende, #test…)
    const mostrar = () => {
      const v = VISTAS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'aprende';
      VISTAS.forEach(x => { $(`#v-${x}`).hidden = x !== v; });
      document.querySelectorAll('.vistas a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === `#${v}` ? 'true' : 'false'));
      if (v === 'tarjetas' && !mazo.length) { hazMazo(); pintaCarta(); }
      if (v === 'test' && !tanda.length) empezar();
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', mostrar);
    document.addEventListener('keydown', e => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      const v = location.hash.slice(1);
      if (v === 'tarjetas') {
        if (e.key === ' ') { e.preventDefault(); accionCarta('girar'); }
        else if (e.key === 'ArrowRight') accionCarta('sig');
        else if (e.key === 'ArrowLeft') accionCarta('ant');
      } else if (v === 'test') {
        if (/^[1-4]$/.test(e.key)) responder(+e.key - 1);
        else if (e.key === 'Enter' && respondida) { e.preventDefault(); $('[data-t="sig"]', zonaT)?.click(); }
      }
    });
    pintaAprende(); cabecera(); mostrar();
  }
}
