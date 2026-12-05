<script setup>
import SobreTitulo from "./SobreTitulo.vue";
import TextoDividido from "../../efectos/TextoDividido.vue";

defineProps({
  sobretitulo: {type: String, required: true},
  titulo: {type: String, required: true},
  descripcion: {type: String, default: ""},
});
</script>

<template>
  <div class="mb-10 flex flex-col items-center gap-2.5 text-center">
    <SobreTitulo>{{ sobretitulo }}</SobreTitulo>
    <TextoDividido etiqueta="h2" :texto="titulo" class="m-0 max-w-[680px] text-[28px] leading-[34px] font-extrabold tracking-[-0.015em]" />
    <p v-if="descripcion" class="m-0 max-w-[560px] text-(--p-mm-ink-muted)">
      {{ descripcion }}
    </p>
    <slot />
  </div>
</template>
