<script setup>
import IconoMm from "@/feature/monymonty/landing/components/base/IconoMm.vue";
import {MARCA} from "../homeConstants.js";
</script>

<template>
  <span class="flex items-center gap-2 text-(--p-mm-ink)">
    <span class="grid size-9 place-items-center rounded-xl bg-(--p-mm-brand-tint) text-(--p-mm-brand-ink)">
      <IconoMm :nombre="MARCA.icono" :tamano="22" />
    </span>
    <b class="text-xl font-extrabold tracking-[-0.01em]">{{ MARCA.nombre }}</b>
  </span>
</template>
