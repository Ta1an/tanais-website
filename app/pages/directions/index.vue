<script setup lang="ts">
usePageSeo({
  title: "Направления психологической помощи в Алматы | TANAIS",
  description:
    "Направления психологической помощи центра TANAIS в Алматы: игровая зависимость (лудомания), созависимость, другие формы зависимого поведения и поддержка близких.",
});
</script>

<template>
  <DirectionsHeroSection />
  <DirectionsCatalogSection />
  <DirectionsGuidanceSection />
  <SharedCtaSection
    eyebrow="Первый шаг"
    title="Не уверены,"
    title-highlight="с чего начать?"
    text="Расскажите нам о своей ситуации. На первой встрече мы постараемся разобраться в происходящем и определить возможные дальнейшие шаги."
    :primary-button="{
      text: 'Рассказать о ситуации',
      to: '/contacts',
      icon: 'tabler:arrow-up-right',
    }"
    :secondary-button="{
      text: 'О первичном разборе',
      to: '/about#diagnostics',
      icon: 'tabler:arrow-right',
    }"
  />
</template>
