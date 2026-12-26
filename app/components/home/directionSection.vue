<script setup lang="ts">
import { motion } from "motion-v";
import { fadeUp, motionViewport, stagger } from "~/utils/motion";

import Eyebrow from "../shared/eyebrow.vue";

const directions = [
  {
    id: "gambling",
    index: "01",
    audience: "Для себя и своих близких",
    title: "Игровая зависимость",
    description:
      "Помогаем разобраться в причинах потери контроля, понять механизмы повторяющихся срывов и определить путь к изменениям.",
    image: "/img/directions/gambling.jpg",
    to: "/directions/addictions/gambling",
    tags: ["Лудомания", "Ставки", "Срывы"],
  },
  {
    id: "codependency",
    index: "02",
    audience: "Для семьи и близких",
    title: "Созависимость",
    description:
      "Помогаем близким выйти из постоянного контроля и спасательства, восстановить личные границы и вернуть внимание к собственной жизни.",
    image: "/img/directions/codependency.jpg",
    to: "/directions/codependency",
    tags: ["Семья", "Гиперконтроль", "Границы"],
  },
];
</script>

<template>
  <section id="directions" class="flex flex-col gap-section">
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="grid items-end lg:grid-cols-[1.2fr_0.8fr] gap-content"
    >
      <!-- Heading -->
      <div class="flex flex-col items-start gap-content">
        <motion.div :variants="fadeUp">
          <Eyebrow text="Направления помощи" />
        </motion.div>

        <motion.h2 :variants="fadeUp">
          У каждого свой путь
          <span class="text-primary"> к изменениям. </span>
        </motion.h2>
      </div>

      <!-- Description -->
      <motion.p :variants="fadeUp" class="max-w-xl">
        Работаем с зависимым поведением человека и системой отношений вокруг
        него. Помогаем разобраться в происходящем и найти подходящую форму
        психологической помощи.
      </motion.p>
    </motion.div>

    <!-- Directions -->
    <motion.div
      :variants="stagger(0.12)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid grid-cols-1 lg:grid-cols-2 gap-card"
    >
      <motion.article
        v-for="direction in directions"
        :key="direction.id"
        :variants="fadeUp"
        class="flex flex-col"
      >
        <NuxtLink
          :to="direction.to"
          class="group flex h-full flex-col gap-4 sm:gap-5"
        >
          <!-- Image -->
          <div
            class="relative aspect-video overflow-hidden rounded-outer bg-neutral shadow-md"
          >
            <img
              :src="direction.image"
              alt=""
              width="1000"
              height="600"
              loading="lazy"
              decoding="async"
              class="size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]"
            />
          </div>

          <!-- Editorial index -->
          <div class="flex items-center justify-between gap-4">
            <div
              class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium"
            >
              <span class="tabular-nums text-primary">
                {{ direction.index }}
              </span>

              <span class="text-muted">
                {{ direction.audience }}
              </span>
            </div>

            <!-- Arrow -->
            <div
              class="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white sm:size-12"
            >
              <Icon
                name="tabler:arrow-up-right"
                class="size-5 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />
            </div>
          </div>

          <!-- Main content -->
          <div class="flex flex-col gap-4">
            <h3>
              {{ direction.title }}
            </h3>

            <p class="max-w-xl">
              {{ direction.description }}
            </p>
          </div>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tag in direction.tags"
              :key="tag"
              class="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
            >
              {{ tag }}
            </span>
          </div>

          <!-- Bottom link -->
          <div
            class="flex items-center gap-2 border-t border-border pt-5 text-sm font-medium text-primary"
          >
            Подробнее о направлении

            <Icon
              name="tabler:arrow-right"
              class="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            />
          </div>
        </NuxtLink>
      </motion.article>
    </motion.div>

    <!-- Other directions -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="border-y border-border"
    >
      <NuxtLink
        to="/directions/addictions"
        class="group flex flex-wrap items-center gap-4 py-6 sm:flex-nowrap sm:gap-5 lg:py-8"
      >
        <!-- Icon -->
        <div
          class="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white sm:size-14"
        >
          <Icon name="tabler:plus" class="size-6" />
        </div>

        <!-- Content -->
        <div class="flex flex-1 flex-col gap-2">
          <h4>Другие формы зависимости</h4>

          <p class="text-sm">
            Алкогольная, наркотическая и другие формы зависимого поведения.
          </p>
        </div>

        <!-- Link -->
        <div
          class="flex shrink-0 items-center gap-2 text-sm font-medium text-primary"
        >
          <span class="hidden sm:inline"> Все направления зависимости </span>

          <Icon
            name="tabler:arrow-up-right"
            class="size-5 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          />
        </div>
      </NuxtLink>
    </motion.div>

    <!-- Consultation CTA -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="grid items-center gap-6 bg-primary/5 lg:grid-cols-[1fr_auto] card"
    >
      <div class="flex flex-col items-start gap-3">
        <span class="text-xs font-medium uppercase tracking-wider text-primary">
          Первый шаг
        </span>

        <h3 class="font-heading font-medium">Не уверены, с чего начать?</h3>

        <p class="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Расскажите нам о вашей ситуации. Вместе определим, какой первый шаг
          может быть полезен именно вам.
        </p>
      </div>

      <NuxtLink
        to="/contacts"
        class="button button-primary group w-full sm:w-fit"
      >
        Обсудить ситуацию

        <Icon
          name="tabler:arrow-up-right"
          class="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </NuxtLink>
    </motion.div>
  </section>
</template>
