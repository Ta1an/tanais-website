<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "../shared/eyebrow.vue";
import { fadeUp, fadeScale, stagger } from "~/utils/motion";
</script>

<template>
  <section class="pt-section flex flex-col gap-content">
    <!-- Editorial header -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      animate="visible"
      class="flex flex-wrap items-center justify-between gap-element-sm border-b border-border pb-6"
    >
      <Eyebrow text="Психологическая помощь при зависимостях" />

      <span class="text-xs uppercase tracking-wider text-muted">
        TANAIS / Addictions
      </span>
    </motion.div>

    <!-- Main composition -->
    <motion.div
      :variants="stagger(0.12, 0.1)"
      initial="hidden"
      animate="visible"
      class="grid items-center gap-content lg:grid-cols-[1.2fr_0.8fr]"
    >
      <!-- Content -->
      <div class="flex min-w-0 flex-col items-start gap-element">
        <motion.h1 :variants="fadeUp">
          Зависимость —

          <span class="block italic text-primary">
            это не только поведение.
          </span>
        </motion.h1>

        <motion.p :variants="fadeUp" class="max-w-2xl">
          Мы рассматриваем зависимость как устойчивый цикл, в котором
          взаимодействуют эмоциональное состояние, привычные реакции, система
          подкрепления и окружающая среда.
        </motion.p>

        <motion.p :variants="fadeUp" class="max-w-2xl">
          Важно понимать, что поддерживает этот цикл и почему человеку бывает
          сложно изменить привычное поведение.
        </motion.p>

        <!-- Actions -->
        <motion.div
          :variants="fadeUp"
          class="flex flex-wrap items-center gap-element-sm"
        >
          <NuxtLink to="/contacts" class="button button-primary group">
            Обсудить ситуацию

            <Icon
              name="tabler:arrow-up-right"
              class="size-5 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </NuxtLink>

          <a href="#addiction-types" class="button button-outline">
            Изучить направления

            <Icon name="tabler:arrow-down" class="size-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <!-- Abstract visual -->
      <motion.figure
        :variants="fadeScale"
        class="mx-auto flex w-full max-w-100 flex-col items-center gap-element-sm"
      >
        <svg
          viewBox="0 0 320 320"
          fill="none"
          class="w-full max-w-70 text-primary sm:max-w-none"
          aria-hidden="true"
        >
          <circle
            v-for="radius in [60, 92, 125]"
            :key="radius"
            cx="160"
            cy="160"
            :r="radius"
            stroke="currentColor"
            stroke-width="1"
            opacity="0.25"
          />

          <circle cx="160" cy="160" r="44" fill="currentColor" opacity="0.08" />

          <path
            d="M160 35 A125 125 0 1 1 35 160"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />

          <path
            d="M25 174 L35 160 L49 170"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <circle
            v-for="point in [
              { x: 160, y: 35 },
              { x: 285, y: 160 },
              { x: 160, y: 285 },
            ]"
            :key="`${point.x}-${point.y}`"
            :cx="point.x"
            :cy="point.y"
            r="9"
            stroke="currentColor"
            stroke-width="1.5"
            class="fill-bg"
          />

          <text
            x="160"
            y="155"
            text-anchor="middle"
            fill="currentColor"
            font-size="13"
            class="font-body"
          >
            Зависимый
          </text>

          <text
            x="160"
            y="173"
            text-anchor="middle"
            fill="currentColor"
            font-size="13"
            class="font-body"
          >
            цикл
          </text>
        </svg>

        <figcaption class="text-center text-xs text-muted">
          Повторение · подкрепление · среда
        </figcaption>
      </motion.figure>
    </motion.div>

    <!-- Directions index -->
    <motion.nav
      :variants="stagger(0.08)"
      initial="hidden"
      animate="visible"
      aria-label="Виды зависимостей"
      class="grid border-y border-border sm:grid-cols-3"
    >
      <motion.div
        v-for="(item, index) in [
          { title: 'Игровая зависимость', to: '#addiction-types' },
          { title: 'Алкогольная зависимость', to: '#alcohol' },
          { title: 'Зависимость от ПАВ', to: '#substances' },
        ]"
        :key="item.title"
        :variants="fadeUp"
        class="min-w-0"
        :class="
          index > 0 ? 'border-t border-border sm:border-l sm:border-t-0' : ''
        "
      >
        <a
          :href="item.to"
          class="group flex h-full items-center justify-between gap-3 py-5 text-sm font-medium transition-colors hover:text-primary sm:px-5"
        >
          {{ item.title }}

          <Icon
            name="tabler:arrow-down-right"
            class="size-5 shrink-0 text-primary transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </motion.div>
    </motion.nav>
  </section>
</template>
