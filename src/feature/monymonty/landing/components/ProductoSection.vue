<script setup>
import {computed, reactive, ref} from "vue";
import Card from "primevue/card";
import Tag from "primevue/tag";

import EncabezadoSeccion from "./base/EncabezadoSeccion.vue";
import HaloDecorativo from "./base/HaloDecorativo.vue";
import IconoMm from "./base/IconoMm.vue";
import FilaMovimiento from "./FilaMovimiento.vue";
import VistaPreviaCursor from "../efectos/VistaPreviaCursor.vue";
import {useRotacion} from "../composables/useRotacion.js";
import {CARD_DT, PRODUCTO, TIEMPOS} from "../landingConstants.js";

const {indice, elegir} = useRotacion({total: PRODUCTO.funciones.length, intervalo: TIEMPOS.rotacionProducto});
const cursor = reactive({x: 0, y: 0});
const enHover = ref(null);

const actual = computed(() => PRODUCTO.funciones[indice.value]);
const previa = computed(() => PRODUCTO.funciones[enHover.value ?? indice.value]);

function moverCursor(evento) {
  cursor.x = evento.clientX;
  cursor.y = evento.clientY;
}

function salirDeLista() {
  enHover.value = null;
}
</script>

<template>
  <section id="producto" class="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-12 md:px-6 md:py-[72px]">
    <EncabezadoSeccion :sobretitulo="PRODUCTO.sobretitulo" :titulo="PRODUCTO.titulo" :descripcion="PRODUCTO.ayuda" />
    <div class="grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div class="flex flex-col gap-2" @pointermove="moverCursor" @pointerleave="salirDeLista">
        <button
          v-for="(funcion, posicion) in PRODUCTO.funciones"
          :key="funcion.titulo"
          type="button"
          class="relative flex w-full cursor-pointer items-start gap-3.5 overflow-hidden rounded-[18px] border p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--p-mm-brand-strong)"
          :class="
            posicion === indice
              ? 'border-(--p-mm-line) bg-(--p-mm-surface) shadow-(--p-mm-shadow-sm)'
              : 'border-transparent bg-transparent hover:bg-(--p-mm-surface)/60'
          "
          :aria-pressed="posicion === indice"
          @click="elegir(posicion)"
          @pointerenter="enHover = posicion"
        >
          <span class="grid size-11 shrink-0 place-items-center rounded-xl" :style="{background: funcion.fondo, color: funcion.color}">
            <IconoMm :nombre="funcion.icono" />
          </span>
          <span>
            <b class="text-[17px]">{{ funcion.titulo }}</b>
            <span class="mt-0.5 block text-[13px] text-(--p-mm-ink-muted)">{{ funcion.resumen }}</span>
          </span>
          <i
            v-if="posicion === indice"
            :key="`barra-${indice}`"
            class="absolute bottom-0 left-0 h-[3px] w-full animate-width bg-(--p-mm-brand) animate-duration-5000 animate-ease-linear animate-fill-both motion-reduce:animate-none"
          />
        </button>
      </div>

      <Card :dt="CARD_DT.panel" class="relative min-h-[380px] overflow-hidden">
        <template #content>
          <HaloDecorativo :color="actual.halo" :tamano="260" class="-top-[60px] -right-[60px]" />
          <div
            :key="actual.titulo"
            class="relative flex animate-enter flex-col gap-3 fade-in-0 slide-in-from-b-5 animate-duration-550 animate-ease-out animate-fill-both motion-reduce:animate-none"
          >
            <Tag :value="actual.insignia" severity="secondary" rounded class="self-start" />
            <h3 class="m-0 text-xl leading-7 font-bold">{{ actual.encabezado }}</h3>
            <div class="mt-1.5 flex flex-col gap-2">
              <FilaMovimiento v-for="fila in actual.filas" :key="fila.titulo" :fila="fila" />
            </div>
          </div>
        </template>
      </Card>
    </div>

    <VistaPreviaCursor :visible="enHover !== null" :x="cursor.x" :y="cursor.y">
      <Card :dt="CARD_DT.previa" class="w-[300px]">
        <template #content>
          <div class="flex flex-col gap-2">
            <Tag :value="previa.insignia" rounded class="self-start" :style="{background: previa.fondo, color: previa.color}" />
            <b class="text-[15px]">{{ previa.encabezado }}</b>
            <FilaMovimiento :fila="previa.filas[0]" />
          </div>
        </template>
      </Card>
    </VistaPreviaCursor>
  </section>
</template>
