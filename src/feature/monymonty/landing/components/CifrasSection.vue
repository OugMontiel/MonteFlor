<script setup>
import Card from "primevue/card";

import OdometroNumero from "../efectos/OdometroNumero.vue";
import {CARD_DT, CIFRAS} from "../landingConstants.js";
</script>

<template>
  <section class="mx-auto max-w-[1200px] px-4 pt-2 pb-10 md:px-6">
    <div class="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[18px]">
      <Card v-for="cifra in CIFRAS" :key="cifra.etiqueta" :dt="CARD_DT.cifra" class="text-center">
        <template #content>
          <OdometroNumero
            :valor="cifra.valor"
            class="text-[48px] leading-[52px] font-extrabold tracking-[-0.02em] text-(--p-mm-brand-strong)"
          />
          <div class="mt-1.5 text-[13px] text-(--p-mm-ink-muted)">{{ cifra.etiqueta }}</div>
        </template>
      </Card>
    </div>
  </section>
</template>
