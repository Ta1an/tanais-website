<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "../shared/eyebrow.vue";

import { fadeUp, motionViewport, stagger } from "~/utils/motion";

const config = useRuntimeConfig();

const diagnosticImage = `${config.app.baseURL}img/about/interier.jpg`;

const diagnosticPoints = [
  {
    number: "01",
    title: "История",
    text: "Когда началась проблема, как развивалась и что происходило до неё.",
  },
  {
    number: "02",
    title: "Текущее состояние",
    text: "Какие проявления есть сейчас и насколько они влияют на повседневную жизнь.",
  },
  {
    number: "03",
    title: "Поддерживающие механизмы",
    text: "Что запускает и закрепляет знакомую реакцию или поведение.",
  },
  {
    number: "04",
    title: "Среда и отношения",
    text: "Как семья, окружение и жизненная ситуация взаимодействуют с проблемой.",
  },
  {
    number: "05",
    title: "Ресурсы",
    text: "Что уже помогает человеку и на какие внутренние и внешние опоры можно опираться.",
  },
  {
    number: "06",
    title: "Маршрут",
    text: "Какие задачи приоритетны и с чего целесообразно начать дальнейшую работу.",
  },
];
</script>

<template>
  <section id="diagnostics" class="flex scroll-mt-32 flex-col gap-content">
    <!-- Main composition -->
    <div class="grid items-start gap-content lg:grid-cols-[0.95fr_1.05fr]">
      <!-- Left column -->
      <motion.div
        :variants="stagger(0.1)"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="flex min-w-0 flex-col items-start gap-element"
      >
        <!-- Eyebrow -->
        <motion.div :variants="fadeUp">
          <Eyebrow text="Первый этап" />
        </motion.div>

        <!-- Heading -->
        <motion.h2 :variants="fadeUp">
          Прежде чем искать решение,

          <span class="italic text-primary"> важно понять ситуацию. </span>
        </motion.h2>

        <!-- Description -->
        <motion.p :variants="fadeUp" class="max-w-xl">
          Первичный разбор — это не попытка быстро присвоить человеку ярлык.
          Задача первой встречи — разобраться в происходящем, понять структуру
          проблемы и определить возможные дальнейшие шаги.
        </motion.p>

        <!-- Photography -->
        <motion.figure
          :variants="fadeUp"
          class="flex w-full flex-col gap-element-sm"
        >
          <div class="aspect-[4/3] overflow-hidden rounded-outer bg-neutral">
            <img
              :src="diagnosticImage"
              alt=""
              loading="lazy"
              decoding="async"
              class="size-full object-cover"
            />
          </div>

          <!-- Editorial caption -->
          <figcaption
            class="flex flex-wrap items-center justify-between gap-2 text-xs text-muted"
          >
            <span>Первичный разбор ситуации</span>

            <span class="uppercase tracking-wider"> TANAIS / Practice </span>
          </figcaption>
        </motion.figure>

        <!-- Editorial statement -->
        <motion.div
          :variants="fadeUp"
          class="border-l-2 border-primary/40 py-2 pl-5 sm:pl-6"
        >
          <span
            class="font-heading text-xl font-medium italic text-primary sm:text-2xl"
          >
            Не оценивать человека,
            <br />
            а понимать происходящее.
          </span>
        </motion.div>
      </motion.div>

      <!-- Right column -->
      <motion.div
        :variants="stagger(0.08)"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="flex min-w-0 flex-col gap-element"
      >
        <!-- List heading -->
        <motion.div
          :variants="fadeUp"
          class="flex items-center justify-between gap-4"
        >
          <span
            class="text-xs font-medium uppercase tracking-wider text-primary"
          >
            Что мы учитываем
          </span>

          <span class="text-xs tabular-nums text-muted"> 06 / Аспекты </span>
        </motion.div>

        <!-- Diagnostic aspects -->
        <ol class="flex flex-col border-t border-border">
          <motion.li
            v-for="point in diagnosticPoints"
            :key="point.number"
            :variants="fadeUp"
            class="group grid grid-cols-[auto_minmax(0,1fr)] items-start gap-5 border-b border-border py-6 sm:gap-6 lg:py-8"
          >
            <!-- Number -->
            <span
              class="mt-1 font-heading text-lg font-medium tabular-nums text-primary/60 sm:text-xl"
            >
              {{ point.number }}
            </span>

            <!-- Content -->
            <div class="flex min-w-0 flex-col gap-element-sm">
              <h3
                class="font-heading text-xl font-medium tracking-tight sm:text-2xl"
              >
                {{ point.title }}
              </h3>

              <p class="max-w-lg">
                {{ point.text }}
              </p>
            </div>
          </motion.li>
        </ol>

        <!-- Additional note -->
        <motion.div :variants="fadeUp" class="flex items-start gap-3">
          <Icon
            name="tabler:info-circle"
            class="mt-0.5 size-5 shrink-0 text-primary"
            aria-hidden="true"
          />

          <p class="max-w-lg text-sm">
            Содержание первичного разбора зависит от запроса человека, его
            состояния и индивидуальных обстоятельств.
          </p>
        </motion.div>
      </motion.div>
    </div>

    <!-- First meeting outcome -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid items-center gap-element rounded-outer bg-primary/5 p-card lg:grid-cols-[1fr_auto]"
    >
      <!-- Content -->
      <div class="flex flex-col items-start gap-element-sm">
        <motion.span
          :variants="fadeUp"
          class="text-xs font-medium uppercase tracking-wider text-primary"
        >
          Цель первой встречи
        </motion.span>

        <motion.h3
          :variants="fadeUp"
          class="font-heading text-2xl font-medium sm:text-3xl lg:text-4xl"
        >
          Больше понимания.

          <span class="italic text-primary"> Больше ясности. </span>
        </motion.h3>

        <motion.p :variants="fadeUp" class="max-w-2xl">
          Определить, какие задачи требуют внимания, какой формат
          психологической помощи может подойти человеку и с чего целесообразно
          начать дальнейшую работу.
        </motion.p>
      </div>

      <!-- Action -->
      <motion.div :variants="fadeUp" class="w-full sm:w-fit">
        <NuxtLink
          to="/contacts"
          class="button button-primary group w-full sm:w-fit"
        >
          Записаться на консультацию

          <Icon
            name="tabler:arrow-up-right"
            class="size-4 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </NuxtLink>
      </motion.div>
    </motion.div>
  </section>
</template>
