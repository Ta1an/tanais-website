<script setup lang="ts">
import { motion } from "motion-v";
import { fadeUp, motionViewport, stagger } from "~/utils/motion";
import { useAssetUrl } from "~/composables/useAssetUrl";

import Eyebrow from "../shared/eyebrow.vue";
const assetUrl = useAssetUrl();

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
  <section id="directions" class="flex flex-col gap-content">
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="grid items-end lg:grid-cols-[1.2fr_0.8fr] gap-element"
    >
      <!-- Heading -->
      <div class="flex flex-col items-start gap-element">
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
      >
        <NuxtLink
          :to="direction.to"
          class="group flex h-full flex-col gap-element-sm"
        >
          <!-- Image -->
          <div
            class="relative aspect-video overflow-hidden rounded-outer bg-neutral shadow-md"
          >
            <img
              :src="assetUrl(direction.image)"
              alt=""
              width="1000"
              height="600"
              loading="lazy"
              decoding="async"
              class="size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
          </div>

          <!-- Editorial index -->
          <div class="flex items-center justify-between">
            <div class="flex flex-wrap items-center gap-2 text-sm font-medium">
              <span class="tabular-nums text-primary">
                {{ direction.index }}
              </span>

              <span class="text-muted">
                {{ direction.audience }}
              </span>
            </div>

            <!-- Arrow -->
            <SharedIconBox
              name="tabler:arrow-up-right"
              hover
              size="h4"
              icon-animation="icon-diagonal"
            />
          </div>

          <h3>
            {{ direction.title }}
          </h3>

          <p class="max-w-xl">
            {{ direction.description }}
          </p>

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
        class="group flex flex-wrap items-center sm:flex-nowrap gap-element-sm py-6"
      >
        <!-- Icon -->
        <SharedIconBox name="tabler:plus" hover />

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
      class="grid items-center gap-element bg-primary/5 lg:grid-cols-[1fr_auto] card"
    >
      <div class="flex flex-col items-start gap-element-sm">
        <h3>Не уверены, с чего начать?</h3>

        <p class="max-w-xl sm:text-base">
          Расскажите нам о вашей ситуации. Вместе определим, какой первый шаг
          может быть полезен именно вам.
        </p>
      </div>

      <SharedButton
        to="/contacts"
        icon="tabler:arrow-up-right"
        icon-class="icon-diagonal"
        >Обсудить ситуацию</SharedButton
      >
    </motion.div>
  </section>
</template>
