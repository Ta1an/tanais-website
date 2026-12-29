<script setup lang="ts">
import { MotionConfig } from "motion-v";
</script>

<template>
  <MotionConfig reducedMotion="user">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </MotionConfig>
</template>
