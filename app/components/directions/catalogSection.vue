<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "../shared/eyebrow.vue";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

const directions = [
  {
    id: "direction-gambling",
    number: "01",
    theme: "dark",
    audience: "Помощь самому человеку",
    title: "Игровая зависимость",
    subtitle: "Лудомания · ставки · казино",
    description:
      "Работаем с потерей контроля, повторяющимися срывами, финансовыми последствиями и механизмами, которые поддерживают игровой цикл.",
    tags: ["Лудомания", "Ставки", "Срывы", "Потеря контроля"],
    to: "/directions/addictions/gambling",
  },
  {
    id: "direction-codependency",
    number: "02",
    theme: "light",
    audience: "Помощь родным и близким",
    title: "Созависимость",
    subtitle: "Отношения · поддержка · личные границы",
    description:
      "Помогаем близким выйти из постоянного контроля, спасательства и жизни вокруг зависимости другого человека.",
    tags: ["Родственники", "Гиперконтроль", "Границы", "Спасательство"],
    to: "/directions/codependency",
  },
];
</script>

<template>
  <section
    id="directions-catalog"
    class="flex scroll-mt-32 flex-col gap-content"
  >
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
          <Eyebrow text="Ключевая специализация" />
        </motion.div>

        <motion.h2 :variants="fadeUp">
          Два направления.

          <span class="block italic text-primary"> Единый подход. </span>
        </motion.h2>
      </div>

      <motion.p :variants="fadeUp" class="max-w-xl lg:justify-self-end">
        Зависимость редко существует изолированно. Поэтому мы отдельно работаем
        как с зависимым поведением самого человека, так и с близкими, которые
        оказываются вовлечены в этот процесс.
      </motion.p>
    </motion.div>

    <!-- Main directions -->
    <motion.div
      :variants="stagger(0.12)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid gap-card lg:grid-cols-2"
    >
      <motion.article
        v-for="direction in directions"
        :id="direction.id"
        :key="direction.id"
        :variants="fadeUp"
        class="min-w-0 scroll-mt-32"
      >
        <NuxtLink
          :to="direction.to"
          class="group relative isolate flex h-full min-w-0 flex-col gap-element overflow-hidden rounded-outer border p-card transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          :class="
            direction.theme === 'dark'
              ? 'border-surface-dark bg-surface-dark text-white'
              : 'border-primary/10 bg-primary/5 hover:border-primary/30'
          "
        >
          <!-- Card header -->
          <div class="flex items-center justify-between gap-4">
            <span
              class="text-xs font-medium tabular-nums"
              :class="
                direction.theme === 'dark' ? 'text-white/60' : 'text-primary'
              "
            >
              {{ direction.number }} /
            </span>

            <div
              class="flex size-12 shrink-0 items-center justify-center rounded-full border transition-colors duration-300"
              :class="
                direction.theme === 'dark'
                  ? 'border-white/20 text-white group-hover:bg-white group-hover:text-surface-dark'
                  : 'border-primary/20 text-primary group-hover:bg-primary group-hover:text-white'
              "
            >
              <Icon
                name="tabler:arrow-up-right"
                class="size-6"
                aria-hidden="true"
              />
            </div>
          </div>

          <!-- Abstract illustration -->
          <div
            class="flex h-36 items-center justify-center sm:h-48"
            aria-hidden="true"
          >
            <!-- Gambling: recurring patterns -->
            <svg
              v-if="direction.theme === 'dark'"
              viewBox="0 0 240 180"
              fill="none"
              class="h-full w-full max-w-64 text-white/70 transition-transform duration-700 motion-safe:group-hover:scale-105"
            >
              <circle
                v-for="radius in [26, 44, 62]"
                :key="radius"
                cx="120"
                cy="90"
                :r="radius"
                stroke="currentColor"
                stroke-width="1"
                opacity="0.35"
              />

              <g
                class="origin-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:rotate-45"
              >
                <path
                  d="M120 28 A62 62 0 1 1 58 90"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />

                <path
                  d="M51 99 L58 90 L67 97"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>

              <circle cx="120" cy="90" r="8" fill="currentColor" />
            </svg>

            <!-- Codependency: relationships -->
            <svg
              v-else
              viewBox="0 0 240 180"
              fill="none"
              class="h-full w-full max-w-64 text-primary"
            >
              <path
                d="M120 42 A60 60 0 0 1 120 138 A60 60 0 0 1 120 42"
                fill="currentColor"
                opacity="0.12"
              />

              <circle
                cx="84"
                cy="90"
                r="60"
                stroke="currentColor"
                stroke-width="1.5"
                class="transition-transform duration-700 motion-safe:group-hover:-translate-x-2"
              />

              <circle
                cx="156"
                cy="90"
                r="60"
                stroke="currentColor"
                stroke-width="1.5"
                class="transition-transform duration-700 motion-safe:group-hover:translate-x-2"
              />

              <circle
                cx="84"
                cy="90"
                r="6"
                fill="currentColor"
                class="transition-transform duration-700 motion-safe:group-hover:-translate-x-2"
              />

              <circle
                cx="156"
                cy="90"
                r="6"
                fill="currentColor"
                class="transition-transform duration-700 motion-safe:group-hover:translate-x-2"
              />
            </svg>
          </div>

          <!-- Direction content -->
          <div class="flex flex-col gap-element">
            <span
              class="text-xs font-medium uppercase tracking-wider"
              :class="
                direction.theme === 'dark' ? 'text-white/60' : 'text-primary'
              "
            >
              {{ direction.audience }}
            </span>

            <h3
              class="font-heading text-[clamp(1.75rem,3vw,3rem)] font-medium tracking-tight"
              :class="
                direction.theme === 'dark' ? 'text-white' : 'text-foreground'
              "
            >
              {{ direction.title }}
            </h3>

            <span
              class="text-sm"
              :class="
                direction.theme === 'dark' ? 'text-white/80' : 'text-primary'
              "
            >
              {{ direction.subtitle }}
            </span>

            <p
              class="max-w-lg"
              :class="direction.theme === 'dark' ? 'text-white/75' : ''"
            >
              {{ direction.description }}
            </p>

            <!-- Tags -->
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tag in direction.tags"
                :key="tag"
                class="rounded-full border px-3 py-1.5 text-xs"
                :class="
                  direction.theme === 'dark'
                    ? 'border-white/15 text-white/70'
                    : 'border-primary/15 text-primary'
                "
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <!-- Card footer -->
          <div
            class="mt-auto flex items-center justify-between gap-4 border-t pt-6"
            :class="
              direction.theme === 'dark'
                ? 'border-white/15 text-white'
                : 'border-primary/15 text-primary'
            "
          >
            <span class="text-sm font-medium"> Подробнее о направлении </span>

            <Icon
              name="tabler:arrow-right"
              class="size-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </NuxtLink>
      </motion.article>
    </motion.div>

    <!-- Other addictions -->
    <motion.div
      id="other-addictions"
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="scroll-mt-32"
    >
      <NuxtLink
        to="/directions/addictions"
        class="group grid items-center gap-element rounded-outer border border-border p-card transition-colors duration-300 hover:border-primary/30 lg:grid-cols-[auto_minmax(0,1fr)_auto]"
      >
        <!-- Icon -->
        <div
          class="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary/5 text-primary"
        >
          <Icon name="tabler:plus" class="size-7" aria-hidden="true" />
        </div>

        <!-- Content -->
        <div class="flex flex-col gap-element-sm">
          <h3 class="font-heading text-xl font-medium sm:text-2xl">
            Другие формы зависимого поведения
          </h3>

          <p class="max-w-2xl">
            Алкогольная, наркотическая и другие формы зависимого поведения.
          </p>
        </div>

        <!-- Action -->
        <span class="flex items-center gap-3 text-sm font-medium text-primary">
          Все зависимости

          <Icon
            name="tabler:arrow-up-right"
            class="size-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </NuxtLink>
    </motion.div>
  </section>
</template>
