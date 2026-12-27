<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "../shared/eyebrow.vue";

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
    <!-- Editorial header -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      animate="visible"
      class="flex flex-wrap items-center justify-between gap-element-sm border-b border-border pb-6"
    >
      <Eyebrow text="Направления помощи" />

      <span class="text-xs font-medium uppercase tracking-wider text-muted">
        TANAIS / Directions
      </span>
    </motion.div>

    <!-- Main composition -->
    <motion.div
      :variants="stagger(0.12, 0.1)"
      initial="hidden"
      animate="visible"
      class="grid items-center gap-content lg:grid-cols-[1.4fr_0.6fr]"
    >
      <!-- Main content -->
      <div class="flex min-w-0 flex-col gap-element">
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
        class="flex min-w-0 flex-col gap-element-sm"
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

    <!-- Section footer -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      animate="visible"
      class="flex flex-wrap items-center justify-between gap-element-sm border-t border-border pt-5"
    >
      <div class="flex items-center gap-2 text-xs text-muted">
        <Icon
          name="tabler:map-pin"
          class="size-4 text-primary"
          aria-hidden="true"
        />

        Психологическая помощь в Алматы
      </div>

      <a
        href="#directions-catalog"
        class="group flex items-center gap-3 text-sm font-medium text-primary"
      >
        Все направления

        <Icon
          name="tabler:arrow-down"
          class="size-4 transition-transform duration-300 motion-safe:group-hover:translate-y-1"
          aria-hidden="true"
        />
      </a>
    </motion.div>
  </section>
</template>
