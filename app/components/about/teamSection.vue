<script setup lang="ts">
import { motion } from "motion-v";
import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import { specialists } from "~/data/specialists";

const activeIndex = ref(0);

const activeSpecialist = computed(() => specialists[activeIndex.value]!);

const total = specialists.length;

function selectSpecialist(index: number) {
  activeIndex.value = index;
}

function nextSpecialist() {
  activeIndex.value = (activeIndex.value + 1) % total;
}

function previousSpecialist() {
  activeIndex.value = (activeIndex.value - 1 + total) % total;
}

function formatNumber(value: number) {
  return String(value).padStart(2, "0");
}
</script>

<template>
  <section id="team" class="flex scroll-mt-28 flex-col gap-content">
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
          <SharedEyebrow text="Наша команда" />
        </motion.div>

        <motion.h2 :variants="fadeUp">
          Система важна.

          <span class="block italic text-primary"> Но работают люди. </span>
        </motion.h2>
      </div>

      <motion.p :variants="fadeUp" class="max-w-xl lg:justify-self-end">
        В зависимости от ситуации в работу могут подключаться специалисты разных
        направлений. Познакомьтесь с людьми, которые работают в центре TANAIS.
      </motion.p>
    </motion.div>

    <!-- Specialists navigation -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      role="group"
      aria-label="Выбор специалиста"
      class="grid gap-card sm:grid-cols-3"
    >
      <button
        v-for="(specialist, index) in specialists"
        :key="specialist.id"
        type="button"
        :aria-pressed="activeIndex === index"
        aria-controls="team-profile"
        class="card button justify-between text-left p-card-sm group"
        :class="activeIndex === index ? 'bg-secondary text-white' : ''"
        @click="selectSpecialist(index)"
      >
        <!-- Specialist name -->
        <span class="font-heading text-base font-medium sm:text-lg lg:text-xl">
          {{ specialist.name }}
        </span>
        <SharedIconBox
          hover
          name="tabler:arrow-up-right"
          size="h4"
          :variant="activeIndex === index ? 'light' : 'default'"
          icon-animation="icon-rotate"
        />
      </button>
    </motion.div>

    <!-- Profile -->
    <div
      id="team-profile"
      class="grid items-center gap-content md:grid-cols-[0.65fr_1.3fr]"
    >
      <!-- Portrait -->
      <figure class="flex flex-col gap-element-sm">
        <div
          class="relative aspect-4/5 overflow-hidden rounded-outer bg-neutral"
        >
          <motion.img
            :key="activeSpecialist.id"
            :src="activeSpecialist.image"
            :alt="activeSpecialist.name"
            loading="lazy"
            decoding="async"
            class="size-full object-cover object-top"
            :initial="{ opacity: 0 }"
            :animate="{ opacity: 1 }"
            :transition="{ duration: 0.4 }"
          />

          <!-- Editorial label -->
          <div
            class="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-neutral/90 px-4 py-2.5 backdrop-blur-md"
          >
            <span class="size-1.5 rounded-full bg-primary" />

            <span
              class="text-xs font-medium uppercase tracking-wider text-foreground"
            >
              TANAIS / Team
            </span>
          </div>
        </div>

        <!-- Photo caption -->
        <figcaption
          class="flex items-center justify-between gap-4 text-xs text-muted"
        >
          <span>Специалисты центра TANAIS</span>

          <span class="tabular-nums">
            {{ formatNumber(activeIndex + 1) }} /
            {{ formatNumber(total) }}
          </span>
        </figcaption>
      </figure>
      <!-- Dynamic information -->
      <motion.div
        :key="activeSpecialist.id"
        aria-live="polite"
        aria-atomic="true"
        :variants="stagger(0.08)"
        initial="hidden"
        animate="visible"
        class="flex flex-col gap-element"
      >
        <!-- Profile label -->
        <motion.span
          :variants="fadeUp"
          class="text-xs font-medium uppercase tracking-wider text-primary"
        >
          Профессиональный профиль
        </motion.span>

        <!-- Name -->
        <motion.h2 :variants="fadeUp">
          {{ activeSpecialist.name }}
        </motion.h2>

        <!-- Role -->
        <motion.div :variants="fadeUp" class="flex flex-col gap-element-sm">
          <span class="font-medium text-primary">
            {{ activeSpecialist.role }}
          </span>

          <!-- Specializations -->
          <div
            v-if="activeSpecialist.specializations.length"
            class="flex flex-wrap gap-2"
          >
            <span
              v-for="specialization in activeSpecialist.specializations"
              :key="specialization"
              class="rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-xs font-medium text-primary"
            >
              {{ specialization }}
            </span>
          </div>
        </motion.div>

        <!-- Description -->
        <motion.div
          :variants="fadeUp"
          class="flex w-full flex-col gap-element-sm border-t border-border pt-6"
        >
          <span class="text-xs font-medium uppercase tracking-wider text-muted">
            Направление работы
          </span>

          <p class="max-w-xl">
            {{ activeSpecialist.description }}
          </p>
        </motion.div>

        <div
          class="flex items-center justify-between gap-element border-t border-border pt-6"
        >
          <!-- Previous -->
          <SharedButton
            @click="previousSpecialist"
            size="rounded"
            icon="tabler:arrow-left"
          ></SharedButton>

          <!-- Progress -->
          <div class="flex flex-1 max-w-60 flex-col gap-2">
            <span
              class="text-center text-xs font-medium tabular-nums text-muted"
            >
              {{ formatNumber(activeIndex + 1) }} /
              {{ formatNumber(total) }}
            </span>

            <div class="flex gap-1.5" aria-hidden="true">
              <span
                v-for="(_, index) in specialists"
                :key="index"
                class="h-0.5 flex-1 rounded-full transition-colors duration-300"
                :class="activeIndex === index ? 'bg-primary' : 'bg-primary/15'"
              />
            </div>
          </div>
          <SharedButton
            @click="nextSpecialist"
            size="rounded"
            icon="tabler:arrow-right"
          ></SharedButton>
        </div>
      </motion.div>
    </div>
  </section>
</template>
