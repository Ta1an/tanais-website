<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "~/components/shared/eyebrow.vue";

import {
  fadeUp,
  stagger,
  motionViewport,
  containerVariants,
} from "~/utils/motion";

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

const { initial, animate, whileInView } = useRevealMotion();
</script>

<template>
  <motion.section
    :id="variant"
    :variants="containerVariants"
    :initial="initial"
    :animate="animate"
    :while-in-view="whileInView"
    :in-view-options="motionViewport.default"
    class="grid items-start"
    :class="{
      'lg:grid-cols-[0.85fr_1.15fr]':
        variant === 'mechanisms' || variant === 'work',
    }"
  >
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1)"
      class="flex flex-col items-start gap-element"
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
      class="grid"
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
        :class="{
          'flex flex-col gap-element card': variant === 'situations',

          'grid grid-cols-[auto_minmax(0,1fr)] items-start gap-element border-b border-border py-6':
            variant === 'mechanisms',

          'relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-element':
            variant === 'work',
        }"
      >
        <!-- Situation icon -->
        <SharedIconBox v-if="variant === 'situations'" :name="item.icon" />

        <!-- Mechanism icon -->
        <SharedIconBox v-else-if="variant === 'mechanisms'" :name="item.icon" />

        <!-- Work step -->
        <div v-else class="relative flex h-full flex-col items-center">
          <span
            class="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-bg text-sm font-medium text-primary"
          >
            {{ getNumber(item, index) }}
          </span>

          <span
            v-if="index < section.items.length - 1"
            class="absolute left-1/2 top-12 -bottom-6 w-px bg-primary/20"
            aria-hidden="true"
          />
        </div>

        <!-- Content -->
        <div
          class="flex flex-col items-start gap-element-sm"
          :class="{ 'pb-6': variant === 'work' }"
        >
          <span
            v-if="variant === 'work'"
            class="text-xs uppercase tracking-wider text-primary"
          >
            Этап {{ getNumber(item, index) }}
          </span>

          <h4>
            {{ item.title }}
          </h4>

          <p class="max-w-xl">
            {{ item.text }}
          </p>
        </div>
      </motion.article>
    </div>
  </motion.section>
</template>
