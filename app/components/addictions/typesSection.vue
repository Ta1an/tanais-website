<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "../shared/eyebrow.vue";
import { fadeUp, stagger, motionViewport } from "~/utils/motion";

const addictions = [
  {
    id: "alcohol",
    number: "02",
    icon: "tabler:bottle",
    title: "Алкогольная зависимость",
    subtitle: "Употребление · потеря контроля · срывы",
    text: "Работаем с психологическими и поведенческими механизмами, которые поддерживают повторяющееся употребление и возвращение к прежнему сценарию.",
  },
  {
    id: "substances",
    number: "03",
    icon: "tabler:pill",
    title: "Зависимость от ПАВ",
    subtitle: "Психоактивные вещества · срывы · восстановление",
    text: "Работа с зависимым поведением проводится как часть комплексного маршрута с учётом состояния человека и необходимых медицинских специалистов.",
  },
];
</script>

<template>
  <section class="flex flex-col gap-content">
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="grid items-end gap-element lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div class="flex flex-col items-start gap-element">
        <motion.div :variants="fadeUp">
          <Eyebrow text="Другие формы зависимости" />
        </motion.div>

        <motion.h2 :variants="fadeUp">
          Разные проявления.

          <span class="block italic text-primary">
            Индивидуальная работа.
          </span>
        </motion.h2>
      </div>

      <motion.p :variants="fadeUp" class="max-w-xl lg:justify-self-end">
        Проявления могут отличаться, но в каждом случае важно понять, что
        поддерживает повторение поведения и какие обстоятельства влияют на
        состояние человека.
      </motion.p>
    </motion.div>

    <!-- Addictions catalog -->
    <motion.div
      :variants="stagger(0.12)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-col border-t border-border"
    >
      <motion.article
        v-for="item in addictions"
        :id="item.id"
        :key="item.id"
        :variants="fadeUp"
        class="grid scroll-mt-32 items-center gap-element border-b border-border py-8 md:grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)_auto]"
      >
        <SharedIconBox :name="item.icon" />

        <!-- Content -->
        <div class="flex min-w-0 flex-col items-start gap-element-sm">
          <span
            class="text-xs font-medium uppercase tracking-wider text-primary"
          >
            {{ item.number }} {{ item.subtitle }}
          </span>

          <h3>
            {{ item.title }}
          </h3>

          <p class="max-w-2xl">
            {{ item.text }}
          </p>
        </div>

        <!-- Link -->
        <SharedButton
          icon-class="icon-diagonal"
          icon="tabler:arrow-up-right"
          variant="link"
        >
          Обсудить ситуацию
        </SharedButton>
      </motion.article>
    </motion.div>

    <!-- Medical care note -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex items-start gap-element-sm rounded-outer bg-primary/5 p-card-sm"
    >
      <Icon
        name="tabler:info-circle"
        class="mt-0.5 size-5 shrink-0 text-primary"
        aria-hidden="true"
      />

      <p class="max-w-3xl text-sm">
        Психологическая помощь не заменяет медицинскую помощь. При необходимости
        важно обратиться к профильным медицинским специалистам.
      </p>
    </motion.div>
  </section>
</template>
