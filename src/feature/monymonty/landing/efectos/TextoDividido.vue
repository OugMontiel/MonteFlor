<script setup>
import {computed, ref} from "vue";

import {useVisible} from "../composables/useVisible.js";
import {dividirEnLetras} from "../logic/efectos.js";

const props = defineProps({
  texto: {type: String, required: true},
  etiqueta: {type: String, default: "span"},
  alEntrar: {type: Boolean, default: true},
});

const raiz = ref(null);
const visible = useVisible(raiz);

const activo = computed(() => !props.alEntrar || visible.value);
const palabras = computed(() => dividirEnLetras(props.texto));
</script>

<template>
  <component :is="etiqueta" ref="raiz" :aria-label="texto">
    <template v-for="palabra in palabras" :key="palabra.clave">
      <span class="inline-block whitespace-nowrap" aria-hidden="true">
        <span
          v-for="(item, posicion) in palabra.letras"
          :key="posicion"
          class="inline-block motion-reduce:animate-none motion-reduce:opacity-100"
          :class="
            activo
              ? 'animate-enter fade-in-0 zoom-in-75 slide-in-from-b-6 animate-duration-600 animate-ease-out animate-fill-both'
              : 'opacity-0'
          "
          :style="{animationDelay: item.retraso}"
          >{{ item.letra }}</span
        >
      </span>
      {{ " " }}
    </template>
  </component>
</template>
