<script setup>
import Card from "primevue/card";

import IconoMm from "./base/IconoMm.vue";
import {SEGURIDAD} from "../landingConstants.js";
</script>

<template>
  <section class="mx-auto max-w-[1200px] px-4 pt-2 pb-12 md:px-6 md:pb-[72px]">
    <Card>
      <template #content>
        <ul class="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6 p-2 md:p-4">
          <li v-for="punto in SEGURIDAD" :key="punto.titulo" class="flex items-start gap-3">
            <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-(--p-mm-income-tint) text-(--p-mm-income)">
              <IconoMm :nombre="punto.icono" />
            </span>
            <div>
              <b>{{ punto.titulo }}</b>
              <div class="text-[13px] text-(--p-mm-ink-muted)">{{ punto.detalle }}</div>
            </div>
          </li>
        </ul>
      </template>
    </Card>
  </section>
</template>
