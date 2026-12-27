<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "~/components/shared/eyebrow.vue";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import type { RelatedConfig } from "~/types/direction-detail";

defineProps<{
  section: RelatedConfig;
}>();
</script>

<template>
  <section class="border-y border-border py-8 lg:py-12">
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
    >
      <NuxtLink
        :to="section.to"
        class="group grid items-center gap-content lg:grid-cols-[minmax(0,1fr)_auto]"
      >
        <!-- Content -->
        <div class="flex min-w-0 flex-col items-start gap-element">
          <motion.div :variants="fadeUp">
            <Eyebrow :text="section.eyebrow" />
          </motion.div>

          <motion.h2 :variants="fadeUp" class="max-w-3xl">
            {{ section.title }}

            <span v-if="section.accent" class="block italic text-primary">
              {{ section.accent }}
            </span>
          </motion.h2>

          <motion.p :variants="fadeUp" class="max-w-2xl">
            {{ section.text }}
          </motion.p>

          <motion.span
            :variants="fadeUp"
            class="text-sm font-medium text-primary"
          >
            {{ section.linkText }}
          </motion.span>
        </div>

        <!-- Navigation arrow -->
        <motion.div
          :variants="fadeUp"
          class="flex size-16 shrink-0 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white lg:size-28"
        >
          <Icon
            name="tabler:arrow-up-right"
            class="size-7 transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1 lg:size-12"
            aria-hidden="true"
          />
        </motion.div>
      </NuxtLink>
    </motion.div>
  </section>
</template>
