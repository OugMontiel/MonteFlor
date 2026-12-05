<script setup>
import {computed} from "vue";
import {Icon} from "@iconify/vue";

const props = defineProps({
  nombre: {type: String, required: true},
  tamano: {type: Number, default: 20},
});

const icono = computed(() => `ion:${props.nombre}-outline`);
</script>

<template>
  <Icon :icon="icono" :width="tamano" :height="tamano" class="shrink-0" aria-hidden="true" />
</template>
