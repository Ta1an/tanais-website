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
    description: "Программа с учётом человека и его семьи",
  },
];
</script>

<template>
  <section class="top-section">
    <!-- Main split: image left, content right -->
    <div class="grid items-center gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-12">
      <!-- Content comes first on mobile -->
      <motion.div
        :variants="stagger(0.12, 0.08)"
        initial="hidden"
        animate="visible"
        class="order-1 flex min-w-0 flex-col items-start gap-6 lg:order-2"
      >
        <motion.div :variants="fadeUp">
          <Eyebrow text="Психологическая помощь · Алматы" />
        </motion.div>

        <motion.h1 :variants="fadeUp">
          Игровая зависимость.
          <span class="text-primary"> Помощь начинается с понимания. </span>
        </motion.h1>

        <motion.p :variants="fadeUp">
          Когда обещания остановиться сменяются новыми срывами, важно
          разобраться в причинах. Помогаем человеку и его близким определить
          дальнейшие шаги.
        </motion.p>

        <motion.div :variants="fadeUp" class="flex w-full gap-4 flex-wrap">
          <NuxtLink
            to="/contacts"
            class="button button-primary group w-full sm:w-auto"
          >
            Обсудить ситуацию
            <Icon
              name="tabler:arrow-up-right"
              class="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </NuxtLink>

          <NuxtLink
            to="/directions/addictions/gambling"
            class="button button-outline group w-full sm:w-auto"
          >
            Как мы помогаем
            <Icon
              name="tabler:arrow-right"
              class="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </NuxtLink>
        </motion.div>

        <motion.div :variants="fadeUp" class="flex max-w-lg items-start gap-3">
          <Icon
            name="tabler:info-circle"
            class="mt-1 size-5 shrink-0 text-primary"
          />

          <p class="text-sm leading-relaxed text-fg-muted">
            Вы не обязаны справляться с этой ситуацией в одиночку. Начать
            разговор со специалистом можно уже сейчас.
          </p>
        </motion.div>
      </motion.div>

      <!-- Photo: natural composition, no decorative overlays -->
      <motion.figure
        :variants="fadeUp"
        initial="hidden"
        animate="visible"
        class="order-2 min-w-0 lg:order-1"
      >
        <div class="overflow-hidden rounded-outer bg-surface-soft">
          <img
            src="/img/hero-image.jpg"
            alt="Специалист TANAIS беседует с посетителем во время психологической консультации"
            fetchpriority="high"
            loading="eager"
            decoding="async"
            class="h-full w-full object-cover aspect-square"
          />
        </div>
      </motion.figure>
    </div>

    <!-- =================================
     About Center / Editorial Facts
     ================================= -->

    <motion.div
      :variants="fadeUp"
      initial="hidden"
      animate="visible"
      class="mt-14 border-t border-border pt-8 lg:mt-20"
    >
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        <!-- Intro -->
        <div class="flex flex-col items-start gap-3 lg:pr-8">
          <span
            class="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-primary"
          >
            О центре
          </span>

          <p class="max-w-[210px] text-sm leading-relaxed">
            TANAIS — центр психологической помощи в Алматы.
          </p>
        </div>

        <!-- Facts -->
        <div
          v-for="fact in centerFacts"
          :key="fact.title"
          class="flex flex-col gap-3 border-l border-border pl-5 sm:pl-6 lg:pl-8"
        >
          <h3
            class="font-heading text-xl font-semibold tracking-[-0.035em] text-text xl:text-2xl"
          >
            {{ fact.title }}
          </h3>

          <p class="max-w-[240px] text-sm leading-relaxed">
            {{ fact.description }}
          </p>
        </div>
      </div>
    </motion.div>
  </section>
</template>
