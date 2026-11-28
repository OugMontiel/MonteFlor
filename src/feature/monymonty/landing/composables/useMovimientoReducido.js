import {onBeforeUnmount, onMounted, ref} from "vue";

const CONSULTA = "(prefers-reduced-motion: reduce)";

// Refleja la preferencia "Reducir animaciones" del sistema.
export function useMovimientoReducido() {
  const reducido = ref(false);
  let consulta = null;

  function actualizar() {
    reducido.value = consulta.matches;
  }

  onMounted(() => {
    consulta = window.matchMedia(CONSULTA);
    actualizar();
    consulta.addEventListener("change", actualizar);
  });

  onBeforeUnmount(() => {
    consulta?.removeEventListener("change", actualizar);
  });

  return reducido;
}
