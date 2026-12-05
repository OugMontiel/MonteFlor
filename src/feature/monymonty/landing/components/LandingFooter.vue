<script setup>
import {RouterLink} from "vue-router";

import {FOOTER, MARCA} from "../landingConstants.js";

const emit = defineEmits(["navegar"]);

function alNavegar(evento, href) {
  if (!href.startsWith("#")) return;
  evento.preventDefault();
  emit("navegar", href.slice(1));
}
</script>

<template>
  <footer class="border-t border-(--p-mm-line) bg-(--p-mm-surface)">
    <div
      class="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 pt-10 pb-6 text-center sm:grid-cols-3 sm:px-6 md:grid-cols-[2fr_repeat(3,1fr)] md:text-left"
    >
      <div class="flex flex-col items-center gap-3 sm:col-span-3 md:col-span-1 md:items-start">
        <img :src="MARCA.logo" :alt="MARCA.nombre" class="block h-10 w-auto md:h-11" />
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
            :href="enlace.href"
            class="text-(--p-mm-ink-muted) no-underline hover:text-(--p-mm-ink)"
            @click="alNavegar($event, enlace.href)"
          >
            {{ enlace.texto }}
          </a>
        </template>
      </nav>
    </div>
    <div
      class="mx-auto max-w-[1200px] border-t border-(--p-mm-line) px-4 pt-4 pb-7 text-center text-xs text-(--p-mm-ink-muted) sm:px-6 md:text-left"
    >
      © {{ MARCA.anio }} {{ MARCA.nombre }} · {{ MARCA.legal }}
    </div>
  </footer>
</template>
