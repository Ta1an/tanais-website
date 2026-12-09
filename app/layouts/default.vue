<script setup lang="ts">
const route = useRoute();
</script>
<template>
  <LayoutNavbar />

  <main :key="route.path" class="z-10">
    <slot />
  </main>

  <LayoutFooter />
</template>
