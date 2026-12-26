<script setup lang="ts">
withDefaults(
  defineProps<{
    text: string;
    variant?: "default" | "light";
  }>(),
  {
    variant: "default",
  },
);
</script>

<template>
  <div
    class="flex items-center gap-2 uppercase tracking-[0.4em] text-xs md:text-sm"
    :class="variant === 'light' ? 'text-neutral-300' : 'text-primary'"
  >
    <span>{{ text }}</span>
  </div>
</template>
