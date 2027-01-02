<script setup lang="ts">
import { motion } from "motion-v";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import type { HighlightConfig } from "~/types/direction-detail";

defineProps<{
  section: HighlightConfig;
}>();

const { initial, animate, whileInView } = useRevealMotion();
</script>

<template>
  <motion.section
    :variants="stagger(0.1)"
    :initial="initial"
    :animate="animate"
    :while-in-view="whileInView"
    :in-view-options="motionViewport.default"
    class="grid items-start gap-element rounded-outer bg-surface md:grid-cols-[auto_minmax(0,1fr)]"
  >
    <motion.div
      :variants="fadeUp"
      class="flex size-16 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-primary/5 text-primary sm:size-20"
    >
      <Icon :name="section.icon" class="size-8 sm:size-10" aria-hidden="true" />
    </motion.div>

    <div class="flex flex-col gap-element">
      <motion.span
        :variants="fadeUp"
        class="text-xs font-medium uppercase tracking-wider text-primary"
      >
        <SharedEyebrow text="Важно понимать" />
      </motion.span>

      <motion.h2 :variants="fadeUp" class="max-w-4xl">
        {{ section.title }}

        <span v-if="section.accent" class="block italic text-primary">
          {{ section.accent }}
        </span>
      </motion.h2>

      <motion.p :variants="fadeUp" class="max-w-3xl">
        {{ section.text }}
      </motion.p>
    </div>
  </motion.section>
</template>
