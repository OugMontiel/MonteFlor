<script setup>
defineProps({
  color: {type: String, required: true},
  tamano: {type: Number, required: true},
  opacidad: {type: Number, default: 0.45},
  retraso: {type: String, default: "0s"},
});
</script>

<template>
  <i
    class="pointer-events-none absolute animate-pulse rounded-full blur-[60px] animate-duration-6000 motion-reduce:animate-none"
    aria-hidden="true"
    :style="{
      width: `${tamano}px`,
      height: `${tamano}px`,
      background: color,
      opacity: opacidad,
      animationDelay: retraso,
    }"
  />
</template>
