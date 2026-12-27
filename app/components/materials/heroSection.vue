<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "~/components/shared/eyebrow.vue";

import { fadeUp, stagger } from "~/utils/motion";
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
      <Eyebrow text="Библиотека материалов" />

      <span class="text-xs uppercase tracking-wider text-muted">
        TANAIS / Journal
      </span>
    </motion.div>

    <!-- Main heading -->
    <motion.div
      :variants="stagger(0.12, 0.1)"
      initial="hidden"
      animate="visible"
      class="mx-auto flex max-w-5xl flex-col items-center gap-element py-6 text-center lg:py-12"
    >
      <motion.div
        :variants="fadeUp"
        class="flex size-16 items-center justify-center rounded-full border border-primary/15 bg-primary/5 text-primary"
      >
        <Icon name="tabler:books" class="size-8" aria-hidden="true" />
      </motion.div>

      <motion.h1 :variants="fadeUp">
        Понять происходящее

        <span class="block italic text-primary"> немного глубже. </span>
      </motion.h1>

      <motion.p :variants="fadeUp" class="max-w-2xl">
        Образовательное пространство о психологии, зависимом поведении,
        эмоциональном состоянии, отношениях и поддержке близких.
      </motion.p>
    </motion.div>

    <!-- Editorial footer -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      animate="visible"
      class="flex flex-wrap items-center justify-between gap-element-sm border-t border-border pt-5"
    >
      <span class="text-xs text-muted">
        Психология · Понимание · Поддержка
      </span>

      <a
        href="#library"
        class="group flex items-center gap-3 text-sm font-medium text-primary"
      >
        К библиотеке

        <Icon
          name="tabler:arrow-down"
          class="size-4 transition-transform duration-300 motion-safe:group-hover:translate-y-1"
          aria-hidden="true"
        />
      </a>
    </motion.div>
  </section>
</template>
