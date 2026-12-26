<script setup lang="ts">
import { motion } from "motion-v";
import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import Eyebrow from "../shared/eyebrow.vue";

const principles = [
  {
    id: "understanding",
    title: "Понимание",
    description:
      "Внимание к причинам, обстоятельствам и внутренним механизмам, которые поддерживают проблему.",
  },
  {
    id: "respect",
    title: "Уважение",
    description:
      "Бережное отношение к человеку, его личному опыту, переживаниям и индивидуальному темпу изменений.",
  },
  {
    id: "cooperation",
    title: "Сотрудничество",
    description:
      "Совместный поиск решений с учётом потребностей человека и его ближайшего окружения.",
  },
];
</script>

<template>
  <section
    id="about"
    class="grid items-center lg:grid-cols-[1fr_1fr] gap-section"
  >
    <!-- Team photo -->
    <motion.figure
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-col gap-4"
    >
      <div
        class="aspect-4/3 overflow-hidden rounded-outer bg-neutral lg:aspect-square"
      >
        <img
          src="/img/about/team.jpg"
          alt="Команда центра психологической помощи TANAIS"
          loading="lazy"
          decoding="async"
          class="size-full object-cover"
        />
      </div>

      <!-- Editorial caption -->
      <figcaption
        class="flex flex-wrap items-center justify-between gap-2 text-xs text-muted"
      >
        <span class="flex items-center gap-2">
          <span class="size-1.5 rounded-full bg-primary" />

          Команда TANAIS
        </span>

        <span>Алматы, Казахстан</span>
      </figcaption>
    </motion.figure>

    <!-- About content -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="flex min-w-0 flex-col items-start gap-content"
    >
      <motion.div :variants="fadeUp">
        <Eyebrow text="О центре" />
      </motion.div>
      <motion.h2 :variants="fadeUp">
        В центре нашей работы —
        <span class="text-primary"> человек. </span>
      </motion.h2>

      <!-- Introduction -->
      <motion.p :variants="fadeUp" class="text-foreground">
        TANAIS — центр психологической помощи в Алматы, специализирующийся на
        работе с зависимым поведением и созависимостью.
      </motion.p>

      <!-- Main description -->
      <motion.div :variants="fadeUp" class="flex flex-col gap-4">
        <p>
          За каждой зависимостью стоит своя история. Поэтому для нас важно
          понимать не только само поведение, но и обстоятельства, переживания и
          отношения, которые его поддерживают.
        </p>

        <p>
          Мы работаем в амбулаторном формате, помогая человеку и его близким
          находить возможные пути изменений с учётом их жизненной ситуации.
        </p>
      </motion.div>

      <!-- Philosophy -->
      <motion.div
        :variants="fadeUp"
        class="border-l-2 border-primary/50 py-2 pl-5 sm:pl-6"
      >
        <p class="font-heading font-medium italic text-foreground">
          Не просто работать с последствиями, а понимать причины.
        </p>
      </motion.div>

      <!-- Actions -->
      <motion.div
        :variants="fadeUp"
        class="flex w-full flex-wrap items-center gap-3 sm:gap-4"
      >
        <NuxtLink
          to="/about"
          class="button button-primary group w-full sm:w-fit"
        >
          Познакомиться с центром

          <Icon
            name="tabler:arrow-up-right"
            class="size-4 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          />
        </NuxtLink>

        <NuxtLink
          to="/about#team"
          class="group flex w-fit items-center gap-2 border-b border-primary/30 pb-1.5 text-sm font-medium text-primary transition-colors hover:border-primary"
        >
          Наша команда

          <Icon
            name="tabler:arrow-right"
            class="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
          />
        </NuxtLink>
      </motion.div>
    </motion.div>

    <!-- Center philosophy -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid grid-cols-1 border-y-0 sm:border-y border-border py-8 sm:grid-cols-3 gap-card lg:col-span-2 lg:py-10"
    >
      <motion.div
        v-for="(principle, index) in principles"
        :key="principle.id"
        :variants="fadeUp"
        class="flex flex-col gap-4 sm:px-6 lg:px-10 border-t sm:border-t-0 sm:pt-0 pt-8"
        :class="[
          index > 0 ? 'border-border  sm:border-l ' : 'sm:pl-0',

          index === principles.length - 1 ? 'sm:pr-0' : '',
        ]"
      >
        <!-- Principle -->
        <h3>
          {{ principle.title }}
        </h3>

        <p class="max-w-xs text-sm">
          {{ principle.description }}
        </p>
      </motion.div>
    </motion.div>
  </section>
</template>
