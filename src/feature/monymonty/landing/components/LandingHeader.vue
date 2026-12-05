<script setup>
import {onMounted, ref} from "vue";
import Button from "primevue/button";
import Drawer from "primevue/drawer";

import IconoMm from "./base/IconoMm.vue";
import {useVueloCarrito} from "../composables/useVueloCarrito.js";
import {CTA, MARCA, RUTAS_APP, SECCIONES_NAV} from "../landingConstants.js";

defineProps({
  activa: {type: String, required: true},
});

const emit = defineEmits(["navegar"]);

const destino = ref(null);
const menuAbierto = ref(false);
const {rebotando, registrarDestino} = useVueloCarrito();

function navegar(id) {
  menuAbierto.value = false;
  emit("navegar", id);
}

onMounted(() => {
  registrarDestino(destino.value);
});
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-(--p-mm-line) backdrop-blur-md"
    :style="{background: 'color-mix(in srgb, var(--p-mm-bg) 82%, transparent)'}"
  >
    <div class="mx-auto grid max-w-[1200px] grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
      <a
        :href="`#${SECCIONES_NAV[0].id}`"
        class="flex shrink-0 items-center justify-self-start"
        :aria-label="MARCA.nombre"
        @click.prevent="navegar(SECCIONES_NAV[0].id)"
      >
        <img :src="MARCA.logo" :alt="MARCA.nombre" class="block h-8 w-auto md:h-9" />
      </a>

      <nav class="hidden items-center justify-center gap-6 lg:flex" :aria-label="CTA.navegacion">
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
        <Button as="a" :href="RUTAS_APP.login" :label="CTA.iniciarSesion" class="hidden! sm:inline-flex!" text severity="secondary" />
        <span
          ref="destino"
          class="inline-flex transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none"
          :class="rebotando ? 'scale-115' : 'scale-100'"
        >
          <Button as="a" :href="RUTAS_APP.registro" :label="CTA.crearCuenta" class="whitespace-nowrap" />
        </span>
        <Button
          class="lg:hidden!"
          text
          rounded
          severity="secondary"
          :aria-label="CTA.abrirMenu"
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
        <img :src="MARCA.logo" :alt="MARCA.nombre" class="block h-8 w-auto" />
      </template>
      <nav class="flex flex-col gap-1" :aria-label="CTA.navegacion">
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
        <Button as="a" :href="RUTAS_APP.login" :label="CTA.iniciarSesion" class="w-full sm:hidden!" outlined severity="secondary" />
      </template>
    </Drawer>
  </header>
</template>
