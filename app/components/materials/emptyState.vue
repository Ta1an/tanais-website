<script setup lang="ts">
import { motion } from "motion-v";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import { materialFilters } from "~/data/materials";

const formats = materialFilters.filter((filter) => filter.value !== "all");
</script>

<template>
  <motion.div
    :variants="stagger(0.1)"
    initial="hidden"
    while-in-view="visible"
    :in-view-options="motionViewport.early"
    class="flex flex-col gap-content rounded-outer bg-primary/5 p-card"
  >
    <!-- Main composition -->
    <div class="grid items-center gap-content lg:grid-cols-[0.85fr_1.15fr]">
      <!-- Illustration -->
      <motion.div
        :variants="fadeUp"
        class="flex items-center justify-center"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 320 300"
          fill="none"
          class="w-full max-w-80 text-primary"
        >
          <!-- Background circles -->
          <circle
            cx="160"
            cy="150"
            r="130"
            stroke="currentColor"
            stroke-dasharray="3 6"
            opacity="0.2"
          />

          <circle
            cx="160"
            cy="150"
            r="100"
            stroke="currentColor"
            opacity="0.15"
          />

          <!-- Back cover -->
          <g transform="rotate(10 160 150)">
            <rect
              x="85"
              y="47"
              width="150"
              height="210"
              rx="6"
              fill="currentColor"
              fill-opacity="0.12"
              stroke="currentColor"
              stroke-opacity="0.3"
            />
          </g>

          <!-- Main journal -->
          <g transform="rotate(-10 160 150)">
            <rect
              x="85"
              y="40"
              width="150"
              height="210"
              rx="5"
              class="fill-bg"
              stroke="currentColor"
              stroke-opacity="0.55"
            />

            <!-- Binding -->
            <path d="M100 40 V250" stroke="currentColor" stroke-opacity="0.2" />

            <!-- Journal title -->
            <text
              x="166"
              y="82"
              text-anchor="middle"
              font-size="19"
              fill="currentColor"
              class="font-heading"
            >
              TANAIS
            </text>

            <text
              x="166"
              y="101"
              text-anchor="middle"
              font-size="9"
              letter-spacing="3"
              fill="currentColor"
            >
              JOURNAL
            </text>

            <!-- Abstract artwork -->
            <circle
              v-for="radius in [19, 32, 45]"
              :key="radius"
              cx="166"
              cy="162"
              :r="radius"
              stroke="currentColor"
              stroke-opacity="0.4"
            />

            <circle
              cx="166"
              cy="162"
              r="7"
              fill="currentColor"
              fill-opacity="0.8"
            />

            <!-- Bottom label -->
            <path
              d="M140 225 H192"
              stroke="currentColor"
              stroke-opacity="0.4"
            />
          </g>
        </svg>
      </motion.div>

      <!-- Content -->
      <div class="flex min-w-0 flex-col items-start gap-element">
        <motion.div
          :variants="fadeUp"
          class="flex items-center gap-2 rounded-full border border-primary/15 px-4 py-2"
        >
          <span class="size-2 rounded-full bg-primary" />

          <span class="text-xs font-medium text-primary">
            Раздел в разработке
          </span>
        </motion.div>

        <motion.h2 :variants="fadeUp">
          Готовим

          <span class="block italic text-primary"> первые материалы. </span>
        </motion.h2>

        <motion.p :variants="fadeUp" class="max-w-xl">
          Мы создаём пространство, в котором можно будет лучше познакомиться с
          психологическими процессами, понять механизмы зависимого поведения и
          узнать больше о поддержке себя и близких.
        </motion.p>

        <motion.p :variants="fadeUp" class="max-w-xl">
          А пока вы можете познакомиться с направлениями работы центра TANAIS.
        </motion.p>

        <motion.div :variants="fadeUp">
          <NuxtLink to="/directions" class="button button-outline group">
            Направления помощи

            <Icon
              name="tabler:arrow-up-right"
              class="size-5 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </NuxtLink>
        </motion.div>
      </div>
    </div>

    <!-- Planned formats -->
    <motion.div
      :variants="fadeUp"
      class="flex flex-col gap-element border-t border-primary/15 pt-6"
    >
      <span class="text-xs uppercase tracking-wider text-primary">
        Планируемые форматы
      </span>

      <div class="grid grid-cols-2 gap-card sm:grid-cols-4">
        <div
          v-for="format in formats"
          :key="format.value"
          class="flex items-center gap-3"
        >
          <div
            class="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/15 text-primary"
          >
            <Icon :name="format.icon" class="size-5" aria-hidden="true" />
          </div>

          <span class="text-sm font-medium">
            {{ format.label }}
          </span>
        </div>
      </div>
    </motion.div>
  </motion.div>
</template>
