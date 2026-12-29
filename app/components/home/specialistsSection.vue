<script setup lang="ts">
import { computed } from "vue";
import { motion } from "motion-v";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import { specialists } from "~/data/specialists";

import { useAssetUrl } from "@/composables/useAssetUrl";

const assetUrl = useAssetUrl();

const featuredSpecialist = computed(
  () => specialists.find((item) => item.featured) ?? specialists[0],
);

const team = computed(() =>
  specialists.filter((item) => item.id !== featuredSpecialist.value?.id),
);
</script>

<template>
  <section id="specialists" class="gap-content">
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="grid items-end lg:grid-cols-[1.2fr_0.8fr] gap-element"
    >
      <div class="flex flex-col items-start gap-element">
        <motion.div :variants="fadeUp">
          <SharedEyebrow text="Наши специалисты" />
        </motion.div>

        <motion.h2 :variants="fadeUp">
          Люди, которым можно
          <span class="text-primary"> доверить свою историю. </span>
        </motion.h2>
      </div>

      <motion.p :variants="fadeUp">
        Знакомьтесь с командой центра TANAIS. Для нас важно создавать
        пространство, в котором человек может открыто говорить о своих
        переживаниях и трудностях.
      </motion.p>
    </motion.div>

    <!-- Featured specialist -->
    <div
      v-if="featuredSpecialist"
      class="grid items-center gap-content lg:grid-cols-[0.9fr_1.1fr]"
    >
      <!-- Main portrait -->
      <motion.figure
        :variants="fadeUp"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="relative min-w-0"
      >
        <div class="aspect-square overflow-hidden rounded-outer bg-neutral">
          <img
            :src="assetUrl(featuredSpecialist.image)"
            :alt="featuredSpecialist.name"
            loading="lazy"
            decoding="async"
            class="size-full object-top object-cover"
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
        class="flex flex-col items-start gap-element"
      >
        <!-- Index -->
        <motion.div :variants="fadeUp" class="flex items-center gap-2">
          <span class="text-xs font-medium tabular-nums text-primary">
            01
          </span>

          <span class="text-xs font-medium uppercase tracking-wider text-muted">
            Специалист центра
          </span>
        </motion.div>

        <!-- Name -->
        <motion.h3 :variants="fadeUp" class="text-[clamp(2rem,4vw,4rem)]">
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
          class="max-w-xl border-t border-border pt-6"
        >
          {{ featuredSpecialist.description }}
        </motion.p>

        <!-- Actions -->
        <motion.div
          :variants="fadeUp"
          class="flex w-full flex-wrap items-center gap-x-6 gap-y-4"
        >
          <SharedButton
            to="/contacts"
            icon="tabler:arrow-up-right"
            icon-class="icon-diagonal"
          >
            Познакомится ближе
          </SharedButton>
          <SharedButton
            to="/contacts"
            variant="outline"
            icon="tabler:arrow-right"
            icon-class="icon-slide"
          >
            Записаться
          </SharedButton>
        </motion.div>
      </motion.div>
    </div>

    <!-- Team gallery -->
    <div
      v-if="team.length"
      class="flex flex-col gap-element border-t border-border pt-8"
    >
      <!-- Gallery header -->
      <motion.div
        :variants="fadeUp"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="flex flex-wrap items-center justify-between"
      >
        <h3>Наша команда</h3>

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
        class="grid grid-cols-1 sm:grid-cols-2 gap-card"
      >
        <motion.article
          v-for="specialist in team"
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
                :src="assetUrl(specialist.image)"
                :alt="specialist.name"
                loading="lazy"
                decoding="async"
                class="size-full object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
              />
            </div>

            <!-- Information -->
            <div class="flex flex-1 items-start justify-between">
              <div class="flex flex-col gap-element-sm">
                <h3
                  class="transition-colors duration-300 group-hover:text-primary"
                >
                  {{ specialist.name }}
                </h3>

                <p class="text-primary">
                  {{ specialist.role }}
                </p>

                <p v-if="specialist.specializations.length" class="text-sm">
                  {{ specialist.specializations.join(" · ") }}
                </p>
              </div>

              <!-- Arrow -->
              <SharedIconBox
                name="tabler:arrow-up-right"
                hover
                size="h3"
                icon-animation="icon-diagonal"
              />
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
      class="flex flex-col items-start justify-between gap-element border-y border-border sm:flex-row sm:items-center py-5"
    >
      <p class="text-sm">
        Знакомство со специалистом — важная часть первого шага к психологической
        помощи.
      </p>

      <SharedButton
        to="/about#team"
        variant="outline"
        icon="tabler:arrow-up-right"
        icon-class="icon-diagonal"
        >Подробнее о команде</SharedButton
      >
    </motion.div>
  </section>
</template>
