<script setup>
import IconoMm from "./base/IconoMm.vue";
import SobreTitulo from "./base/SobreTitulo.vue";
import {MARQUEE} from "../landingConstants.js";
</script>

<template>
  <section class="border-y border-(--p-mm-line) bg-(--p-mm-surface) py-[22px]">
    <SobreTitulo class="mb-3.5 text-center">{{ MARQUEE.titulo }}</SobreTitulo>
    <div class="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <ul
        v-for="copia in 2"
        :key="copia"
        class="m-0 flex shrink-0 animate-[infinite-scroll_28s_linear_infinite] list-none gap-12 p-0 pr-12 group-hover:animate-paused motion-reduce:animate-none"
        :class="{'motion-reduce:hidden': copia === 2}"
        :aria-hidden="copia === 2 ? 'true' : undefined"
      >
        <li
          v-for="cuenta in MARQUEE.cuentas"
          :key="cuenta.texto"
          class="flex items-center gap-2 text-xl font-extrabold whitespace-nowrap text-(--p-mm-ink-muted)"
        >
          <IconoMm :nombre="cuenta.icono" :tamano="20" />
          {{ cuenta.texto }}
        </li>
      </ul>
    </div>
  </section>
</template>
