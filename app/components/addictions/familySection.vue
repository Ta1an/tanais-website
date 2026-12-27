<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "../shared/eyebrow.vue";
import { fadeUp, fadeScale, stagger, motionViewport } from "~/utils/motion";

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
  <section
    id="family"
    class="grid scroll-mt-32 items-center gap-content"
    :class="image ? 'lg:grid-cols-[0.9fr_1.1fr]' : 'lg:grid-cols-2'"
  >
    <!-- Photography -->
    <motion.figure
      v-if="image"
      :variants="fadeScale"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-col gap-element-sm"
    >
      <div
        class="aspect-[4/3] overflow-hidden rounded-outer bg-neutral lg:aspect-[4/5]"
      >
        <img
          :src="image"
          alt=""
          loading="lazy"
          decoding="async"
          class="size-full object-cover"
        />
      </div>

      <figcaption class="flex justify-between gap-3 text-xs text-muted">
        <span>Поддержка близких</span>
        <span>TANAIS / Family</span>
      </figcaption>
    </motion.figure>

    <!-- Alternative composition without photo -->
    <motion.div
      v-else
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-col items-start justify-center gap-element rounded-outer bg-primary/5 p-card"
    >
      <span class="text-xs font-medium uppercase tracking-wider text-primary">
        Поддержка близких
      </span>

      <span
        aria-hidden="true"
        class="font-heading text-8xl leading-none text-primary/25"
      >
        “
      </span>

      <span
        class="font-heading text-[clamp(1.75rem,3.5vw,3.5rem)] font-medium leading-[1.2]"
      >
        Заботясь о близком человеке, важно не забывать

        <span class="italic text-primary"> и о себе. </span>
      </span>

      <div class="h-px w-16 bg-primary/40" />
    </motion.div>

    <!-- Main content -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex min-w-0 flex-col items-start gap-element"
    >
      <motion.div :variants="fadeUp">
        <Eyebrow text="Если зависимость у близкого" />
      </motion.div>

      <motion.h2 :variants="fadeUp">
        Помощь нужна не только человеку

        <span class="italic text-primary"> с зависимостью. </span>
      </motion.h2>

      <motion.p :variants="fadeUp" class="max-w-xl">
        Контроль, финансовая помощь, спасательство и постоянные проверки часто
        возникают из желания помочь близкому человеку.
      </motion.p>

      <motion.p :variants="fadeUp" class="max-w-xl">
        При этом родственники сами могут испытывать тревогу, эмоциональное
        истощение и трудности с сохранением личных границ.
      </motion.p>

      <!-- Questions -->
      <motion.ul
        :variants="stagger(0.08)"
        class="flex w-full flex-col border-t border-border"
      >
        <motion.li
          v-for="question in questions"
          :key="question"
          :variants="fadeUp"
          class="flex items-start gap-3 border-b border-border py-5"
        >
          <Icon
            name="tabler:check"
            class="mt-0.5 size-5 shrink-0 text-primary"
            aria-hidden="true"
          />

          <span>{{ question }}</span>
        </motion.li>
      </motion.ul>

      <!-- Action -->
      <motion.div :variants="fadeUp">
        <NuxtLink
          to="/directions/codependency"
          class="button button-primary group"
        >
          Подробнее о созависимости

          <Icon
            name="tabler:arrow-up-right"
            class="size-5 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </NuxtLink>
      </motion.div>
    </motion.div>
  </section>
</template>
