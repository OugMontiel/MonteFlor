<script setup>
import {RouterLink} from "vue-router";
import Button from "primevue/button";
import Card from "primevue/card";
import Tag from "primevue/tag";

import EncabezadoSeccion from "@/feature/monymonty/landing/components/base/EncabezadoSeccion.vue";
import HaloDecorativo from "@/feature/monymonty/landing/components/base/HaloDecorativo.vue";
import IconoMm from "@/feature/monymonty/landing/components/base/IconoMm.vue";
import {ACCIONES, PRODUCTOS, RUTAS} from "../homeConstants.js";

const {destacado, proximamente} = PRODUCTOS;
</script>

<template>
  <section id="productos" class="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-12 md:px-6 md:py-[72px]">
    <EncabezadoSeccion :sobretitulo="PRODUCTOS.sobretitulo" :titulo="PRODUCTOS.titulo" :descripcion="PRODUCTOS.descripcion" />
    <div class="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <Card class="relative overflow-hidden">
        <template #content>
          <HaloDecorativo color="var(--p-mm-brand-soft)" :tamano="260" class="-top-[80px] -right-[60px]" />
          <div class="relative flex flex-col gap-4 p-2 md:p-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <img :src="destacado.logo" :alt="destacado.nombre" class="block h-10 w-auto md:h-12" />
              <Tag :value="destacado.insignia" severity="success" rounded />
            </div>
            <h3 class="m-0 text-2xl leading-8 font-extrabold">{{ destacado.resumen }}</h3>
            <p class="m-0 max-w-[560px] text-(--p-mm-ink-muted)">{{ destacado.texto }}</p>
            <ul class="m-0 flex list-none flex-col gap-2 p-0">
              <li v-for="punto in destacado.puntos" :key="punto.texto" class="flex items-center gap-2">
                <span class="text-(--p-mm-brand-ink)">
                  <IconoMm :nombre="punto.icono" :tamano="18" />
                </span>
                {{ punto.texto }}
              </li>
            </ul>
            <Button :as="RouterLink" :to="RUTAS.monyMonty" :label="ACCIONES.conocerProducto" icon-pos="right" class="self-start">
              <template #icon>
                <IconoMm nombre="arrow-forward" :tamano="18" />
              </template>
            </Button>
          </div>
        </template>
      </Card>

      <div class="flex flex-col justify-center gap-3 rounded-[18px] border border-dashed border-(--p-mm-line) p-8 text-(--p-mm-ink-muted)">
        <IconoMm :nombre="proximamente.icono" :tamano="28" />
        <b class="text-lg text-(--p-mm-ink)">{{ proximamente.titulo }}</b>
        <p class="m-0">{{ proximamente.texto }}</p>
      </div>
    </div>
  </section>
</template>
