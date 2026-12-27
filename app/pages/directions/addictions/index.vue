<script setup lang="ts">
import { usePageSeo } from "~/composables/usePageSeo";

usePageSeo({
  title: "Психологическая помощь при зависимостях в Алматы | TANAIS",
  description:
    "Психологическая помощь при игровой, алкогольной и наркотической зависимости в Алматы. Работа с зависимым поведением и поддержка родственников в центре TANAIS.",
});
</script>

<template>
  <AddictionsHeroSection />

  <AddictionsFeaturedSection />

  <AddictionsTypesSection />

  <AddictionsMechanismsSection />

  <AddictionsFamilySection />

  <SharedCtaSection
    eyebrow="Первый шаг"
    title="Не обязательно справляться"
    title-highlight="со всем самостоятельно."
    text="Расскажите нам о своей ситуации. На первичном разборе мы постараемся понять происходящее и определить, какая помощь может быть подходящей."
    :primary-button="{
      text: 'Обсудить ситуацию',
      to: '/contacts',
      icon: 'tabler:message-circle',
    }"
    :secondary-button="{
      text: 'О первичном разборе',
      to: '/about#diagnostics',
      icon: 'tabler:arrow-up-right',
    }"
  />
</template>
