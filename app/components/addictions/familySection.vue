<script setup lang="ts">
import { motion } from "motion-v";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

defineProps<{
  image?: string;
}>();

const questions = [
  "Как поддерживать близкого, не контролируя каждый его шаг?",
  "Как сохранять собственные силы и личные границы?",
  "Как справляться с постоянной тревогой и напряжением?",
];
</script>

<template>
  <motion.section
    id="family"
    :variants="stagger(0.12)"
    initial="hidden"
    while-in-view="visible"
    :in-view-options="motionViewport.early"
    class="grid scroll-mt-32 items-center gap-content lg:grid-cols-[1.1fr_0.9fr]"
  >
    <!-- Content -->
    <motion.div
      :variants="fadeUp"
      class="flex flex-col items-start gap-element"
    >
      <SharedEyebrow text="Если зависимость у близкого" />

      <h2>
        Близким тоже

        <span class="block italic text-primary"> нужна поддержка. </span>
      </h2>

      <p class="max-w-xl">
        Жизнь рядом с зависимостью может сопровождаться постоянной тревогой,
        эмоциональным истощением и трудностями с сохранением личных границ.
      </p>

      <p class="max-w-xl">
        Заботясь о близком человеке, важно уделять внимание и собственному
        состоянию, потребностям и возможностям.
      </p>
    </motion.div>

    <!-- Family questions -->
    <motion.div
      :variants="fadeUp"
      class="flex min-w-0 flex-col gap-element rounded-outer bg-primary/5 p-card"
    >
      <!-- Optional image -->
      <img
        v-if="image"
        :src="image"
        alt=""
        loading="lazy"
        decoding="async"
        class="aspect-video w-full rounded-outer object-cover"
      />

      <h3>Вопросы, с которыми можно обратиться</h3>

      <!-- Questions -->
      <ol
        class="flex flex-col divide-y divide-primary/15 border-t border-primary/15"
      >
        <li
          v-for="(question, index) in questions"
          :key="question"
          class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-element-sm py-5 last:pb-0"
        >
          <span
            class="text-xs font-medium tabular-nums text-primary"
            aria-hidden="true"
          >
            {{ String(index + 1).padStart(2, "0") }}
          </span>

          <span>
            {{ question }}
          </span>
        </li>
      </ol>
    </motion.div>
  </motion.section>
</template>
