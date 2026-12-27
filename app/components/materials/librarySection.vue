<script setup lang="ts">
import { AnimatePresence, motion } from "motion-v";

import Eyebrow from "~/components/shared/eyebrow.vue";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import { materials, materialFilters } from "~/data/materials";

import type { MaterialFilter } from "~/types/material";

const activeFilter = ref<MaterialFilter>("all");

const filteredMaterials = computed(() => {
  if (activeFilter.value === "all") {
    return materials;
  }

  return materials.filter((material) => material.type === activeFilter.value);
});

// Show the featured material only in the general catalog
const featuredMaterial = computed(() => {
  if (activeFilter.value !== "all") {
    return undefined;
  }

  return filteredMaterials.value.find((material) => material.featured);
});

// Avoid duplicating the featured material in the grid
const regularMaterials = computed(() =>
  filteredMaterials.value.filter(
    (material) => material !== featuredMaterial.value,
  ),
);

function getFilterCount(filter: MaterialFilter) {
  if (filter === "all") return materials.length;

  return materials.filter((material) => material.type === filter).length;
}

function selectFilter(filter: MaterialFilter) {
  activeFilter.value = filter;
}
</script>

<template>
  <section id="library" class="flex scroll-mt-32 flex-col gap-content">
    <!-- Initial empty state -->
    <MaterialsEmptyState v-if="!materials.length" />

    <!-- Published materials -->
    <div v-else class="flex flex-col gap-content">
      <!-- Section heading -->
      <motion.div
        :variants="stagger(0.1)"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.medium"
        class="flex flex-wrap items-end justify-between gap-element"
      >
        <div class="flex flex-col items-start gap-element">
          <motion.div :variants="fadeUp">
            <Eyebrow text="Библиотека" />
          </motion.div>

          <motion.h2 :variants="fadeUp">
            Знания, которые

            <span class="block italic text-primary"> помогают понимать. </span>
          </motion.h2>
        </div>

        <span aria-live="polite" class="text-sm tabular-nums text-muted">
          Материалов: {{ filteredMaterials.length }}
        </span>
      </motion.div>

      <!-- Filters -->
      <div
        role="group"
        aria-label="Форматы материалов"
        class="flex flex-wrap items-center gap-2 border-y border-border py-5"
      >
        <button
          v-for="filter in materialFilters"
          :key="filter.value"
          type="button"
          :aria-pressed="activeFilter === filter.value"
          aria-controls="materials-results"
          class="flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          :class="
            activeFilter === filter.value
              ? 'border-surface-dark bg-surface-dark text-white'
              : 'border-border bg-neutral hover:border-primary/30 hover:text-primary'
          "
          @click="selectFilter(filter.value)"
        >
          <Icon
            :name="filter.icon"
            class="size-4 shrink-0"
            aria-hidden="true"
          />

          {{ filter.label }}

          <span class="text-xs tabular-nums opacity-60">
            {{ getFilterCount(filter.value) }}
          </span>
        </button>
      </div>

      <!-- Catalog results -->
      <div id="materials-results">
        <AnimatePresence mode="wait" :initial="false">
          <motion.div
            :key="activeFilter"
            :initial="{ opacity: 0, y: 8 }"
            :animate="{ opacity: 1, y: 0 }"
            :exit="{ opacity: 0, y: -8 }"
            :transition="{ duration: 0.2 }"
            class="flex flex-col gap-element"
          >
            <!-- Featured material -->
            <MaterialsMaterialCard
              v-if="featuredMaterial"
              :material="featuredMaterial"
              featured
            />

            <!-- Regular materials -->
            <div
              v-if="regularMaterials.length"
              class="grid gap-card md:grid-cols-2 xl:grid-cols-3"
            >
              <MaterialsMaterialCard
                v-for="material in regularMaterials"
                :key="material.to"
                :material="material"
              />
            </div>

            <!-- Empty category -->
            <div
              v-if="!filteredMaterials.length"
              class="flex flex-col items-center gap-element rounded-outer border border-border p-card text-center"
            >
              <div
                class="flex size-16 items-center justify-center rounded-full bg-primary/5 text-primary"
              >
                <Icon
                  name="tabler:folder-open"
                  class="size-8"
                  aria-hidden="true"
                />
              </div>

              <h3>В этой категории пока нет материалов.</h3>

              <p class="max-w-md">
                Вы можете ознакомиться с публикациями других форматов.
              </p>

              <button
                type="button"
                class="button button-outline"
                @click="selectFilter('all')"
              >
                Все материалы
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>

    <!-- Educational disclaimer -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid items-start gap-element border-y border-border py-6 md:grid-cols-[auto_minmax(0,1fr)]"
    >
      <div
        class="flex size-12 items-center justify-center rounded-full bg-primary/5 text-primary"
      >
        <Icon name="tabler:info-circle" class="size-6" aria-hidden="true" />
      </div>

      <div class="flex flex-col gap-element-sm">
        <h3 class="font-heading text-xl font-medium">
          О материалах и самооценке
        </h3>

        <p class="max-w-4xl text-sm">
          Материалы носят образовательный характер и не заменяют индивидуальную
          консультацию. Результаты онлайн-тестов сами по себе не являются
          медицинским или психиатрическим диагнозом.
        </p>
      </div>
    </motion.div>
  </section>
</template>
