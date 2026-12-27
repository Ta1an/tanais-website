<script setup lang="ts">
import { motion } from "motion-v";
import { stagger, fadeUp, motionViewport } from "@/utils/motion";

const principles = [
  {
    id: "understanding",
    icon: "tabler:zoom-scan",
    title: "Не сводить человека к симптому",
    text: "Похожее проявление может поддерживаться разными механизмами. Поэтому мы сначала разбираем структуру ситуации.",
  },
  {
    id: "nervous-system",
    icon: "tabler:brain",
    title: "Учитывать работу нервной системы",
    text: "Эмоции, телесные реакции, мышление и поведение рассматриваются как взаимосвязанные процессы.",
  },
  {
    id: "environment",
    icon: "tabler:users",
    title: "Видеть влияние среды",
    text: "Особенно при зависимости важно учитывать отношения, семейную систему и привычные формы взаимодействия.",
  },
  {
    id: "individuality",
    icon: "tabler:route",
    title: "Не работать по одному шаблону",
    text: "Маршрут определяется исходя из состояния человека, запроса, истории проблемы и текущих задач.",
  },
];
</script>

<template>
  <section>
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="grid items-end gap-element lg:grid-cols-[1fr_0.8fr]"
    >
      <div class="flex flex-col items-start gap-element">
        <motion.div :variants="fadeUp">
          <Eyebrow text="От понимания к практике" />
        </motion.div>

        <motion.h3
          :variants="fadeUp"
          class="font-heading text-3xl font-medium lg:text-4xl"
        >
          Как этот подход
          <span class="text-primary"> проявляется в работе. </span>
        </motion.h3>
      </div>

      <motion.p :variants="fadeUp" class="max-w-lg lg:justify-self-end">
        Наши принципы помогают учитывать особенности конкретного человека, не
        ограничиваясь отдельными проявлениями проблемы.
      </motion.p>
    </motion.div>

    <!-- Practical principles -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid gap-x-12 md:grid-cols-2 xl:gap-x-20"
    >
      <motion.article
        v-for="(principle, index) in principles"
        :key="principle.id"
        :variants="fadeUp"
        class="group flex min-w-0 flex-col gap-element border-t border-border py-6 sm:py-8 lg:py-10"
      >
        <!-- Index and icon -->
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium tabular-nums text-primary">
            {{ String(index + 1).padStart(2, "0") }} /
          </span>

          <div
            class="flex size-12 items-center justify-center rounded-full bg-primary/5 text-primary transition-colors duration-300 group-hover:bg-primary/10"
          >
            <Icon :name="principle.icon" class="size-6" aria-hidden="true" />
          </div>
        </div>

        <!-- Content -->
        <div class="flex flex-col gap-element-sm">
          <h4 class="font-heading text-xl font-medium lg:text-2xl">
            {{ principle.title }}
          </h4>

          <p class="max-w-xl">
            {{ principle.text }}
          </p>
        </div>
      </motion.article>
    </motion.div>

    <!-- Transition to diagnostics -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-wrap items-center justify-between gap-element border-t border-border pt-6"
    >
      <p class="max-w-xl text-sm">
        Чтобы понять, какие процессы имеют значение в конкретной ситуации, мы
        начинаем с первичного разбора.
      </p>

      <a
        href="#diagnostics"
        class="group flex items-center gap-3 text-sm font-medium text-primary"
      >
        Как проходит первичный разбор

        <Icon
          name="tabler:arrow-down"
          class="size-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-y-1"
          aria-hidden="true"
        />
      </a>
    </motion.div>
  </section>
</template>
