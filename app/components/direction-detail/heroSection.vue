<script setup lang="ts">
import { computed } from "vue";
import { motion } from "motion-v";

import { fadeUp, stagger, containerVariants } from "~/utils/motion";

import type { HeroConfig } from "~/types/direction-detail";

const props = defineProps<{
  hero: HeroConfig;
}>();

const positions = {
  "top-left": 0,
  "top-right": 1,
  "bottom-left": 2,
  "bottom-right": 3,
};

const callouts = computed(() =>
  [...(props.hero.callouts ?? [])].sort(
    (a, b) => positions[a.position] - positions[b.position],
  ),
);

const { initial, animate } = useRevealMotion("mount");
</script>

<template>
  <motion.section
    :variants="containerVariants"
    :initial="initial"
    :animate="animate"
    class="pt-section grid items-center gap-content lg:grid-cols-[1.1fr_0.9fr]"
  >
    <!-- Content -->
    <motion.div
      :variants="stagger(0.1, 0.1)"
      initial="hidden"
      animate="visible"
      class="flex flex-col items-start gap-element"
    >
      <motion.div :variants="fadeUp">
        <SharedEyebrow :text="hero.eyebrow" />
      </motion.div>
      <motion.h1 :variants="fadeUp">
        {{ hero.title }}

        <span class="block italic text-primary">
          {{ hero.accent }}
        </span>
      </motion.h1>

      <motion.p :variants="fadeUp" class="max-w-2xl">
        {{ hero.intro }}
      </motion.p>

      <!-- Actions -->
      <motion.div
        :variants="fadeUp"
        class="flex flex-wrap items-center gap-element-sm"
      >
        <SharedButton
          icon="tabler:arrow-up-right"
          icon-class="icon-diagonal"
          :to="hero.primaryButton?.to ?? '/contacts'"
        >
          Обсудить ситуацию
        </SharedButton>
        <SharedButton
          icon="tabler:arrow-down"
          variant="outline"
          :to="hero.secondaryButton?.to ?? '/directions/gambling#cycle'"
          >Как работает игровой цикл</SharedButton
        >
      </motion.div>
    </motion.div>

    <!-- Visual composition -->
    <motion.div
      initial="hidden"
      animate="visible"
      class="flex flex-col gap-element overflow-hidden rounded-outer bg-primary/10 p-card"
    >
      <!-- Optional photograph -->
      <div
        v-if="hero.image"
        class="aspect-4/3 overflow-hidden rounded-outer bg-neutral"
      >
        <img
          :src="hero.image.src"
          :alt="hero.image.alt ?? ''"
          fetchpriority="high"
          decoding="async"
          class="size-full object-cover"
        />
      </div>

      <!-- Abstract visual -->
      <div v-else class="flex items-center justify-center" aria-hidden="true">
        <!-- Gambling -->
        <svg
          v-if="hero.visual === 'cycle'"
          viewBox="0 0 320 260"
          fill="none"
          class="w-full max-w-90 text-primary"
        >
          <circle
            v-for="radius in [44, 72, 100]"
            :key="radius"
            cx="160"
            cy="130"
            :r="radius"
            stroke="currentColor"
            stroke-width="1"
            opacity="0.25"
          />

          <path
            d="M160 30 A100 100 0 1 1 60 130"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />

          <path
            d="M50 144 L60 130 L74 140"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <circle cx="160" cy="130" r="14" fill="currentColor" />
        </svg>

        <!-- Codependency -->
        <svg
          v-else-if="hero.visual === 'relationships'"
          viewBox="0 0 320 260"
          fill="none"
          class="w-full max-w-90 text-primary"
        >
          <path
            d="M160 55 A85 85 0 0 1 160 205
                 A85 85 0 0 1 160 55"
            fill="currentColor"
            opacity="0.12"
          />

          <circle
            cx="120"
            cy="130"
            r="85"
            stroke="currentColor"
            stroke-width="1.5"
          />

          <circle
            cx="200"
            cy="130"
            r="85"
            stroke="currentColor"
            stroke-width="1.5"
          />

          <circle
            v-for="x in [120, 200]"
            :key="x"
            :cx="x"
            cy="130"
            r="8"
            fill="currentColor"
          />
        </svg>

        <!-- Default visual -->
        <div
          v-else
          class="relative flex aspect-square w-full max-w-64 items-center justify-center"
        >
          <div class="absolute inset-0 rounded-full border border-primary/15" />

          <div
            class="absolute inset-[15%] rounded-full border border-primary/20"
          />

          <div
            class="flex aspect-square w-1/2 items-center justify-center rounded-full bg-primary/10 text-primary"
          >
            <Icon :name="hero.icon" class="size-14 sm:size-16" />
          </div>
        </div>
      </div>

      <!-- Callouts -->
      <div v-if="callouts.length" class="grid gap-card sm:grid-cols-2">
        <div
          v-for="callout in callouts"
          :key="`${callout.label}-${callout.text}`"
          class="flex min-w-0 flex-col gap-element-sm rounded-2xl border border-primary/10 bg-bg p-card-sm"
        >
          <span class="text-xs uppercase tracking-wider text-primary">
            {{ callout.label }}
          </span>

          <span class="font-medium">
            {{ callout.text }}
          </span>
        </div>
      </div>
    </motion.div>
  </motion.section>
</template>
