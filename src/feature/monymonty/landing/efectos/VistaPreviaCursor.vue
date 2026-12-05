<script setup>
import {computed} from "vue";

import {EFECTOS} from "../landingConstants.js";

const props = defineProps({
  visible: {type: Boolean, required: true},
  x: {type: Number, required: true},
  y: {type: Number, required: true},
});

const posicion = computed(() => ({
  transform: `translate(${props.x + EFECTOS.desfasePrevia}px, ${props.y + EFECTOS.desfasePrevia}px)`,
}));
</script>

<template>
  <Teleport to="body">
    <div
      class="pointer-events-none fixed top-0 left-0 z-[60] transition-transform duration-200 ease-out pointer-coarse:hidden motion-reduce:hidden"
      :style="posicion"
      aria-hidden="true"
    >
      <div
        class="transition-[clip-path,opacity,scale,rotate] duration-[420ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        :class="
          visible
            ? 'scale-100 rotate-0 opacity-100 [clip-path:inset(0_0_0_0_round_18px)]'
            : 'scale-90 -rotate-3 opacity-0 [clip-path:inset(50%_50%_50%_50%_round_18px)]'
        "
      >
        <slot />
      </div>
    </div>
  </Teleport>
</template>
