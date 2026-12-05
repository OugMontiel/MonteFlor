<script setup>
import IconoMm from "./base/IconoMm.vue";

defineProps({
  fila: {type: Object, required: true},
});
</script>

<template>
  <div class="flex items-center gap-3 rounded-[18px] border border-(--p-mm-line) bg-(--p-mm-surface) px-4 py-3.5 shadow-(--p-mm-shadow-sm)">
    <span class="grid size-8 shrink-0 place-items-center rounded-[10px] text-white" :style="{background: fila.fondo}">
      <IconoMm :nombre="fila.icono" :tamano="16" />
    </span>
    <div class="min-w-0 grow">
      <b class="text-[13px]">{{ fila.titulo }}</b>
      <div class="text-xs text-(--p-mm-ink-muted)">{{ fila.detalle }}</div>
    </div>
    <b class="text-[13px] tabular-nums" :style="{color: fila.color}">{{ fila.valor }}</b>
  </div>
</template>
