import {onBeforeUnmount, onMounted, ref} from "vue";

const EVENTOS_MANUALES = ["wheel", "touchmove"];

// Navegación por anclas con smooth scroll + detección de sección activa.
export function useScrollSpy({ids, desplazamiento, bloqueo}) {
  const activa = ref("");
  let bloqueado = false;
  let temporizador = null;

  function liberar() {
    bloqueado = false;
    clearTimeout(temporizador);
  }

  function calcularActiva() {
    if (bloqueado) return;
    const limite = desplazamiento + 1;
    const pasadas = ids.filter((id) => {
      const seccion = document.getElementById(id);
      return seccion && seccion.getBoundingClientRect().top <= limite;
    });
    activa.value = pasadas.at(-1) ?? "";
  }

  function irA(id) {
    const seccion = document.getElementById(id);
    if (!seccion) return;
    activa.value = id;
    bloqueado = true;
    clearTimeout(temporizador);
    temporizador = setTimeout(liberar, bloqueo);
    const destino = seccion.getBoundingClientRect().top + window.scrollY - desplazamiento;
    window.scrollTo({top: destino, behavior: "smooth"});
  }

  onMounted(() => {
    window.addEventListener("scroll", calcularActiva, {passive: true});
    EVENTOS_MANUALES.forEach((evento) => window.addEventListener(evento, liberar, {passive: true}));
    calcularActiva();
  });

  onBeforeUnmount(() => {
    clearTimeout(temporizador);
    window.removeEventListener("scroll", calcularActiva);
    EVENTOS_MANUALES.forEach((evento) => window.removeEventListener(evento, liberar));
  });

  return {activa, irA};
}
