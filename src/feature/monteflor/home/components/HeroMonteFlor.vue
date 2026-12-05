<script setup>
import {RouterLink} from "vue-router";
import Button from "primevue/button";

import HaloDecorativo from "@/feature/monymonty/landing/components/base/HaloDecorativo.vue";
import IconoMm from "@/feature/monymonty/landing/components/base/IconoMm.vue";
import SobreTitulo from "@/feature/monymonty/landing/components/base/SobreTitulo.vue";
import TextoDividido from "@/feature/monymonty/landing/efectos/TextoDividido.vue";
import {HERO, RUTAS} from "../homeConstants.js";

const emit = defineEmits(["navegar"]);

function verNosotros() {
  emit("navegar", "nosotros");
}
</script>

<template>
  <section id="inicio" class="relative scroll-mt-20">
    <HaloDecorativo color="var(--p-mm-brand-soft)" :tamano="420" class="top-10 -left-[120px]" />
    <HaloDecorativo color="var(--p-mm-ai-soft)" :tamano="380" retraso="-4s" class="top-[160px] -right-20" />
    <div class="relative mx-auto flex max-w-[880px] flex-col items-center gap-6 px-6 pt-24 pb-24 text-center md:pt-32 md:pb-32">
      <SobreTitulo>{{ HERO.sobretitulo }}</SobreTitulo>
      <TextoDividido
        etiqueta="h1"
        :texto="HERO.titulo"
        :al-entrar="false"
        class="m-0 text-[44px] leading-[48px] font-extrabold tracking-[-0.02em] md:text-[64px] md:leading-[68px]"
      />
      <p class="m-0 max-w-[620px] text-[19px] leading-[29px] text-(--p-mm-ink-muted)">
        {{ HERO.descripcion }}
      </p>
      <div class="flex flex-wrap justify-center gap-3">
        <Button :as="RouterLink" :to="RUTAS.monyMonty" size="large" :label="HERO.ctaPrincipal" icon-pos="right">
          <template #icon>
            <IconoMm nombre="arrow-forward" :tamano="18" />
          </template>
        </Button>
        <Button size="large" severity="secondary" outlined :label="HERO.ctaSecundario" @click="verNosotros" />
      </div>
    </div>
  </section>
</template>
