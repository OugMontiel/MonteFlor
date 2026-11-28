<script setup>
import Card from "primevue/card";

import EncabezadoSeccion from "./base/EncabezadoSeccion.vue";
import IconoMm from "./base/IconoMm.vue";
import SobreTitulo from "./base/SobreTitulo.vue";
import {CARD_DT, PASOS} from "../landingConstants.js";
</script>

<template>
  <section id="aprende" class="mx-auto max-w-[1200px] scroll-mt-20 px-4 pt-6 pb-12 md:px-6 md:pb-[72px]">
    <Card :dt="CARD_DT.pasos">
      <template #content>
        <EncabezadoSeccion :sobretitulo="PASOS.sobretitulo" :titulo="PASOS.titulo" class="mb-7!" />
        <ol class="relative m-0 grid list-none gap-6 p-0 text-center md:grid-cols-3">
          <li
            class="absolute top-7 right-[12%] left-[12%] hidden h-0.5 bg-[repeating-linear-gradient(90deg,var(--p-mm-line)_0_8px,transparent_8px_16px)] md:block"
            aria-hidden="true"
          >
            <i
              class="absolute top-0 left-0 h-0.5 w-full animate-width bg-(--p-mm-brand) animate-duration-3000 animate-delay-400 animate-ease-out animate-fill-both motion-reduce:animate-none"
            />
          </li>
          <li v-for="(paso, posicion) in PASOS.lista" :key="paso.titulo" class="relative flex flex-col items-center gap-2.5">
            <span
              class="grid size-14 place-items-center rounded-full bg-(--p-mm-brand-strong) text-(--p-mm-on-brand) shadow-[0_0_0_8px_var(--p-mm-surface)]"
            >
              <IconoMm :nombre="paso.icono" :tamano="24" />
            </span>
            <SobreTitulo>{{ PASOS.etiquetaPaso }} {{ posicion + 1 }}</SobreTitulo>
            <h3 class="m-0 text-base leading-6 font-bold">{{ paso.titulo }}</h3>
            <p class="m-0 max-w-[280px] text-[13px] text-(--p-mm-ink-muted)">{{ paso.detalle }}</p>
          </li>
        </ol>
      </template>
    </Card>
  </section>
</template>
