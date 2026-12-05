<script setup>
import HeroMonteFlor from "./components/HeroMonteFlor.vue";
import HomeFooter from "./components/HomeFooter.vue";
import HomeHeader from "./components/HomeHeader.vue";
import NosotrosSection from "./components/NosotrosSection.vue";
import ProductosSection from "./components/ProductosSection.vue";
import {useScrollSpy} from "@/feature/monymonty/landing/composables/useScrollSpy.js";
import {DESPLAZAMIENTO_HEADER, SECCIONES_NAV, TIEMPOS} from "./homeConstants.js";

const {activa, irA} = useScrollSpy({
  ids: SECCIONES_NAV.map((seccion) => seccion.id),
  desplazamiento: DESPLAZAMIENTO_HEADER,
  bloqueo: TIEMPOS.bloqueoScroll,
});
</script>

<template>
  <div
    class="min-h-screen overflow-x-clip bg-(--p-mm-bg) font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[15px] leading-[22px] font-medium text-(--p-mm-ink)"
  >
    <HomeHeader :activa="activa" @navegar="irA" />
    <main>
      <HeroMonteFlor @navegar="irA" />
      <NosotrosSection />
      <ProductosSection />
    </main>
    <HomeFooter @navegar="irA" />
  </div>
</template>
