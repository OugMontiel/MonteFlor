<script setup>
import Button from "primevue/button";

import HaloDecorativo from "./base/HaloDecorativo.vue";
import IconoMm from "./base/IconoMm.vue";
import TextoDividido from "../efectos/TextoDividido.vue";
import {CTA, RUTAS_APP} from "../landingConstants.js";
</script>

<template>
  <section class="mx-auto max-w-[1200px] px-4 pt-6 pb-12 md:px-6 md:pb-[72px]">
    <div class="relative flex flex-wrap items-center gap-6 overflow-hidden rounded-[26px] bg-(--p-mm-ink) p-8 text-(--p-mm-bg) md:p-[60px]">
      <HaloDecorativo color="var(--p-mm-brand)" :tamano="300" class="-top-[100px] -right-[60px]" />
      <HaloDecorativo color="var(--p-mm-ai-soft)" :tamano="180" :opacidad="0.35" retraso="-3s" class="-bottom-[100px] left-[30%]" />
      <div class="relative min-w-[280px] grow">
        <TextoDividido etiqueta="h2" :texto="CTA.tituloFinal" class="m-0 text-[40px] leading-[46px] font-extrabold tracking-[-0.015em]" />
        <p class="mt-2.5 opacity-75">{{ CTA.descripcionFinal }}</p>
      </div>
      <div class="relative flex flex-wrap gap-2">
        <Button as="a" :href="RUTAS_APP.registro" :label="CTA.crearCuenta" size="large" icon-pos="right">
          <template #icon>
            <IconoMm nombre="arrow-forward" :tamano="18" />
          </template>
        </Button>
        <Button
          as="a"
          :href="RUTAS_APP.login"
          :label="CTA.iniciarSesion"
          size="large"
          outlined
          class="border-white/40! text-(--p-mm-bg)!"
        />
      </div>
    </div>
  </section>
</template>
