<script setup>
import {ref} from "vue";
import {RouterLink} from "vue-router";
import Button from "primevue/button";
import Drawer from "primevue/drawer";

import IconoMm from "@/feature/monymonty/landing/components/base/IconoMm.vue";
import MarcaMonteFlor from "./MarcaMonteFlor.vue";
import {ACCIONES, RUTAS, SECCIONES_NAV} from "../homeConstants.js";

defineProps({
  activa: {type: String, required: true},
});

const emit = defineEmits(["navegar"]);

const menuAbierto = ref(false);

function navegar(id) {
  menuAbierto.value = false;
  emit("navegar", id);
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-(--p-mm-line) backdrop-blur-md"
    :style="{background: 'color-mix(in srgb, var(--p-mm-bg) 82%, transparent)'}"
  >
    <div class="mx-auto grid max-w-[1200px] grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
      <a :href="`#${SECCIONES_NAV[0].id}`" class="justify-self-start no-underline" @click.prevent="navegar(SECCIONES_NAV[0].id)">
        <MarcaMonteFlor />
      </a>

      <nav class="hidden items-center justify-center gap-6 lg:flex" :aria-label="ACCIONES.navegacion">
        <a
          v-for="seccion in SECCIONES_NAV"
          :key="seccion.id"
          :href="`#${seccion.id}`"
          class="font-semibold whitespace-nowrap no-underline transition-colors duration-150 hover:text-(--p-mm-ink)"
          :class="activa === seccion.id ? 'text-(--p-mm-brand-ink)' : 'text-(--p-mm-ink-muted)'"
          :aria-current="activa === seccion.id ? 'true' : undefined"
          @click.prevent="navegar(seccion.id)"
        >
          {{ seccion.etiqueta }}
        </a>
      </nav>

      <div class="col-start-3 flex items-center justify-end gap-2">
        <Button
          :as="RouterLink"
          :to="RUTAS.documentacion"
          :label="ACCIONES.documentacion"
          class="hidden! sm:inline-flex!"
          text
          severity="secondary"
        />
        <Button :as="RouterLink" :to="RUTAS.monyMonty" :label="ACCIONES.conocerProducto" class="whitespace-nowrap" />
        <Button
          class="lg:hidden!"
          text
          rounded
          severity="secondary"
          :aria-label="ACCIONES.abrirMenu"
          :aria-expanded="menuAbierto"
          @click="menuAbierto = true"
        >
          <template #icon>
            <IconoMm nombre="menu" :tamano="24" />
          </template>
        </Button>
      </div>
    </div>

    <Drawer v-model:visible="menuAbierto" position="right" class="w-[min(20rem,85vw)]!">
      <template #header>
        <MarcaMonteFlor />
      </template>
      <nav class="flex flex-col gap-1" :aria-label="ACCIONES.navegacion">
        <a
          v-for="seccion in SECCIONES_NAV"
          :key="seccion.id"
          :href="`#${seccion.id}`"
          class="rounded-lg px-3 py-2.5 text-base font-semibold no-underline transition-colors duration-150 hover:bg-(--p-mm-surface)"
          :class="activa === seccion.id ? 'text-(--p-mm-brand-ink)' : 'text-(--p-mm-ink)'"
          :aria-current="activa === seccion.id ? 'true' : undefined"
          @click.prevent="navegar(seccion.id)"
        >
          {{ seccion.etiqueta }}
        </a>
      </nav>
      <template #footer>
        <Button
          :as="RouterLink"
          :to="RUTAS.documentacion"
          :label="ACCIONES.documentacion"
          class="w-full sm:hidden!"
          outlined
          severity="secondary"
        />
      </template>
    </Drawer>
  </header>
</template>
