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
          <SharedEyebrow text="От понимания к практике" />
        </motion.div>

        <motion.h2 :variants="fadeUp">
          Как этот подход
          <span class="text-primary"> проявляется в работе. </span>
        </motion.h2>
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
      class="grid gap-card md:grid-cols-2"
    >
      <motion.article
        v-for="(principle, index) in principles"
        :key="principle.id"
        :variants="fadeUp"
        class="group flex flex-col gap-element border-t border-border py-6"
      >
        <!-- Index and icon -->
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium tabular-nums text-primary">
            {{ String(index + 1).padStart(2, "0") }} /
          </span>

          <SharedIconBox :name="principle.icon" size="h4" />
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
  </section>
</template>
