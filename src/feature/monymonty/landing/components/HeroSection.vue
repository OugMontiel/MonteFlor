<script setup>
import {computed} from "vue";
import Button from "primevue/button";
import Tag from "primevue/tag";

import HaloDecorativo from "./base/HaloDecorativo.vue";
import IconoMm from "./base/IconoMm.vue";
import HeroTablero from "./HeroTablero.vue";
import TextoDividido from "../efectos/TextoDividido.vue";
import {useRotacion} from "../composables/useRotacion.js";
import {HERO, RUTAS_APP, TIEMPOS} from "../landingConstants.js";

const emit = defineEmits(["navegar"]);

const {indice} = useRotacion({total: HERO.palabras.length, intervalo: TIEMPOS.rotacionPalabra});

const palabra = computed(() => HERO.palabras[indice.value]);

function verComoFunciona() {
  emit("navegar", "producto");
}
</script>

<template>
  <section class="relative">
    <HaloDecorativo color="var(--p-mm-brand-soft)" :tamano="420" class="top-10 -left-[120px]" />
    <HaloDecorativo color="var(--p-mm-ai-soft)" :tamano="380" retraso="-4s" class="top-[200px] -right-20" />
    <div class="relative mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pt-[72px] pb-[72px]">
      <div class="flex flex-[1_1_480px] flex-col gap-6">
        <Tag severity="warn" rounded class="self-start">
          <IconoMm nombre="sparkles" :tamano="12" />
          {{ HERO.novedad }}
        </Tag>
        <h1 class="m-0 text-[44px] leading-[48px] font-extrabold tracking-[-0.02em] md:text-[62px] md:leading-[66px]">
          <TextoDividido :texto="HERO.titulo" :al-entrar="false" />
          <br />
          <span
            :key="palabra"
            class="inline-block animate-enter bg-linear-100 from-(--p-mm-brand) via-[#c9441a] to-(--p-mm-ai) bg-clip-text text-transparent fade-in-0 slide-in-from-b-5 animate-duration-550 animate-ease-out animate-fill-both motion-reduce:animate-none"
            >{{ palabra }}</span
          >
        </h1>
        <p class="m-0 max-w-[540px] text-[19px] leading-[29px] text-(--p-mm-ink-muted)">
          {{ HERO.descripcion }}
        </p>
        <div class="flex flex-wrap gap-3">
          <Button as="a" :href="RUTAS_APP.registro" size="large" :label="HERO.ctaPrincipal" icon-pos="right">
            <template #icon>
              <IconoMm nombre="arrow-forward" :tamano="18" />
            </template>
          </Button>
          <Button size="large" severity="secondary" outlined :label="HERO.ctaSecundario" @click="verComoFunciona">
            <template #icon>
              <IconoMm nombre="play-circle" :tamano="18" />
            </template>
          </Button>
        </div>
        <ul class="m-0 flex list-none flex-wrap gap-4 p-0 text-[13px] text-(--p-mm-ink-muted)">
          <li v-for="garantia in HERO.garantias" :key="garantia.texto" class="flex items-center gap-1">
            <span class="text-(--p-mm-income)">
              <IconoMm :nombre="garantia.icono" :tamano="16" />
            </span>
            {{ garantia.texto }}
          </li>
        </ul>
      </div>
      <HeroTablero class="flex-[1_1_520px]" />
    </div>
  </section>
</template>
