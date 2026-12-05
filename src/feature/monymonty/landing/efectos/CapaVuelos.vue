<script setup>
import {nextTick, onBeforeUnmount, ref, watch} from "vue";
import Tag from "primevue/tag";

import {useVueloCarrito} from "../composables/useVueloCarrito.js";
import {trayectoriaVuelo} from "../logic/efectos.js";
import {TIEMPOS} from "../landingConstants.js";

const ficha = ref(null);
const animacion = ref(null);
const {vuelo, aterrizar, limpiar} = useVueloCarrito();

watch(vuelo, (actual) => {
  volar(actual).catch(aterrizar);
});

async function volar(actual) {
  if (!actual) return;
  await nextTick();
  if (!ficha.value) return;
  animacion.value = ficha.value.animate(trayectoriaVuelo(actual), {
    duration: TIEMPOS.vueloCarrito,
    easing: "cubic-bezier(0.65, 0, 0.35, 1)",
    fill: "forwards",
  });
  animacion.value.onfinish = aterrizar;
}

onBeforeUnmount(() => {
  animacion.value?.cancel();
  limpiar();
});
</script>

<template>
  <Teleport to="body">
    <div v-if="vuelo" :key="vuelo.id" ref="ficha" class="pointer-events-none fixed top-0 left-0 z-[70]" aria-hidden="true">
      <Tag
        :value="vuelo.etiqueta"
        rounded
        class="shadow-lg"
        :style="{background: 'var(--p-mm-brand-strong)', color: 'var(--p-mm-on-brand)'}"
      />
    </div>
  </Teleport>
</template>
