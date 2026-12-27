<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "../shared/eyebrow.vue";
import { fadeUp, stagger, motionViewport } from "~/utils/motion";

const mechanisms = [
  {
    icon: "tabler:bolt",
    title: "Подкрепление",
    text: "Поведение закрепляется за счёт кратковременного облегчения, возбуждения или награды.",
  },
  {
    icon: "tabler:mood-sad",
    title: "Эмоциональная регуляция",
    text: "Зависимое поведение может становиться способом снижать напряжение, тревогу, скуку или внутренний дискомфорт.",
  },
  {
    icon: "tabler:brain",
    title: "Автоматизация поведения",
    text: "Повторяющийся сценарий постепенно начинает запускаться привычными ситуациями и триггерами.",
  },
  {
    icon: "tabler:users",
    title: "Среда и отношения",
    text: "Семейные реакции, доступ к деньгам, контроль и спасательство могут влиять на сохранение зависимого цикла.",
  },
];
</script>

<template>
  <section
    id="mechanisms"
    class="grid scroll-mt-32 items-start gap-content lg:grid-cols-[0.9fr_1.1fr]"
  >
    <!-- Sticky introduction -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex min-w-0 flex-col items-start gap-element lg:sticky lg:top-32"
    >
      <motion.div :variants="fadeUp">
        <Eyebrow text="Понимание механизмов" />
      </motion.div>

      <motion.h2 :variants="fadeUp">
        Почему проблема

        <span class="block italic text-primary"> может повторяться? </span>
      </motion.h2>

      <motion.p :variants="fadeUp" class="max-w-lg">
        Форма зависимости может отличаться. Но важно понять процессы, которые
        поддерживают её в конкретной ситуации.
      </motion.p>

      <!-- Abstract repetition illustration -->
      <motion.figure
        :variants="fadeUp"
        class="flex w-full max-w-sm flex-col gap-element-sm rounded-outer bg-primary/5 p-card"
      >
        <svg
          viewBox="0 0 320 160"
          fill="none"
          class="w-full text-primary"
          aria-hidden="true"
        >
          <!-- Decorative lines -->
          <path
            v-for="y in [40, 80, 120]"
            :key="y"
            :d="`M10 ${y} H310`"
            stroke="currentColor"
            stroke-width="0.8"
            stroke-dasharray="3 5"
            opacity="0.2"
          />

          <!-- Abstract area -->
          <path
            d="M10 120
               C45 120 65 30 110 30
               S165 120 210 120
               S265 30 310 30
               V150 H10 Z"
            fill="currentColor"
            opacity="0.07"
          />

          <!-- Repeating pattern -->
          <path
            d="M10 120
               C45 120 65 30 110 30
               S165 120 210 120
               S265 30 310 30"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />

          <circle
            v-for="point in [
              { x: 10, y: 120 },
              { x: 110, y: 30 },
              { x: 210, y: 120 },
              { x: 310, y: 30 },
            ]"
            :key="point.x"
            :cx="point.x"
            :cy="point.y"
            r="5"
            fill="currentColor"
          />
        </svg>

        <figcaption class="text-xs text-muted">
          Условная иллюстрация повторяющихся моделей поведения, не клинический
          график.
        </figcaption>
      </motion.figure>

      <motion.div :variants="fadeUp">
        <NuxtLink
          to="/about#approach"
          class="group flex items-center gap-3 text-sm font-medium text-primary"
        >
          Подробнее о нашем подходе

          <Icon
            name="tabler:arrow-up-right"
            class="size-5 shrink-0 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </NuxtLink>
      </motion.div>
    </motion.div>

    <!-- Mechanism notes -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex min-w-0 flex-col border-t border-border"
    >
      <motion.article
        v-for="(item, index) in mechanisms"
        :key="item.title"
        :variants="fadeUp"
        class="flex flex-col gap-element border-b border-border py-8 lg:py-10"
      >
        <!-- Index and icon -->
        <div class="flex items-center justify-between gap-4">
          <span class="text-xs font-medium tabular-nums text-primary">
            {{ String(index + 1).padStart(2, "0") }} / Механизм
          </span>

          <div
            class="flex size-12 items-center justify-center rounded-full bg-primary/5 text-primary"
          >
            <Icon :name="item.icon" class="size-6" aria-hidden="true" />
          </div>
        </div>

        <!-- Content -->
        <div class="flex flex-col gap-element-sm">
          <h3 class="font-heading text-2xl font-medium sm:text-3xl">
            {{ item.title }}
          </h3>

          <p class="max-w-xl">
            {{ item.text }}
          </p>
        </div>
      </motion.article>

      <!-- Closing note -->
      <motion.div :variants="fadeUp" class="flex flex-col gap-element-sm pt-8">
        <span class="font-heading text-xl italic text-primary">
          Похожие проявления не всегда означают одинаковые механизмы.
        </span>

        <p class="text-sm">
          Именно поэтому психологическая работа начинается с индивидуального
          разбора ситуации.
        </p>
      </motion.div>
    </motion.div>
  </section>
</template>
