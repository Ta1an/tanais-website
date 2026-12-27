<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "~/components/shared/eyebrow.vue";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import type {
  CardsSection,
  StepsSection,
  InfoItem,
  StepItem,
} from "~/types/direction-detail";

const props = defineProps<{
  section: CardsSection | StepsSection;
  variant: "situations" | "mechanisms" | "work";
}>();

function getNumber(item: InfoItem | StepItem, index: number) {
  return "number" in item ? item.number : String(index + 1).padStart(2, "0");
}
</script>

<template>
  <section
    :id="variant"
    class="grid items-start gap-content scroll-mt-32"
    :class="{
      'lg:grid-cols-[0.85fr_1.15fr]':
        variant === 'mechanisms' || variant === 'work',
    }"
  >
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex min-w-0 flex-col items-start gap-element"
      :class="{ 'max-w-3xl': variant === 'situations' }"
    >
      <motion.div :variants="fadeUp">
        <Eyebrow :text="section.eyebrow" />
      </motion.div>

      <motion.h2 :variants="fadeUp">
        {{ section.title }}

        <span v-if="section.accent" class="block italic text-primary">
          {{ section.accent }}
        </span>
      </motion.h2>

      <motion.p v-if="section.text" :variants="fadeUp" class="max-w-xl">
        {{ section.text }}
      </motion.p>
    </motion.div>

    <!-- Content layout -->
    <div
      class="grid min-w-0"
      :class="{
        'gap-card md:grid-cols-2 xl:grid-cols-3': variant === 'situations',

        'border-t border-border': variant === 'mechanisms',

        'gap-element': variant === 'work',
      }"
    >
      <motion.article
        v-for="(item, index) in section.items"
        :key="`${index}-${item.title}`"
        :variants="fadeUp"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="min-w-0"
        :class="{
          'flex flex-col gap-element rounded-outer border border-border bg-neutral p-card':
            variant === 'situations',

          'grid grid-cols-[auto_minmax(0,1fr)] items-start gap-element border-b border-border py-6 lg:py-8':
            variant === 'mechanisms',

          'relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-element':
            variant === 'work',
        }"
      >
        <!-- Situation icon -->
        <div
          v-if="variant === 'situations'"
          class="flex items-center justify-between gap-3"
        >
          <div
            class="flex size-14 items-center justify-center rounded-full bg-primary/5 text-primary"
          >
            <Icon :name="item.icon" class="size-7" aria-hidden="true" />
          </div>

          <span class="text-xs tabular-nums text-primary/60">
            {{ getNumber(item, index) }} /
          </span>
        </div>

        <!-- Mechanism icon -->
        <div
          v-else-if="variant === 'mechanisms'"
          class="flex size-12 items-center justify-center rounded-full bg-primary/5 text-primary"
        >
          <Icon :name="item.icon" class="size-6" aria-hidden="true" />
        </div>

        <!-- Work step -->
        <div v-else class="relative flex h-full flex-col items-center">
          <span
            class="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-bg text-sm font-medium text-primary"
          >
            {{ getNumber(item, index) }}
          </span>

          <span
            v-if="index < section.items.length - 1"
            class="absolute left-1/2 top-12 bottom-0 w-px bg-primary/20"
            aria-hidden="true"
          />
        </div>

        <!-- Content -->
        <div
          class="flex min-w-0 flex-col items-start gap-element-sm"
          :class="{ 'pb-6': variant === 'work' }"
        >
          <span
            v-if="variant === 'work'"
            class="text-xs uppercase tracking-wider text-primary"
          >
            Этап {{ getNumber(item, index) }}
          </span>

          <h3 class="font-heading text-xl font-medium sm:text-2xl">
            {{ item.title }}
          </h3>

          <p class="max-w-xl">
            {{ item.text }}
          </p>
        </div>
      </motion.article>
    </div>
  </section>
</template>
