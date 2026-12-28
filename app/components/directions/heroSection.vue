<script setup lang="ts">
import { motion } from "motion-v";

import { fadeUp, stagger } from "~/utils/motion";

const navigation = [
  {
    number: "01",
    title: "Игровая зависимость",
    to: "/directions/addictions/gambling",
  },
  {
    number: "02",
    title: "Созависимость",
    to: "/directions/codependency",
  },
];
</script>

<template>
  <section class="pt-section flex flex-col gap-content">
    <motion.div
      :variants="stagger(0.12, 0.1)"
      initial="hidden"
      animate="visible"
      class="grid items-center gap-content lg:grid-cols-[1.4fr_0.6fr]"
    >
      <!-- Main content -->
      <div class="flex flex-col gap-element">
        <motion.div :variants="fadeUp" initial="hidden" animate="visible">
          <SharedEyebrow text="Направления помощи" />
        </motion.div>
        <motion.h1 :variants="fadeUp">
          У каждой ситуации —

          <span class="block italic text-primary">
            свой путь к изменениям.
          </span>
        </motion.h1>

        <motion.p :variants="fadeUp" class="max-w-2xl">
          Мы не подбираем психологическую помощь только по названию проблемы.
          Важно понять, что происходит с человеком, какие процессы поддерживают
          его состояние и какую роль играет окружающая среда.
        </motion.p>
      </div>

      <!-- Directions index -->
      <motion.nav
        :variants="stagger(0.08)"
        aria-label="Навигация по направлениям помощи"
        class="flex flex-col gap-element-sm"
      >
        <motion.span
          :variants="fadeUp"
          class="text-xs font-medium uppercase tracking-wider text-primary"
        >
          С чего начать
        </motion.span>

        <div class="flex flex-col border-t border-border">
          <motion.a
            v-for="item in navigation"
            :key="item.number"
            :href="item.to"
            :variants="fadeUp"
            class="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border py-5 transition-colors hover:text-primary"
          >
            <span class="text-xs font-medium tabular-nums text-primary/60">
              {{ item.number }}
            </span>

            <span class="font-medium">
              {{ item.title }}
            </span>

            <Icon
              name="tabler:arrow-down-right"
              class="size-5 shrink-0 text-primary transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </motion.a>
        </div>
      </motion.nav>
    </motion.div>
  </section>
</template>
