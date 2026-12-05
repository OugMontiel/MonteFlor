<script setup>
import {ref} from "vue";
import Accordion from "primevue/accordion";
import AccordionContent from "primevue/accordioncontent";
import AccordionHeader from "primevue/accordionheader";
import AccordionPanel from "primevue/accordionpanel";

import EncabezadoSeccion from "./base/EncabezadoSeccion.vue";
import IconoMm from "./base/IconoMm.vue";
import {PREGUNTAS} from "../landingConstants.js";

const abierta = ref(0);
</script>

<template>
  <section id="preguntas" class="mx-auto max-w-[860px] scroll-mt-20 px-4 py-12 md:px-6 md:py-[72px]">
    <EncabezadoSeccion :sobretitulo="PREGUNTAS.sobretitulo" :titulo="PREGUNTAS.titulo" class="mb-5!" />
    <Accordion v-model:value="abierta">
      <AccordionPanel v-for="(item, posicion) in PREGUNTAS.lista" :key="item.pregunta" :value="posicion">
        <AccordionHeader>
          <span class="flex items-center gap-3 text-base font-bold">
            <span class="grid size-8 shrink-0 place-items-center rounded-[10px] bg-(--p-mm-brand-tint) text-(--p-mm-brand-ink)">
              <IconoMm :nombre="item.icono" :tamano="16" />
            </span>
            {{ item.pregunta }}
          </span>
        </AccordionHeader>
        <AccordionContent>
          <p class="m-0 text-(--p-mm-ink-muted)">{{ item.respuesta }}</p>
        </AccordionContent>
      </AccordionPanel>
    </Accordion>
  </section>
</template>
