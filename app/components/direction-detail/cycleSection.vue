<script setup lang="ts">
import { motion } from "motion-v";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import type { StepsSection } from "~/types/direction-detail";

defineProps<{
  section: StepsSection;
}>();
</script>

<template>
  <section
    id="cycle"
    class="flex scroll-mt-32 flex-col gap-content rounded-outer bg-surface-dark p-card text-white"
  >
    <div class="grid items-start gap-content lg:grid-cols-[0.9fr_1.1fr]">
      <!-- Introduction -->
      <motion.div
        :variants="stagger(0.1)"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="flex min-w-0 flex-col items-start gap-element"
      >
        <motion.span
          :variants="fadeUp"
          class="text-xs font-medium uppercase tracking-wider text-white/70"
        >
          {{ section.eyebrow }}
        </motion.span>

        <motion.h2 :variants="fadeUp" class="text-white">
          {{ section.title }}

          <span v-if="section.accent" class="block italic text-white/70">
            {{ section.accent }}
          </span>
        </motion.h2>

        <motion.p
          v-if="section.text"
          :variants="fadeUp"
          class="max-w-xl text-white/80"
        >
          {{ section.text }}
        </motion.p>

        <!-- Abstract cycle illustration -->
        <motion.div
          :variants="fadeUp"
          class="flex w-full justify-center"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 240 240"
            fill="none"
            class="w-full max-w-60 text-white/70"
          >
            <circle
              cx="120"
              cy="120"
              r="90"
              stroke="currentColor"
              stroke-dasharray="4 6"
              opacity="0.4"
            />

            <circle
              cx="120"
              cy="120"
              r="60"
              stroke="currentColor"
              opacity="0.15"
            />

            <path
              d="M120 30 A90 90 0 1 1 30 120"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />

            <path
              d="M20 134 L30 120 L44 130"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <circle cx="120" cy="120" r="10" fill="currentColor" />
          </svg>
        </motion.div>
      </motion.div>

      <!-- Steps -->
      <ol class="flex min-w-0 flex-col border-t border-white/15">
        <motion.li
          v-for="item in section.items"
          :key="item.number"
          :variants="fadeUp"
          initial="hidden"
          while-in-view="visible"
          :in-view-options="motionViewport.early"
          class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-element border-b border-white/15 py-6"
        >
          <!-- Step number -->
          <div
            class="flex size-12 items-center justify-center rounded-full border border-white/20 text-sm font-medium tabular-nums text-white/80"
          >
            {{ item.number }}
          </div>

          <!-- Step content -->
          <div class="flex min-w-0 flex-col gap-element-sm">
            <div class="flex items-center gap-3">
              <Icon
                :name="item.icon"
                class="size-5 shrink-0 text-white/60"
                aria-hidden="true"
              />

              <h3
                class="font-heading text-xl font-medium text-white sm:text-2xl"
              >
                {{ item.title }}
              </h3>
            </div>

            <p class="max-w-xl text-white/80">
              {{ item.text }}
            </p>
          </div>
        </motion.li>
      </ol>
    </div>

    <!-- Closing note -->
    <div class="flex items-start gap-3 border-t border-white/15 pt-6">
      <Icon
        name="tabler:refresh"
        class="mt-0.5 size-6 shrink-0 text-white/70"
        aria-hidden="true"
      />

      <p class="max-w-2xl text-sm text-white/70">
        Это упрощённая модель повторяющегося сценария. В реальной жизни
        последовательность и значение отдельных элементов могут различаться.
      </p>
    </div>
  </section>
</template>
