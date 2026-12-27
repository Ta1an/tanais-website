<script setup lang="ts">
import { motion } from "motion-v";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

const situations = [
  "Снова возвращаюсь к игре, хотя решил остановиться.",
  "Скрываю происходящее от близких.",
  "Пытаюсь отыграть потерянные деньги.",
  "Не понимаю, почему теряю контроль.",
];

const tags = ["Лудомания", "Ставки", "Казино", "Срывы"];
</script>

<template>
  <section id="addiction-types" class="scroll-mt-32">
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-col gap-content rounded-outer bg-surface-dark p-card text-white"
    >
      <!-- Header -->
      <motion.div
        :variants="fadeUp"
        class="flex flex-wrap items-center justify-between gap-element-sm"
      >
        <span
          class="text-xs font-medium uppercase tracking-wider text-white/70"
        >
          01 / Ключевая специализация
        </span>

        <Icon
          name="tabler:cards"
          class="size-8 text-white/70"
          aria-hidden="true"
        />
      </motion.div>

      <!-- Main composition -->
      <div class="grid items-center gap-content lg:grid-cols-[1.1fr_0.9fr]">
        <!-- Content -->
        <div class="flex min-w-0 flex-col items-start gap-element">
          <motion.span
            :variants="fadeUp"
            class="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white/80"
          >
            Игровая зависимость
          </motion.span>

          <motion.h2 :variants="fadeUp" class="text-white">
            Когда игра перестаёт быть

            <span class="block italic text-white/65"> просто игрой. </span>
          </motion.h2>

          <motion.p :variants="fadeUp" class="max-w-xl text-white/80">
            Ставки, казино и другие азартные игры могут постепенно влиять на
            решения, отношения, финансовое положение и эмоциональное состояние
            человека.
          </motion.p>

          <motion.p :variants="fadeUp" class="max-w-xl text-white/80">
            Даже понимая последствия и принимая решение остановиться, человек
            может снова возвращаться к игре.
          </motion.p>

          <motion.div :variants="fadeUp" class="flex flex-wrap gap-2">
            <span
              v-for="tag in tags"
              :key="tag"
              class="rounded-full border border-white/20 px-3 py-1.5 text-xs text-white/80"
            >
              {{ tag }}
            </span>
          </motion.div>
        </div>

        <!-- Recognition panel -->
        <motion.div
          :variants="stagger(0.08)"
          class="flex min-w-0 flex-col gap-element rounded-outer border border-white/10 bg-white/5 p-card"
        >
          <motion.span
            :variants="fadeUp"
            class="text-xs font-medium uppercase tracking-wider text-white/70"
          >
            Знакомые ситуации
          </motion.span>

          <ul class="flex flex-col">
            <motion.li
              v-for="(situation, index) in situations"
              :key="situation"
              :variants="fadeUp"
              class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 border-t border-white/15 py-5"
            >
              <span class="mt-1 text-xs tabular-nums text-white/60">
                {{ String(index + 1).padStart(2, "0") }} /
              </span>

              <span class="font-heading text-lg text-white">
                {{ situation }}
              </span>
            </motion.li>
          </ul>

          <motion.p :variants="fadeUp" class="text-sm text-white/70">
            Такие ситуации могут стать поводом обсудить происходящее со
            специалистом.
          </motion.p>
        </motion.div>
      </div>

      <!-- Action -->
      <motion.div :variants="fadeUp" class="border-t border-white/15 pt-6">
        <NuxtLink
          to="/directions/addictions/gambling"
          class="group flex items-center justify-between gap-4 text-white"
        >
          <span class="font-medium sm:text-lg">
            Подробнее об игровой зависимости
          </span>

          <span
            class="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:bg-white group-hover:text-surface-dark"
          >
            <Icon
              name="tabler:arrow-right"
              class="size-5 transition-transform motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </NuxtLink>
      </motion.div>
    </motion.div>
  </section>
</template>
