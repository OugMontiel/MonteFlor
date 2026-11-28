<script setup>
import {computed} from "vue";
import Button from "primevue/button";
import Card from "primevue/card";
import Tag from "primevue/tag";

import IconoMm from "./base/IconoMm.vue";
import {useMovimientoReducido} from "../composables/useMovimientoReducido.js";
import {useVueloCarrito} from "../composables/useVueloCarrito.js";
import {precioDePlan, urlRegistro} from "../logic/planes.js";
import {CARD_DT} from "../landingConstants.js";

const props = defineProps({
  plan: {type: Object, required: true},
  periodo: {type: String, required: true},
});

const reducido = useMovimientoReducido();
const {lanzar} = useVueloCarrito();

const precio = computed(() => precioDePlan(props.plan, props.periodo));
const destino = computed(() => urlRegistro(props.plan.id));

function irARegistro() {
  window.location.assign(destino.value);
}

async function elegirPlan(evento) {
  if (reducido.value) {
    irARegistro();
    return;
  }
  await lanzar({origen: evento.currentTarget, etiqueta: props.plan.nombre});
  irARegistro();
}

function alElegir(evento) {
  elegirPlan(evento).catch(irARegistro);
}
</script>

<template>
  <Card
    :dt="CARD_DT.plan"
    class="relative overflow-visible! border-2 transition-[translate,rotate,box-shadow] duration-200 ease-out hover:-translate-y-1.5 hover:-rotate-[0.6deg] hover:shadow-(--p-mm-shadow-lg) motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:rotate-0"
    :pt="{body: {class: 'h-full'}, content: {class: 'h-full'}}"
    :style="{borderColor: plan.borde}"
  >
    <template #content>
      <Tag
        v-if="plan.etiqueta"
        :value="plan.etiqueta.texto"
        :severity="plan.etiqueta.severidad"
        rounded
        class="absolute -top-3 left-[22px]"
      />
      <div class="flex h-full flex-col gap-3">
        <h3 class="m-0 text-xl leading-7 font-bold">{{ plan.nombre }}</h3>
        <div>
          <span class="text-[36px] leading-10 font-extrabold tracking-[-0.02em] tabular-nums" :style="{color: plan.color}">{{
            precio.precio
          }}</span>
          <span class="text-[13px] text-(--p-mm-ink-muted)">{{ precio.periodo }}</span>
          <div class="min-h-4 text-xs text-(--p-mm-ink-muted)">{{ precio.nota }}</div>
        </div>
        <p class="m-0 text-[13px] text-(--p-mm-ink-muted)">{{ plan.descripcion }}</p>
        <ul class="m-0 flex list-none flex-col gap-2 p-0 text-[13px]">
          <li v-for="beneficio in plan.beneficios" :key="beneficio" class="flex items-start gap-2">
            <span :style="{color: plan.color}">
              <IconoMm nombre="checkmark" :tamano="16" />
            </span>
            {{ beneficio }}
          </li>
        </ul>
        <span class="grow" />
        <Button
          as="a"
          :href="destino"
          :label="plan.cta"
          :outlined="!plan.destacado"
          :severity="plan.destacado ? undefined : 'secondary'"
          fluid
          @click.prevent="alElegir"
        />
      </div>
    </template>
  </Card>
</template>
