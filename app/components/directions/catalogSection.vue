<script setup lang="ts">
import { motion } from "motion-v";
import { useAssetUrl } from "#imports";

import {
  fadeUp,
  stagger,
  motionViewport,
  containerVariants,
} from "~/utils/motion";

const assetUrl = useAssetUrl();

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
    image: "/img/directions/gambling.jpg",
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
    image: "/img/directions/codependency.jpg",
  },
];

const { initial, animate, whileInView } = useRevealMotion();
</script>

<template>
  <motion.section
    id="directions-catalog"
    :variants="containerVariants"
    :initial="initial"
    :animate="animate"
    :while-in-view="whileInView"
    :in-view-options="motionViewport.default"
  >
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1)"
      class="grid items-end gap-element lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div class="flex flex-col items-start gap-element">
        <motion.div :variants="fadeUp">
          <SharedEyebrow text="Ключевая специализация" />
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
        class="grid grid-rows-subgrid row-span-7"
      >
        <NuxtLink
          :to="direction.to"
          class="group grid grid-rows-subgrid row-span-7 gap-element rounded-outer transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary shadow-md"
          :class="
            direction.theme === 'dark'
              ? 'bg-secondary text-white'
              : 'bg-surface'
          "
        >
          <!-- Abstract illustration -->
          <div
            class="relative aspect-video overflow-hidden rounded-outer rounded-b-none bg-neutral shadow-md"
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

          <!-- Direction content -->
          <div
            class="grid grid-rows-subgrid row-span-6 gap-element p-card pt-4"
          >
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

            <div
              class="flex items-center justify-between gap-4 border-t pt-6"
              :class="
                direction.theme === 'dark'
                  ? 'border-white/30 text-white'
                  : 'border-primary/30 text-primary'
              "
            >
              <span class="text-sm font-medium"> Подробнее о направлении </span>

              <Icon
                name="tabler:arrow-right"
                class="size-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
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
        class="group grid items-center gap-element card lg:grid-cols-[auto_minmax(0,1fr)_auto]"
      >
        <SharedIconBox name="tabler:plus" hover />
        <!-- Content -->
        <div class="flex flex-col gap-element-sm">
          <h3>Другие формы зависимого поведения</h3>

          <p class="max-w-2xl">
            Алкогольная, наркотическая и другие формы зависимого поведения.
          </p>
        </div>

        <!-- Action -->
        <span
          class="button-link focus-visible:outline-0 focus-visible:outline-primary"
        >
          Все зависимости

          <Icon
            name="tabler:arrow-up-right"
            class="size-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </NuxtLink>
    </motion.div>
  </motion.section>
</template>
