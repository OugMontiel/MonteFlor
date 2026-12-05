<script setup>
import {computed, ref} from "vue";

import {useVisible} from "../composables/useVisible.js";
import {DIGITOS, dividirValor} from "../logic/efectos.js";

const props = defineProps({
  valor: {type: String, required: true},
});

const raiz = ref(null);
const visible = useVisible(raiz);

const caracteres = computed(() => dividirValor(props.valor));
</script>

<template>
  <span ref="raiz" class="inline-flex tabular-nums" :aria-label="valor">
    <template v-for="item in caracteres" :key="item.clave">
      <span v-if="item.esDigito" class="inline-block h-[1lh] overflow-hidden" aria-hidden="true">
        <span
          class="block transition-transform duration-1400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          :style="{
            transform: `translateY(-${(visible ? item.destino : 0) * 10}%)`,
            transitionDelay: item.retraso,
          }"
        >
          <span v-for="digito in DIGITOS" :key="digito" class="block">{{ digito }}</span>
        </span>
      </span>
      <span v-else aria-hidden="true" class="whitespace-pre">{{ item.caracter }}</span>
    </template>
  </span>
</template>
