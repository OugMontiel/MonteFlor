<script setup>
import Card from "primevue/card";

import EncabezadoSeccion from "@/feature/monymonty/landing/components/base/EncabezadoSeccion.vue";
import IconoMm from "@/feature/monymonty/landing/components/base/IconoMm.vue";
import {NOSOTROS} from "../homeConstants.js";
</script>

<template>
  <section id="nosotros" class="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-12 md:px-6 md:py-[72px]">
    <EncabezadoSeccion :sobretitulo="NOSOTROS.sobretitulo" :titulo="NOSOTROS.titulo" :descripcion="NOSOTROS.descripcion" />
    <div class="grid gap-4 md:grid-cols-3">
      <Card v-for="pilar in NOSOTROS.pilares" :key="pilar.titulo" class="h-full">
        <template #content>
          <div class="flex flex-col gap-3">
            <span class="grid size-11 place-items-center rounded-xl bg-(--p-mm-brand-tint) text-(--p-mm-brand-ink)">
              <IconoMm :nombre="pilar.icono" />
            </span>
            <h3 class="m-0 text-lg font-bold">{{ pilar.titulo }}</h3>
            <p class="m-0 text-(--p-mm-ink-muted)">{{ pilar.texto }}</p>
          </div>
        </template>
      </Card>
    </div>
  </section>
</template>
