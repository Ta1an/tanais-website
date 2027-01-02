<script setup lang="ts">
import { motion } from "motion-v";

import {
  fadeUp,
  stagger,
  motionViewport,
  containerVariants,
} from "~/utils/motion";

import type { StepsSection } from "~/types/direction-detail";

defineProps<{
  section: StepsSection;
}>();

const { initial, animate, whileInView } = useRevealMotion();
</script>

<template>
  <motion.section
    :variants="containerVariants"
    :initial="initial"
    :animate="animate"
    :while-in-view="whileInView"
    :in-view-options="motionViewport.default"
    id="cycle"
    class="grid items-start gap-content lg:grid-cols-[0.9fr_1.1fr] bg-secondary"
  >
    <!-- Introduction -->
    <motion.div
      :variants="stagger(0.1)"
      class="flex flex-col items-start gap-element"
    >
      <motion.div :variants="fadeUp">
        <SharedEyebrow variant="light" :text="section.eyebrow" />
      </motion.div>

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
    </motion.div>

    <!-- Steps -->
    <ol class="flex flex-col border-t border-white/15">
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
        <div class="flex flex-col gap-element-sm">
          <div class="flex items-center gap-3">
            <Icon
              :name="item.icon"
              class="size-5 shrink-0 text-white/60"
              aria-hidden="true"
            />

            <h3 class="text-white">
              {{ item.title }}
            </h3>
          </div>

          <p class="max-w-xl text-white/80">
            {{ item.text }}
          </p>
        </div>
      </motion.li>
    </ol>
  </motion.section>
</template>
