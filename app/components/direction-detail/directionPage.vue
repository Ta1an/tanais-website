<script setup lang="ts">
import type { DirectionDetailProps } from "~/types/direction-detail";

defineProps<DirectionDetailProps>();
</script>

<template>
  <!-- Hero -->
  <DirectionDetailHeroSection :hero="hero" />

  <!-- Situations -->
  <DirectionDetailContentSection :section="situations" variant="situations" />

  <!-- Optional cycle -->
  <DirectionDetailCycleSection v-if="cycle" :section="cycle" />

  <!-- Mechanisms -->
  <DirectionDetailContentSection :section="mechanisms" variant="mechanisms" />

  <!-- Optional highlight -->
  <DirectionDetailHighlightSection v-if="highlight" :section="highlight" />

  <!-- Work process -->
  <DirectionDetailContentSection :section="work" variant="work" />

  <!-- Related direction -->
  <DirectionDetailRelatedSection v-if="related" :section="related" />

  <!-- CTA -->
  <SharedCtaSection
    eyebrow="Первый шаг"
    :title="cta.title"
    :title-highlight="cta.gradientTitle"
    :text="cta.text"
    :primary-button="
      cta.primaryButton ?? {
        text: 'Обсудить ситуацию',
        to: '/contacts',
        icon: 'tabler:message-circle',
      }
    "
    :secondary-button="cta.secondaryButton"
  />
</template>
