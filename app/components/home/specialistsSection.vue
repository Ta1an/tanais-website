<script setup lang="ts">
import { computed } from "vue";
import { motion } from "motion-v";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import { specialists } from "~/data/specialists";
import Eyebrow from "../shared/eyebrow.vue";

const featuredSpecialist = computed(
  () => specialists.find((item) => item.featured) ?? specialists[0],
);

const team = computed(() =>
  specialists.filter((item) => item.id !== featuredSpecialist.value?.id),
);
</script>

<template>
  <section id="specialists" class="flex flex-col gap-10 sm:gap-12 lg:gap-16">
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16"
    >
      <div class="flex flex-col items-start gap-6">
        <motion.div :variants="fadeUp">
          <Eyebrow text="Наши специалисты" />
        </motion.div>

        <motion.h2 :variants="fadeUp">
          Люди, которым можно
          <span class="text-primary"> доверить свою историю. </span>
        </motion.h2>
      </div>

      <motion.p :variants="fadeUp" class="max-w-xl leading-relaxed text-muted">
        Знакомьтесь с командой центра TANAIS. Для нас важно создавать
        пространство, в котором человек может открыто говорить о своих
        переживаниях и трудностях.
      </motion.p>
    </motion.div>

    <!-- Featured specialist -->
    <div
      v-if="featuredSpecialist"
      class="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:gap-24"
    >
      <!-- Main portrait -->
      <motion.figure
        :variants="fadeUp"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="relative min-w-0"
      >
        <div
          class="aspect-square overflow-hidden rounded-outer bg-neutral "
        >
          <img
            :src="featuredSpecialist.image"
            :alt="featuredSpecialist.name"
            loading="lazy"
            decoding="async"
            class="size-full object-cover object-top"
          />
        </div>

        <!-- Photo caption -->
        <figcaption class="absolute inset-x-0 bottom-0 p-4 sm:p-6">
          <div
            class="flex w-fit items-center gap-2 rounded-full bg-neutral/90 px-4 py-2.5 backdrop-blur-md"
          >
            <span class="size-1.5 rounded-full bg-primary" />

            <span class="text-xs font-medium text-foreground">
              TANAIS / TEAM
            </span>
          </div>
        </figcaption>
      </motion.figure>

      <!-- Specialist information -->
      <motion.div
        :variants="stagger(0.1)"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.medium"
        class="flex min-w-0 flex-col items-start gap-6 lg:gap-8"
      >
        <!-- Index -->
        <motion.div :variants="fadeUp" class="flex items-center gap-3">
          <span class="text-xs font-medium tabular-nums text-primary">
            01 /
          </span>

          <span class="text-xs font-medium uppercase tracking-wider text-muted">
            Специалист центра
          </span>
        </motion.div>

        <!-- Name -->
        <motion.h3
          :variants="fadeUp"
          class="font-heading text-[clamp(2rem,4vw,4rem)] font-medium leading-[1.15] tracking-tight text-foreground"
        >
          {{ featuredSpecialist.name }}
        </motion.h3>

        <!-- Professional specializations -->
        <motion.div :variants="fadeUp" class="flex flex-wrap gap-2">
          <span
            v-for="specialization in [
              featuredSpecialist.role,
              ...featuredSpecialist.specializations,
            ]"
            :key="specialization"
            class="rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-xs font-medium text-primary sm:text-sm"
          >
            {{ specialization }}
          </span>
        </motion.div>

        <!-- Description -->
        <motion.p
          v-if="featuredSpecialist.description"
          :variants="fadeUp"
          class="max-w-xl border-t border-border pt-6 leading-relaxed text-muted lg:pt-8"
        >
          {{ featuredSpecialist.description }}
        </motion.p>

        <!-- Actions -->
        <motion.div
          :variants="fadeUp"
          class="flex w-full flex-wrap items-center gap-x-6 gap-y-4"
        >
          <NuxtLink
            to="/about#team"
            class="button button-primary group w-full sm:w-fit"
          >
            Познакомиться ближе

            <Icon
              name="tabler:arrow-up-right"
              class="size-4 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </NuxtLink>

          <NuxtLink
            to="/contacts"
            class="group flex w-fit items-center gap-2 border-b border-primary/30 pb-1.5 text-sm font-medium text-primary transition-colors hover:border-primary"
          >
            Записаться

            <Icon
              name="tabler:arrow-right"
              class="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            />
          </NuxtLink>
        </motion.div>
      </motion.div>
    </div>

    <!-- Team gallery -->
    <div
      v-if="team.length"
      class="flex flex-col gap-8 border-t border-border pt-8 lg:gap-12 lg:pt-12"
    >
      <!-- Gallery header -->
      <motion.div
        :variants="fadeUp"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="flex flex-wrap items-center justify-between gap-4"
      >
        <h3 class="font-heading font-medium">Наша команда</h3>

        <span class="text-xs font-medium uppercase tracking-wider text-muted">
          Вместе / TANAIS
        </span>
      </motion.div>

      <!-- Team members -->
      <motion.div
        :variants="stagger(0.12)"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 xl:gap-x-12"
      >
        <motion.article
          v-for="(specialist, index) in team"
          :key="specialist.id"
          :variants="fadeUp"
          class="min-w-0"
        >
          <NuxtLink
            to="/about#team"
            class="group flex h-full flex-col gap-5 sm:gap-6"
          >
            <!-- Portrait -->
            <div
              class="relative aspect-square overflow-hidden rounded-outer bg-neutral"
            >
              <img
                :src="specialist.image"
                :alt="specialist.name"
                loading="lazy"
                decoding="async"
                class="size-full object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]"
              />

              <!-- Index -->
              <div
                class="absolute left-4 top-4 rounded-full bg-neutral/90 px-3 py-2 backdrop-blur-md sm:left-5 sm:top-5"
              >
                <span class="text-xs font-medium tabular-nums text-foreground">
                  {{ String(index + 2).padStart(2, "0") }} /
                </span>
              </div>
            </div>

            <!-- Information -->
            <div class="flex flex-1 items-start justify-between gap-4">
              <div class="flex min-w-0 flex-col gap-3">
                <h3
                  class="font-heading text-2xl font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary lg:text-3xl"
                >
                  {{ specialist.name }}
                </h3>

                <p class="text-sm leading-relaxed text-primary">
                  {{ specialist.role }}
                </p>

                <p
                  v-if="specialist.specializations.length"
                  class="text-sm leading-relaxed text-muted"
                >
                  {{ specialist.specializations.join(" · ") }}
                </p>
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
          </NuxtLink>
        </motion.article>
      </motion.div>
    </div>

    <!-- Section bottom -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-col items-start justify-between gap-6 border-y border-border py-6 sm:flex-row sm:items-center lg:py-8"
    >
      <p class="max-w-lg text-sm leading-relaxed text-muted">
        Знакомство со специалистом — важная часть первого шага к психологической
        помощи.
      </p>

      <NuxtLink
        to="/about#team"
        class="button button-outline group w-full shrink-0 sm:w-fit"
      >
        Подробнее о команде

        <Icon
          name="tabler:arrow-up-right"
          class="size-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
        />
      </NuxtLink>
    </motion.div>
  </section>
</template>
