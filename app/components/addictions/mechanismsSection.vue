<script setup lang="ts">
import { motion } from "motion-v";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

const mechanisms = [
  {
    icon: "tabler:bolt",
    title: "Подкрепление",
    text: "Поведение закрепляется за счёт кратковременного облегчения, возбуждения или награды.",
  },
  {
    icon: "tabler:mood-sad",
    title: "Эмоциональная регуляция",
    text: "Зависимое поведение может становиться способом снижать напряжение, тревогу, скуку или внутренний дискомфорт.",
  },
  {
    icon: "tabler:brain",
    title: "Автоматизация поведения",
    text: "Повторяющийся сценарий постепенно начинает запускаться привычными ситуациями и триггерами.",
  },
  {
    icon: "tabler:users",
    title: "Среда и отношения",
    text: "Семейные реакции, доступ к деньгам, контроль и спасательство могут влиять на сохранение зависимого цикла.",
  },
];
</script>

<template>
  <section
    id="mechanisms"
    class="grid scroll-mt-32 items-start gap-content lg:grid-cols-[0.9fr_1.1fr] bg-surface"
  >
    <!-- Sticky introduction -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-col items-start gap-element lg:sticky lg:top-32"
    >
      <motion.div :variants="fadeUp">
        <SharedEyebrow text="Понимание механизмов" />
      </motion.div>

      <motion.h2 :variants="fadeUp">
        Почему проблема

        <span class="block italic text-primary"> может повторяться? </span>
      </motion.h2>

      <motion.p :variants="fadeUp" class="max-w-lg">
        Форма зависимости может отличаться. Но важно понять процессы, которые
        поддерживают её в конкретной ситуации.
      </motion.p>
    </motion.div>

    <!-- Mechanism notes -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-col border-t border-border"
    >
      <motion.article
        v-for="item in mechanisms"
        :key="item.title"
        :variants="fadeUp"
        class="flex flex-col gap-element border-b border-border py-8"
      >
        <SharedIconBox :name="item.icon" size="h3" />

        <!-- Content -->
        <div class="flex flex-col gap-element-sm">
          <h3>
            {{ item.title }}
          </h3>

          <p class="max-w-xl">
            {{ item.text }}
          </p>
        </div>
      </motion.article>

      <!-- Closing note -->
      <motion.div :variants="fadeUp" class="flex flex-col gap-element-sm pt-8">
        <span class="font-heading text-xl italic text-primary">
          Похожие проявления не всегда означают одинаковые механизмы.
        </span>

        <p class="text-sm">
          Именно поэтому психологическая работа начинается с индивидуального
          разбора ситуации.
        </p>
      </motion.div>
    </motion.div>
  </section>
</template>
