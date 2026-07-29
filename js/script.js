/* ============================================
   CARRUSEL
   ============================================ */
const pista = document.getElementById('carruselPista');
const diapositivas = pista.querySelectorAll('.diapositiva');
const contenedorPuntos = document.getElementById('carruselPuntos');
const btnAnterior = document.getElementById('btnAnterior');
const btnSiguiente = document.getElementById('btnSiguiente');

let indiceActual = 0;

// Crear un punto indicador por cada diapositiva
diapositivas.forEach(function (_, i) {
  const punto = document.createElement('button');
  punto.className = 'punto' + (i === 0 ? ' activo' : '');
  punto.setAttribute('aria-label', 'Ir a la imagen ' + (i + 1));
  punto.addEventListener('click', function () { irA(i); });
  contenedorPuntos.appendChild(punto);
});

const puntos = contenedorPuntos.querySelectorAll('.punto');

function irA(indice) {
  indiceActual = (indice + diapositivas.length) % diapositivas.length;
  pista.scrollTo({ left: pista.clientWidth * indiceActual, behavior: 'smooth' });
  actualizarPuntos();
}

function actualizarPuntos() {
  puntos.forEach(function (p, i) {
    p.classList.toggle('activo', i === indiceActual);
  });
}

btnAnterior.addEventListener('click', function () { irA(indiceActual - 1); });
btnSiguiente.addEventListener('click', function () { irA(indiceActual + 1); });

// Sincronizar los puntos cuando se desplaza con el dedo o el mouse
pista.addEventListener('scroll', function () {
  indiceActual = Math.round(pista.scrollLeft / pista.clientWidth);
  actualizarPuntos();
});

// Avance automatico cada 6 segundos (comentar esta linea para desactivarlo)
let temporizador = setInterval(function () { irA(indiceActual + 1); }, 6000);

// Pausar el avance automatico al pasar el mouse sobre el carrusel
pista.parentElement.addEventListener('mouseenter', function () { clearInterval(temporizador); });
pista.parentElement.addEventListener('mouseleave', function () {
  temporizador = setInterval(function () { irA(indiceActual + 1); }, 6000);
});

/* ============================================
   MENU MOVIL
   ============================================ */
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', function () {
  const abierto = nav.classList.toggle('abierto');
  menuBtn.setAttribute('aria-expanded', abierto);
});

// Cerrar el menu al elegir un enlace
nav.querySelectorAll('a').forEach(function (enlace) {
  enlace.addEventListener('click', function () {
    nav.classList.remove('abierto');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});
