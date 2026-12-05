import {ref} from "vue";

import {TIEMPOS} from "../landingConstants.js";

// Estado compartido del efecto "fly to cart": el plan elegido vuela
// hasta el botón "Crear cuenta" del header antes de ir al registro.
const destino = ref(null);
const vuelo = ref(null);
const rebotando = ref(false);

let siguienteId = 0;
let temporizadorRebote = null;

function centroDe(elemento) {
  const caja = elemento.getBoundingClientRect();
  return {x: caja.left + caja.width / 2, y: caja.top + caja.height / 2};
}

function rebotarDestino() {
  rebotando.value = true;
  clearTimeout(temporizadorRebote);
  temporizadorRebote = setTimeout(() => {
    rebotando.value = false;
  }, TIEMPOS.reboteCarrito);
}

export function useVueloCarrito() {
  function registrarDestino(elemento) {
    destino.value = elemento;
  }

  // Devuelve una promesa que se resuelve cuando la ficha aterriza.
  function lanzar({origen, etiqueta}) {
    if (!destino.value || !origen) return Promise.resolve();
    siguienteId += 1;
    return new Promise((resolver) => {
      vuelo.value = {
        id: siguienteId,
        etiqueta,
        desde: centroDe(origen),
        hasta: centroDe(destino.value),
        alAterrizar: resolver,
      };
    });
  }

  function aterrizar() {
    const actual = vuelo.value;
    vuelo.value = null;
    rebotarDestino();
    actual?.alAterrizar();
  }

  function limpiar() {
    clearTimeout(temporizadorRebote);
  }

  return {vuelo, rebotando, registrarDestino, lanzar, aterrizar, limpiar};
}
