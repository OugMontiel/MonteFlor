import {onBeforeUnmount, onMounted, ref} from "vue";

import {EFECTOS} from "../landingConstants.js";

// Se activa una sola vez cuando el elemento entra en pantalla.
export function useVisible(elemento) {
  const visible = ref(false);
  let observador = null;

  function alCruzar(entradas) {
    if (!entradas.some((entrada) => entrada.isIntersecting)) return;
    visible.value = true;
    observador.disconnect();
  }

  onMounted(() => {
    if (!elemento.value) return;
    observador = new IntersectionObserver(alCruzar, {threshold: EFECTOS.umbralVisible});
    observador.observe(elemento.value);
  });

  onBeforeUnmount(() => {
    observador?.disconnect();
  });

  return visible;
}
