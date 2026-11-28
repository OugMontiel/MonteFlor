<script setup>
import {ref} from "vue";
import SelectButton from "primevue/selectbutton";

import EncabezadoSeccion from "./base/EncabezadoSeccion.vue";
import TarjetaPlan from "./TarjetaPlan.vue";
import {PLANES} from "../landingConstants.js";

const periodo = ref(PLANES.periodos[0].valor);
</script>

<template>
  <section id="planes" class="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-12 md:px-6 md:py-[72px]">
    <EncabezadoSeccion :sobretitulo="PLANES.sobretitulo" :titulo="PLANES.titulo">
      <SelectButton
        v-model="periodo"
        :options="PLANES.periodos"
        option-label="etiqueta"
        option-value="valor"
        :allow-empty="false"
        class="mt-2"
      />
    </EncabezadoSeccion>
    <div class="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] items-stretch gap-[18px]">
      <TarjetaPlan v-for="plan in PLANES.lista" :key="plan.id" :plan="plan" :periodo="periodo" />
    </div>
    <p class="mt-[18px] text-center text-xs text-(--p-mm-ink-muted)">{{ PLANES.aviso }}</p>
  </section>
</template>
