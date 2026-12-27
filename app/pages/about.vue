<script setup lang="ts">
import { usePageSeo } from "~/composables/usePageSeo";

usePageSeo({
  title: "О центре психологической помощи | TANAIS",
  description:
    "Узнайте больше о центре TANAIS в Алматы. " +
    "Наш подход к психологической помощи, " +
    "принципы работы и специалисты центра.",
});
</script>

<template>
  <AboutHeroSection />
  <AboutPhilosophySection />
  <AboutApproachSection />
  <AboutPrinciplesSection />
  <AboutDiagnosticsSection />
  <AboutTeamSection />
  <SharedCtaSection
    eyebrow="Начало изменений"
    title="Давайте начнём"
    title-highlight="с понимания."
    text="Расскажите нам о своей ситуации. Вместе мы постараемся разобраться в происходящем и определить подходящий формат психологической помощи."
    :primary-button="{
      text: 'Записаться на консультацию',
      to: '/contacts',
      icon: 'tabler:arrow-up-right',
    }"
    :secondary-button="{
      text: 'Направления помощи',
      to: '/directions',
      icon: 'tabler:arrow-right',
    }"
  />
</template>
