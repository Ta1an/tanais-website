<script setup lang="ts">
import { computed } from "vue";
import { motion } from "motion-v";

import Eyebrow from "~/components/shared/eyebrow.vue";

import { fadeUp, fadeScale, stagger } from "~/utils/motion";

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
</script>

<template>
  <section class="pt-section flex flex-col gap-content">
    <!-- Editorial heading -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      animate="visible"
      class="flex flex-wrap items-center justify-between gap-element-sm border-b border-border pb-6"
    >
      <Eyebrow :text="hero.eyebrow" />

      <span class="text-xs uppercase tracking-wider text-muted">
        TANAIS / Psychology
      </span>
    </motion.div>

    <!-- Main composition -->
    <div class="grid items-center gap-content lg:grid-cols-[1.1fr_0.9fr]">
      <!-- Content -->
      <motion.div
        :variants="stagger(0.1, 0.1)"
        initial="hidden"
        animate="visible"
        class="flex min-w-0 flex-col items-start gap-element"
      >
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
          <NuxtLink
            :to="hero.primaryButton?.to ?? '/contacts'"
            class="button button-primary group"
          >
            {{ hero.primaryButton?.text ?? "Обсудить ситуацию" }}

            <Icon
              :name="hero.primaryButton?.icon ?? 'tabler:arrow-up-right'"
              class="size-5 shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </NuxtLink>

          <NuxtLink
            v-if="hero.secondaryButton"
            :to="hero.secondaryButton.to ?? '#situations'"
            class="button button-outline"
          >
            {{ hero.secondaryButton.text }}

            <Icon
              v-if="hero.secondaryButton.icon"
              :name="hero.secondaryButton.icon"
              class="size-5 shrink-0"
              aria-hidden="true"
            />
          </NuxtLink>
        </motion.div>
      </motion.div>

      <!-- Visual composition -->
      <motion.div
        :variants="fadeScale"
        initial="hidden"
        animate="visible"
        class="flex min-w-0 flex-col gap-element overflow-hidden rounded-outer bg-primary/5 p-card"
      >
        <!-- Optional photograph -->
        <div
          v-if="hero.image"
          class="aspect-[4/3] overflow-hidden rounded-outer bg-neutral"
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
            <div
              class="absolute inset-0 rounded-full border border-primary/15"
            />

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
    </div>

    <!-- Footer -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      animate="visible"
      class="flex flex-wrap items-center justify-between gap-element-sm border-t border-border pt-5"
    >
      <span class="text-xs text-muted">
        Центр психологической помощи / Алматы
      </span>

      <a
        href="#situations"
        class="group flex items-center gap-3 text-sm font-medium text-primary"
      >
        Подробнее о направлении

        <Icon
          name="tabler:arrow-down"
          class="size-4 transition-transform motion-safe:group-hover:translate-y-1"
          aria-hidden="true"
        />
      </a>
    </motion.div>
  </section>
</template>
