<script setup lang="ts">
import { motion } from "motion-v";
import Eyebrow from "../shared/eyebrow.vue";
import { fadeUp, stagger } from "~/utils/motion";

const centerFacts = [
  {
    title: "20 лет",
    description: "Опыта руководителя в работе с зависимостями",
  },
  {
    title: "Без изоляции",
    description: "Амбулаторный формат психологической помощи",
  },
  {
    title: "Индивидуально",
    description: "Работа с учётом человека и его семьи",
  },
];
</script>

<template>
  <section
    class="top-section grid grid-cols-1 items-center gap-section lg:grid-cols-[1.1fr_0.9fr]"
  >
    <!-- Content -->
    <motion.div
      :variants="stagger(0.12, 0.08)"
      initial="hidden"
      animate="visible"
      class="flex min-w-0 flex-col items-start gap-content"
    >
      <!-- Eyebrow -->
      <motion.div :variants="fadeUp">
        <Eyebrow text="Психологическая помощь · Алматы" />
      </motion.div>

      <!-- Heading -->
      <motion.h1 :variants="fadeUp">
        Путь к изменениям начинается
        <span class="text-primary"> с понимания. </span>
      </motion.h1>

      <!-- Description -->
      <motion.p :variants="fadeUp" class="max-w-2xl">
        Помогаем людям с игровой зависимостью, созависимостью и их близким
        разобраться в происходящем, восстановить опору и определить дальнейшие
        шаги.
      </motion.p>

      <!-- Actions -->
      <motion.div
        :variants="fadeUp"
        class="flex w-full flex-wrap items-center gap-3 sm:gap-4"
      >
        <NuxtLink
          to="/contacts"
          class="button button-primary group w-full sm:w-auto"
        >
          Обсудить ситуацию

          <Icon
            name="tabler:arrow-up-right"
            class="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </NuxtLink>

        <NuxtLink
          to="/directions"
          class="button button-outline group w-full sm:w-auto"
        >
          Направления помощи

          <Icon
            name="tabler:arrow-right"
            class="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          />
        </NuxtLink>
      </motion.div>

      <!-- Trust indicators -->
      <motion.div :variants="fadeUp" class="flex flex-wrap items-center gap-6">
        <div class="flex items-center gap-1 text-sm text-muted">
          <Icon
            name="tabler:shield-check"
            class="size-4 shrink-0 text-primary"
          />

          Конфиденциально
        </div>

        <div class="flex items-center gap-1 text-sm text-muted">
          <Icon
            name="tabler:heart-handshake"
            class="size-4 shrink-0 text-primary"
          />

          Без осуждения
        </div>
      </motion.div>
    </motion.div>

    <!-- Visual -->
    <motion.figure
      :variants="fadeUp"
      initial="hidden"
      animate="visible"
      class="flex min-w-0 flex-col gap-4"
    >
      <div
        class="aspect-4/3 overflow-hidden rounded-outer lg:aspect-square shadow-md"
      >
        <img
          src="/img/hero-image.jpg"
          alt="Специалист TANAIS во время психологической консультации"
          fetchpriority="high"
          loading="eager"
          decoding="async"
          class="size-full object-cover"
        />
      </div>

      <!-- Editorial caption -->
      <figcaption
        class="flex flex-wrap items-center justify-between gap-2 text-xs text-muted"
      >
        <span class="flex items-center gap-2">
          <span class="size-1.5 rounded-full bg-primary" />

          Центр психологической помощи TANAIS
        </span>

        <span>Алматы, Казахстан</span>
      </figcaption>
    </motion.figure>

    <!-- Center facts -->
    <motion.div
      :variants="stagger(0.1, 0)"
      initial="hidden"
      animate="visible"
      class="grid grid-cols-1 gap-card lg:col-span-2 sm:border-y border-y-0 border-border sm:grid-cols-3 py-10"
    >
      <motion.div
        v-for="(fact, index) in centerFacts"
        :key="fact.title"
        :variants="fadeUp"
        class="flex min-w-0 flex-col gap-3 sm:gap-4 sm:px-6 lg:px-10 border-t pt-6 sm:border-t-0 sm:pt-0"
        :class="[
          index > 0 ? 'border-border sm:border-l' : 'sm:pl-0',

          index === centerFacts.length - 1 ? 'sm:pr-0' : '',
        ]"
      >
        <!-- Fact -->
        <div class="flex flex-col gap-2">
          <span
            class="font-heading text-2xl font-semibold leading-tight tracking-tight text-foreground lg:text-3xl xl:text-4xl"
          >
            {{ fact.title }}
          </span>

          <p class="max-w-xs text-sm leading-relaxed text-muted">
            {{ fact.description }}
          </p>
        </div>
      </motion.div>
    </motion.div>
  </section>
</template>
