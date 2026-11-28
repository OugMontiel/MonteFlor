<script setup>
import {ref} from "vue";
import Card from "primevue/card";
import ProgressBar from "primevue/progressbar";
import Tag from "primevue/tag";

import IconoMm from "./base/IconoMm.vue";
import SobreTitulo from "./base/SobreTitulo.vue";
import OdometroNumero from "../efectos/OdometroNumero.vue";
import {useVisible} from "../composables/useVisible.js";
import {CARD_DT, HERO_FLOTANTES, HERO_TABLERO} from "../landingConstants.js";

const grafico = ref(null);
const dibujado = useVisible(grafico);
</script>

<template>
  <div class="relative min-h-[500px]">
    <Card
      :dt="CARD_DT.tablero"
      class="absolute top-[30px] right-[30px] left-5 animate-enter shadow-(--p-mm-shadow-lg) fade-in-0 slide-in-from-b-6 animate-duration-500 animate-delay-150 animate-ease-out animate-fill-both motion-reduce:animate-none"
    >
      <template #content>
        <div class="flex items-start justify-between">
          <div>
            <SobreTitulo>{{ HERO_TABLERO.etiqueta }}</SobreTitulo>
            <OdometroNumero :valor="HERO_TABLERO.saldo" class="mt-1.5 text-[36px] leading-10 font-extrabold tracking-[-0.02em]" />
          </div>
          <Tag severity="success" rounded>
            <IconoMm nombre="arrow-up" :tamano="11" />
            {{ HERO_TABLERO.variacion }}
          </Tag>
        </div>
        <svg ref="grafico" viewBox="0 0 480 150" preserveAspectRatio="none" class="mt-3.5 h-[150px] w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color="var(--p-mm-income)" stop-opacity="0.25" />
              <stop offset="1" stop-color="var(--p-mm-income)" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path fill="url(#hero-area)" :d="HERO_TABLERO.serieIngresos + HERO_TABLERO.cierreArea" />
          <path
            fill="none"
            stroke="var(--p-mm-income)"
            stroke-width="3"
            stroke-linecap="round"
            pathLength="1000"
            stroke-dasharray="1000"
            class="transition-[stroke-dashoffset] delay-300 duration-1100 ease-out motion-reduce:transition-none"
            :stroke-dashoffset="dibujado ? 0 : 1000"
            :d="HERO_TABLERO.serieIngresos"
          />
          <path
            fill="none"
            stroke="var(--p-mm-expense)"
            stroke-width="3"
            stroke-linecap="round"
            pathLength="1000"
            stroke-dasharray="1000"
            class="transition-[stroke-dashoffset] delay-750 duration-1100 ease-out motion-reduce:transition-none"
            :stroke-dashoffset="dibujado ? 0 : 1000"
            :d="HERO_TABLERO.serieGastos"
          />
        </svg>
        <div class="mt-2.5 grid grid-cols-3 gap-2.5">
          <div v-for="dato in HERO_TABLERO.resumen" :key="dato.etiqueta">
            <div class="text-xs text-(--p-mm-ink-muted)">{{ dato.etiqueta }}</div>
            <b class="tabular-nums" :class="dato.clase">{{ dato.valor }}</b>
          </div>
        </div>
      </template>
    </Card>

    <Card
      :dt="CARD_DT.flotante"
      class="absolute -top-2.5 -left-[18px] w-[290px] animate-enter shadow-(--p-mm-shadow-md) fade-in-0 zoom-in-90 animate-duration-500 animate-delay-450 animate-ease-out animate-fill-both motion-reduce:animate-none"
    >
      <template #content>
        <div class="flex items-center gap-3">
          <span class="grid size-8 place-items-center rounded-[10px] bg-(--p-mm-ai) text-white">
            <IconoMm nombre="mic" :tamano="16" />
          </span>
          <div>
            <div class="text-xs text-(--p-mm-ink-muted)">{{ HERO_FLOTANTES.voz.etiqueta }}</div>
            <b class="text-[13px]">{{ HERO_FLOTANTES.voz.frase }}</b>
          </div>
        </div>
        <div class="mt-2.5 flex items-center gap-2 text-xs">
          <Tag severity="success" rounded>
            <IconoMm nombre="checkmark" :tamano="10" />
            {{ HERO_FLOTANTES.voz.estado }}
          </Tag>
          <span class="text-(--p-mm-ink-muted)">{{ HERO_FLOTANTES.voz.detalle }}</span>
        </div>
      </template>
    </Card>

    <Card
      :dt="CARD_DT.flotante"
      class="absolute bottom-5 -left-7 w-[300px] animate-enter shadow-(--p-mm-shadow-md) fade-in-0 zoom-in-90 animate-duration-500 animate-delay-650 animate-ease-out animate-fill-both motion-reduce:animate-none"
    >
      <template #content>
        <div class="flex items-center gap-2">
          <IconoMm nombre="help-circle" :tamano="16" />
          <b class="text-[13px]">{{ HERO_FLOTANTES.consulta.pregunta }}</b>
        </div>
        <div class="mt-2 flex items-center gap-2">
          <Tag severity="success" rounded :value="HERO_FLOTANTES.consulta.veredicto" />
          <span class="text-xs text-(--p-mm-ink-muted)">{{ HERO_FLOTANTES.consulta.detalle }}</span>
        </div>
      </template>
    </Card>

    <Card
      :dt="CARD_DT.flotante"
      class="absolute right-0 -bottom-2.5 w-60 animate-enter shadow-(--p-mm-shadow-md) fade-in-0 zoom-in-90 animate-duration-500 animate-delay-800 animate-ease-out animate-fill-both motion-reduce:animate-none"
    >
      <template #content>
        <div class="flex justify-between text-[13px]">
          <b>{{ HERO_FLOTANTES.presupuesto.titulo }}</b>
          <span class="text-(--p-mm-ink-muted)">{{ HERO_FLOTANTES.presupuesto.porcentaje }} %</span>
        </div>
        <ProgressBar :value="HERO_FLOTANTES.presupuesto.porcentaje" :show-value="false" :dt="{height: '6px'}" class="mt-2.5" />
        <div class="mt-2 text-xs text-(--p-mm-ink-muted)">{{ HERO_FLOTANTES.presupuesto.detalle }}</div>
      </template>
    </Card>
  </div>
</template>
