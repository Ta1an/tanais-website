<script setup lang="ts">
import type { Material } from "~/types/material";

import { materialTypes } from "~/data/materials";

const props = withDefaults(
  defineProps<{
    material: Material;
    featured?: boolean;
  }>(),
  {
    featured: false,
  },
);

const type = computed(() => materialTypes[props.material.type]);
</script>

<template>
  <article class="h-full min-w-0">
    <NuxtLink
      :to="material.to"
      class="group grid h-full min-w-0 overflow-hidden rounded-outer border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      :class="
        featured
          ? 'border-surface-dark bg-surface-dark text-white lg:grid-cols-[1fr_1fr]'
          : 'grid-rows-[auto_1fr] border-border bg-neutral hover:border-primary/30'
      "
    >
      <!-- Cover -->
      <div
        class="relative overflow-hidden"
        :class="
          featured
            ? 'aspect-[16/10] bg-white/5 lg:aspect-auto lg:min-h-80'
            : 'aspect-[4/3] bg-primary/5'
        "
      >
        <img
          v-if="material.image"
          :src="material.image.src"
          :alt="material.image.alt ?? ''"
          loading="lazy"
          decoding="async"
          class="absolute inset-0 size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
        />

        <!-- Fallback cover -->
        <div
          v-else
          class="absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div
            class="relative flex aspect-square w-1/2 max-w-48 items-center justify-center"
            :class="featured ? 'text-white/70' : 'text-primary'"
          >
            <div
              class="absolute inset-0 rounded-full border border-current opacity-15"
            />

            <div
              class="absolute inset-[15%] rounded-full border border-current opacity-20"
            />

            <Icon
              :name="material.icon"
              class="size-16 transition-transform duration-700 motion-safe:group-hover:scale-110"
            />
          </div>
        </div>

        <!-- Material type -->
        <div
          class="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-bg px-3 py-2 text-xs font-medium text-foreground"
        >
          <Icon
            :name="type.icon"
            class="size-4 text-primary"
            aria-hidden="true"
          />

          {{ type.label }}
        </div>
      </div>

      <!-- Content -->
      <div class="flex min-w-0 flex-col gap-element p-card">
        <div class="flex flex-col items-start gap-element-sm">
          <span
            class="text-xs font-medium uppercase tracking-wider"
            :class="featured ? 'text-white/60' : 'text-primary'"
          >
            {{
              featured ? `Избранное / ${material.category}` : material.category
            }}
          </span>

          <h3
            class="font-heading font-medium"
            :class="
              featured
                ? 'text-3xl text-white lg:text-4xl'
                : 'text-xl sm:text-2xl'
            "
          >
            {{ material.title }}
          </h3>

          <p class="max-w-xl" :class="featured ? 'text-white/75' : ''">
            {{ material.description }}
          </p>
        </div>

        <!-- Footer -->
        <div
          class="mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-5"
          :class="featured ? 'border-white/15' : 'border-border'"
        >
          <span
            v-if="material.meta"
            class="text-xs"
            :class="featured ? 'text-white/60' : 'text-muted'"
          >
            {{ material.meta }}
          </span>

          <span
            class="ml-auto flex items-center gap-3 text-sm font-medium"
            :class="featured ? 'text-white' : 'text-primary'"
          >
            {{ type.action }}

            <Icon
              name="tabler:arrow-up-right"
              class="size-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </NuxtLink>
  </article>
</template>
