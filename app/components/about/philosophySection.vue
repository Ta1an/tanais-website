<script setup lang="ts">
import { motion } from "motion-v";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

const principles = [
  {
    id: "respect",
    title: "Без осуждения",
    description:
      "Мы относимся с уважением к человеку, его жизненному опыту, переживаниям и обстоятельствам, в которых он оказался.",
  },
  {
    id: "individuality",
    title: "Без шаблонов",
    description:
      "Каждая история индивидуальна. Важно учитывать особенности человека, а не пытаться подогнать его ситуацию под готовую схему.",
  },
  {
    id: "autonomy",
    title: "Без давления",
    description:
      "Мы уважаем самостоятельность человека, его решения и индивидуальный темп психологических изменений.",
  },
];
</script>

<template>
  <section id="philosophy" class="flex flex-col gap-content">
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.12)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="flex flex-col gap-element"
    >
      <SharedEyebrow text="Наша философия" />
      <!-- Decorative quotation mark -->
      <motion.div
        :variants="fadeUp"
        class="size-12 sm:size-16 md:size-20"
        aria-hidden="true"
        ><Icon
          name="tabler:quote-filled"
          class="size-12 sm:size-16 md:size-20 text-primary/20"
        />
      </motion.div>

      <!-- Main statement -->
      <motion.h2
        :variants="fadeUp"
        class="max-w-6xl font-heading text-[clamp(2.25rem,5vw,5.5rem)] tracking-tight"
      >
        Человек — это больше,
        <br class="hidden lg:block" />

        чем его трудности

        <span class="block italic text-primary"> и переживания. </span>
      </motion.h2>
    </motion.div>

    <!-- Editorial content -->
    <div class="grid items-start gap-content lg:grid-cols-[0.8fr_1.2fr]">
      <!-- Left statement -->
      <motion.div
        :variants="stagger(0.1)"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.medium"
        class="flex flex-col items-start gap-element-sm border-l-2 border-primary/40 py-2 pl-6"
      >
        <motion.span
          :variants="fadeUp"
          class="text-xs font-medium uppercase tracking-wider text-primary"
        >
          В основе нашей работы
        </motion.span>

        <motion.h3 :variants="fadeUp">
          Понимать,
          <span class="block"> а не оценивать. </span>
        </motion.h3>
      </motion.div>

      <!-- Right content -->
      <motion.div
        :variants="stagger(0.1)"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.medium"
        class="flex max-w-3xl flex-col gap-element"
      >
        <motion.p :variants="fadeUp">
          Мы рассматриваем психологические трудности в контексте всей жизни
          человека — его опыта, отношений, эмоционального состояния и окружающей
          среды.
        </motion.p>

        <motion.p :variants="fadeUp">
          За зависимым поведением, тревогой или повторяющимися трудностями могут
          стоять сложные внутренние процессы, которые важно понять, прежде чем
          искать способы их изменения.
        </motion.p>

        <motion.p :variants="fadeUp">
          Для нас важно не навязывать готовые решения, а помогать человеку лучше
          понимать себя, свои потребности и возможности, создавая условия для
          осознанных изменений.
        </motion.p>
      </motion.div>
    </div>

    <!-- Principles -->
    <motion.div
      :variants="stagger(0.12)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid grid-cols-1 gap-card border-y border-border py-8 md:grid-cols-3"
    >
      <motion.article
        v-for="(principle, index) in principles"
        :key="principle.id"
        :variants="fadeUp"
        class="flex flex-col gap-element px-8"
        :class="[
          index > 0
            ? 'border-t border-border pt-8 md:border-l md:border-t-0 md:pt-0'
            : 'md:pl-0',

          index === principles.length - 1 ? 'md:pr-0' : '',
        ]"
      >
        <!-- Principle index -->
        <span class="text-xs font-medium tabular-nums text-primary">
          {{ String(index + 1).padStart(2, "0") }}
        </span>

        <!-- Principle title -->
        <h3>
          {{ principle.title }}
        </h3>

        <!-- Principle description -->
        <p class="max-w-sm text-sm">
          {{ principle.description }}
        </p>
      </motion.article>
    </motion.div>

    <!-- Transition to approach -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-wrap items-center justify-between gap-element"
    >
      <p class="max-w-xl text-sm">
        Эти принципы определяют то, как мы выстраиваем психологическую работу в
        TANAIS.
      </p>

      <SharedButton
        variant="link"
        icon="tabler:arrow-down"
        icon-class="icon-down"
        >Наш подход</SharedButton
      >
    </motion.div>
  </section>
</template>
