<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "../shared/eyebrow.vue";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

const situations = [
  {
    id: "personal",
    icon: "tabler:user",
    title: "Я переживаю из-за собственного игрового поведения",
    description:
      "Хочу разобраться в происходящем и понять, как изменить привычное поведение.",
    link: "Игровая зависимость",
    to: "/directions/addictions/gambling",
  },
  {
    id: "family",
    icon: "tabler:users-group",
    title: "Меня беспокоит зависимость близкого человека",
    description:
      "Не понимаю, как поддержать близкого, сохраняя собственные силы и личные границы.",
    link: "Помощь родственникам",
    to: "/directions/codependency",
  },
  {
    id: "uncertainty",
    icon: "tabler:message-circle",
    title: "Мне пока сложно понять, что происходит",
    description:
      "Хочу обсудить ситуацию со специалистом и определить, какая помощь может быть подходящей.",
    link: "Первичный разбор ситуации",
    to: "/about#diagnostics",
  },
];
</script>

<template>
  <section
    id="guidance"
    class="grid items-start gap-content lg:grid-cols-[0.85fr_1.15fr]"
  >
    <!-- Left content -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex min-w-0 flex-col items-start gap-element"
    >
      <motion.div :variants="fadeUp">
        <Eyebrow text="Помогаем сориентироваться" />
      </motion.div>

      <motion.h2 :variants="fadeUp">
        Не обязательно знать,

        <span class="italic text-primary"> как называется ваша проблема. </span>
      </motion.h2>

      <motion.p :variants="fadeUp" class="max-w-lg">
        Начать можно с того, что происходит в вашей жизни и что вас беспокоит.
        Не нужно самостоятельно определять диагноз или заранее выбирать формат
        работы.
      </motion.p>

      <motion.div
        :variants="fadeUp"
        class="flex max-w-md items-start gap-3 border-l-2 border-primary/30 py-2 pl-5"
      >
        <span class="font-heading text-lg italic text-primary">
          Понимание ситуации — уже важная часть первого шага.
        </span>
      </motion.div>
    </motion.div>

    <!-- Situations -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex min-w-0 flex-col border-t border-border"
    >
      <motion.article
        v-for="situation in situations"
        :key="situation.id"
        :variants="fadeUp"
        class="border-b border-border"
      >
        <NuxtLink
          :to="situation.to"
          class="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 py-6 sm:gap-5 lg:py-8"
        >
          <!-- Icon -->
          <div
            class="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/5 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white sm:size-12"
          >
            <Icon
              :name="situation.icon"
              class="size-5 sm:size-6"
              aria-hidden="true"
            />
          </div>

          <!-- Content -->
          <div class="flex min-w-0 flex-col gap-element-sm">
            <h3
              class="font-heading text-lg font-medium transition-colors group-hover:text-primary sm:text-xl lg:text-2xl"
            >
              {{ situation.title }}
            </h3>

            <p class="max-w-lg text-sm">
              {{ situation.description }}
            </p>

            <span class="text-sm font-medium text-primary">
              {{ situation.link }}
            </span>
          </div>

          <!-- Arrow -->
          <Icon
            name="tabler:arrow-up-right"
            class="mt-1 size-5 shrink-0 text-primary transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </NuxtLink>
      </motion.article>
    </motion.div>
  </section>
</template>
