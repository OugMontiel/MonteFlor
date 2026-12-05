<script setup>
import {RouterLink} from "vue-router";

import MarcaMonteFlor from "./MarcaMonteFlor.vue";
import {FOOTER, MARCA} from "../homeConstants.js";

const emit = defineEmits(["navegar"]);
</script>

<template>
  <footer class="border-t border-(--p-mm-line) bg-(--p-mm-surface)">
    <div
      class="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 pt-10 pb-6 text-center sm:grid-cols-3 sm:px-6 md:grid-cols-[2fr_repeat(3,1fr)] md:text-left"
    >
      <div class="flex flex-col items-center gap-3 sm:col-span-3 md:col-span-1 md:items-start">
        <MarcaMonteFlor />
        <p class="m-0 max-w-[300px] text-[13px] text-(--p-mm-ink-muted)">{{ MARCA.lema }}</p>
      </div>
      <nav
        v-for="grupo in FOOTER"
        :key="grupo.titulo"
        class="flex flex-col items-center gap-2 text-[13px] md:items-start"
        :aria-label="grupo.titulo"
      >
        <b>{{ grupo.titulo }}</b>
        <template v-for="enlace in grupo.enlaces" :key="enlace.texto">
          <RouterLink v-if="enlace.ruta" :to="enlace.ruta" class="text-(--p-mm-ink-muted) no-underline hover:text-(--p-mm-ink)">
            {{ enlace.texto }}
          </RouterLink>
          <a
            v-else
            :href="`#${enlace.seccion}`"
            class="text-(--p-mm-ink-muted) no-underline hover:text-(--p-mm-ink)"
            @click.prevent="emit('navegar', enlace.seccion)"
          >
            {{ enlace.texto }}
          </a>
        </template>
      </nav>
    </div>
    <div
      class="mx-auto max-w-[1200px] border-t border-(--p-mm-line) px-4 pt-4 pb-7 text-center text-xs text-(--p-mm-ink-muted) sm:px-6 md:text-left"
    >
      © {{ MARCA.anio }} {{ MARCA.nombre }}
    </div>
  </footer>
</template>
