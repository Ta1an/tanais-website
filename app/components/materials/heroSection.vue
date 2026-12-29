<script setup lang="ts">
import { motion } from "motion-v";

import { fadeUp, stagger } from "~/utils/motion";
</script>

<template>
  <section class="pt-section">
    <!-- Main heading -->
    <motion.div
      :variants="stagger(0.12, 0.1)"
      initial="hidden"
      animate="visible"
      class="mx-auto flex max-w-5xl flex-col items-center gap-element text-center"
    >
      <motion.div :variants="fadeUp">
        <SharedEyebrow text="Библиотека материалов" />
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
  </section>
</template>
