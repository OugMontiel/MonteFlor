<script setup>
import {computed, onBeforeUnmount, ref} from "vue";
import Avatar from "primevue/avatar";
import Button from "primevue/button";
import Tag from "primevue/tag";

import HaloDecorativo from "./base/HaloDecorativo.vue";
import IconoMm from "./base/IconoMm.vue";
import {ASISTENTE_IA, MARCA, TIEMPOS} from "../landingConstants.js";

const seleccion = ref(0);
const pensando = ref(false);
const temporizador = ref(null);

const consulta = computed(() => ASISTENTE_IA.consultas[seleccion.value]);

function terminarDePensar() {
  pensando.value = false;
}

function preguntar(posicion) {
  clearTimeout(temporizador.value);
  seleccion.value = posicion;
  pensando.value = true;
  temporizador.value = setTimeout(terminarDePensar, TIEMPOS.pensandoIa);
}

onBeforeUnmount(() => {
  clearTimeout(temporizador.value);
});
</script>

<template>
  <section id="ia" class="mx-auto max-w-[1200px] scroll-mt-20 px-4 pt-6 pb-12 md:px-6 md:pb-[72px]">
    <div class="relative flex flex-wrap items-center gap-12 overflow-hidden rounded-[32px] bg-(--p-mm-night) p-8 text-[#f4f1ec] md:p-14">
      <HaloDecorativo color="var(--p-mm-ai)" :tamano="360" :opacidad="0.6" class="-bottom-[120px] -left-[100px]" />
      <HaloDecorativo color="var(--p-mm-brand)" :tamano="280" :opacidad="0.4" retraso="-6s" class="-top-20 -right-[60px]" />
      <div class="relative flex flex-[1_1_380px] flex-col gap-4">
        <Tag :value="ASISTENTE_IA.etiqueta" rounded class="self-start bg-linear-to-r! from-[#2f2f2f] to-(--p-mm-ai) text-white!" />
        <h2 class="m-0 text-[40px] leading-[46px] font-extrabold tracking-[-0.015em] text-white">
          {{ ASISTENTE_IA.titulo }}
        </h2>
        <p class="m-0 text-[17px] leading-[26px] text-[#b3ada5]">{{ ASISTENTE_IA.descripcion }}</p>
        <ul class="m-0 flex list-none flex-col gap-2 p-0 text-[13px]">
          <li v-for="beneficio in ASISTENTE_IA.beneficios" :key="beneficio.texto" class="flex items-center gap-2">
            <span class="text-[#ff9b73]">
              <IconoMm :nombre="beneficio.icono" :tamano="18" />
            </span>
            {{ beneficio.texto }}
          </li>
        </ul>
        <span class="text-xs text-[#b3ada5]">{{ ASISTENTE_IA.nota }}</span>
      </div>

      <div class="relative flex min-h-[300px] flex-[1_1_380px] flex-col gap-2.5 rounded-3xl border border-white/12 bg-white/6 p-5">
        <div class="mb-1 flex items-center gap-2">
          <Avatar :image="MARCA.isotipo" shape="circle" class="bg-white!" />
          <b class="text-[13px]">{{ ASISTENTE_IA.remitente }}</b>
          <span class="text-xs text-[#b3ada5]">{{ ASISTENTE_IA.rol }}</span>
        </div>
        <div
          :key="seleccion"
          class="max-w-[85%] px-3.5 py-2.5 text-sm leading-5 self-end rounded-2xl rounded-br-sm bg-[#c9441a] text-white animate-enter fade-in-0 slide-in-from-b-3 animate-duration-450 animate-ease-out animate-fill-both motion-reduce:animate-none"
        >
          {{ consulta.pregunta }}
        </div>
        <div
          v-if="pensando"
          class="max-w-[85%] px-3.5 py-2.5 text-sm leading-5 self-start rounded-2xl rounded-bl-sm bg-white/10 text-white"
          role="status"
        >
          <span class="inline-flex gap-1">
            <i class="size-1.5 animate-bounce rounded-full bg-[#8a847c] motion-reduce:animate-none" />
            <i class="size-1.5 animate-bounce rounded-full bg-[#8a847c] animate-delay-150 motion-reduce:animate-none" />
            <i class="size-1.5 animate-bounce rounded-full bg-[#8a847c] animate-delay-300 motion-reduce:animate-none" />
          </span>
        </div>
        <div
          v-else
          class="max-w-[90%] self-start rounded-2xl rounded-bl-sm bg-white/10 px-3.5 py-2.5 text-sm leading-5 text-white animate-enter fade-in-0 slide-in-from-b-3 animate-duration-450 animate-ease-out animate-fill-both motion-reduce:animate-none"
          aria-live="polite"
        >
          <Tag :value="consulta.veredicto" :severity="consulta.severidad" rounded class="mb-1.5" />
          <br />
          {{ consulta.respuesta }}
        </div>
        <span class="grow" />
        <div class="flex flex-wrap gap-1.5">
          <Button
            v-for="(opcion, posicion) in ASISTENTE_IA.consultas"
            :key="opcion.atajo"
            :label="opcion.atajo"
            size="small"
            rounded
            outlined
            class="border-white/20! text-white!"
            :class="{'bg-white/18!': posicion === seleccion}"
            :aria-pressed="posicion === seleccion"
            @click="preguntar(posicion)"
          />
        </div>
      </div>
    </div>
  </section>
</template>
