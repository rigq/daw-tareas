// Touny · JavaScript mínimo
// La maquetación es CSS Grid; aquí solo hay comportamiento:
// contador de la cesta, filtros y cambio de vista del catálogo, y precio de la ficha.

document.addEventListener('DOMContentLoaded', () => {
  iniciarCesta();
  iniciarCatalogo();
  iniciarFicha();
});

/* ---------- Cesta (solo visual, se guarda en localStorage) ---------- */

const CLAVE_CESTA = 'touny-cesta';

function leerCesta() {
  return Number(localStorage.getItem(CLAVE_CESTA)) || 0;
}

function pintarCesta() {
  const total = leerCesta();
  document.querySelectorAll('[data-cesta]').forEach((el) => {
    el.textContent = total;
    el.parentElement.setAttribute('aria-label', `Cesta, ${total} ${total === 1 ? 'producto' : 'productos'}`);
  });
}

function anadirACesta(cantidad, boton) {
  localStorage.setItem(CLAVE_CESTA, leerCesta() + cantidad);
  pintarCesta();

  // Confirmación visible en el propio botón, con el mismo verbo que la acción
  const textoOriginal = boton.dataset.textoOriginal || boton.textContent;
  boton.dataset.textoOriginal = textoOriginal;
  boton.textContent = 'Añadido';
  boton.dataset.estado = 'hecho';
  clearTimeout(boton._temporizador);
  boton._temporizador = setTimeout(() => {
    boton.textContent = textoOriginal;
    delete boton.dataset.estado;
  }, 1800);
}

function iniciarCesta() {
  pintarCesta();

  document.querySelectorAll('button[data-anadir]').forEach((boton) => {
    if (boton.type === 'submit') return; // lo gestiona el formulario de la ficha
    boton.addEventListener('click', () => anadirACesta(1, boton));
  });
}

/* ---------- Catálogo: vista por tueste / por altitud y filtros ---------- */

function iniciarCatalogo() {
  const catalogo = document.querySelector('[data-catalogo]');
  if (!catalogo) return;

  const cafes = [...catalogo.querySelectorAll('.producto')];
  const contador = document.querySelector('[data-contador]');
  const vacio = catalogo.querySelector('[data-vacio]');
  const filtros = { proceso: 'todos', metodo: 'todos' };

  // Cambiar de vista solo cambia un atributo: el CSS recoloca los cafés en la rejilla
  document.querySelectorAll('[data-vista-boton]').forEach((boton) => {
    boton.addEventListener('click', () => {
      catalogo.dataset.vista = boton.dataset.vistaBoton;
      marcarPulsado('[data-vista-boton]', boton);
    });
  });

  document.querySelectorAll('[data-filtro]').forEach((boton) => {
    boton.addEventListener('click', () => {
      filtros[boton.dataset.filtro] = boton.dataset.valor;
      marcarPulsado(`[data-filtro="${boton.dataset.filtro}"]`, boton);
      aplicarFiltros();
    });
  });

  document.querySelector('[data-quitar-filtros]')?.addEventListener('click', () => {
    filtros.proceso = 'todos';
    filtros.metodo = 'todos';
    document.querySelectorAll('[data-filtro]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.valor === 'todos'));
    });
    aplicarFiltros();
  });

  function aplicarFiltros() {
    let visibles = 0;
    cafes.forEach((cafe) => {
      const okProceso = filtros.proceso === 'todos' || cafe.dataset.proceso === filtros.proceso;
      const okMetodo = filtros.metodo === 'todos' || cafe.dataset.metodo.split(' ').includes(filtros.metodo);
      const visible = okProceso && okMetodo;
      cafe.hidden = !visible;
      if (visible) visibles++;
    });
    contador.textContent = `${visibles} ${visibles === 1 ? 'café' : 'cafés'}`;
    vacio.hidden = visibles > 0;
  }
}

function marcarPulsado(selector, activo) {
  document.querySelectorAll(selector).forEach((b) => {
    b.setAttribute('aria-pressed', String(b === activo));
  });
}

/* ---------- Ficha de producto ---------- */

function iniciarFicha() {
  const formulario = document.querySelector('[data-formulario-compra]');
  if (!formulario) return;

  const precio = document.querySelector('[data-precio]');
  const aviso = formulario.querySelector('[data-aviso]');

  formulario.querySelectorAll('input[name="peso"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      precio.textContent = radio.dataset.precioPeso;
    });
  });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const cantidad = Math.max(1, Number(formulario.querySelector('[data-cantidad]').value) || 1);
    const boton = formulario.querySelector('button[type="submit"]');
    anadirACesta(cantidad, boton);

    const peso = formulario.peso.value === '1000' ? '1 kg' : '250 g';
    aviso.textContent = `Añadido a la cesta: ${cantidad} × Huila Las Brisas ${peso}, ${formulario.molienda.value.toLowerCase()}.`;
  });
}
