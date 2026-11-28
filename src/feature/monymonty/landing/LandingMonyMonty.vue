<script setup>
import AsistenteIaSection from "./components/AsistenteIaSection.vue";
import CifrasSection from "./components/CifrasSection.vue";
import CtaFinalSection from "./components/CtaFinalSection.vue";
import HeroSection from "./components/HeroSection.vue";
import LandingFooter from "./components/LandingFooter.vue";
import LandingHeader from "./components/LandingHeader.vue";
import MarqueeCuentas from "./components/MarqueeCuentas.vue";
import PasosSection from "./components/PasosSection.vue";
import PlanesSection from "./components/PlanesSection.vue";
import PreguntasSection from "./components/PreguntasSection.vue";
import ProductoSection from "./components/ProductoSection.vue";
import SeguridadSection from "./components/SeguridadSection.vue";
import CapaVuelos from "./efectos/CapaVuelos.vue";
import {useScrollSpy} from "./composables/useScrollSpy.js";
import {DESPLAZAMIENTO_HEADER, SECCIONES_NAV, TIEMPOS} from "./landingConstants.js";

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
    <LandingHeader :activa="activa" @navegar="irA" />
    <main>
      <HeroSection @navegar="irA" />
      <MarqueeCuentas />
      <ProductoSection />
      <AsistenteIaSection />
      <PasosSection />
      <CifrasSection />
      <PlanesSection />
      <SeguridadSection />
      <PreguntasSection />
      <CtaFinalSection />
    </main>
    <LandingFooter @navegar="irA" />
    <CapaVuelos />
  </div>
</template>
