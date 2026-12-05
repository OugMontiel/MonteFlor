import {onBeforeUnmount, onMounted, ref} from "vue";

// Índice que avanza solo cada `intervalo` ms sobre `total` elementos.
export function useRotacion({total, intervalo}) {
  const indice = ref(0);
  const automatico = ref(true);
  let temporizador = null;

  function avanzar() {
    if (!automatico.value) return;
    indice.value = (indice.value + 1) % total;
  }

  function elegir(nuevoIndice) {
    automatico.value = false;
    indice.value = nuevoIndice;
  }

  onMounted(() => {
    temporizador = setInterval(avanzar, intervalo);
  });

  onBeforeUnmount(() => {
    clearInterval(temporizador);
  });

  return {indice, elegir};
}
