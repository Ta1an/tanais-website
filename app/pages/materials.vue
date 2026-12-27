<script setup lang="ts">
import { usePageSeo } from "~/composables/usePageSeo";

import { materials } from "~/data/materials";

usePageSeo({
  title: "Материалы о психологии и зависимостях | TANAIS",
  description: materials.length
    ? "Образовательные материалы центра TANAIS о зависимостях, созависимости, эмоциональном состоянии, отношениях и поддержке близких."
    : "Будущая библиотека центра TANAIS о психологии, зависимостях, созависимости и поддержке близких. Раздел находится в разработке.",
});
</script>

<template>
  <MaterialsHeroSection />

  <MaterialsLibrarySection />

  <SharedCtaSection
    eyebrow="Индивидуальная поддержка"
    title="Понимание начинается"
    title-highlight="с вопросов."
    text="Информация помогает лучше ориентироваться в происходящем. Если вам хочется подробнее разобраться в собственной ситуации, её можно обсудить на индивидуальной встрече."
    :primary-button="{
      text: 'Обсудить ситуацию',
      to: '/contacts',
      icon: 'tabler:message-circle',
    }"
    :secondary-button="{
      text: 'О нашем подходе',
      to: '/about#approach',
      icon: 'tabler:arrow-up-right',
    }"
  />
</template>
