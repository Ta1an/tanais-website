<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "../shared/eyebrow.vue";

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
  <section id="team" class="flex scroll-mt-32 flex-col gap-content">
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
          <Eyebrow text="Наша команда" />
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

    <!-- Interactive profiles -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-col gap-content"
    >
      <!-- Specialists navigation -->
      <div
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
          class="group flex min-w-0 cursor-pointer flex-col gap-element-sm rounded-outer border p-card-sm text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          :class="
            activeIndex === index
              ? 'border-surface-dark bg-surface-dark text-white'
              : 'border-border bg-neutral hover:border-primary/40'
          "
          @click="selectSpecialist(index)"
        >
          <!-- Navigation header -->
          <div class="flex items-center justify-between gap-3">
            <span
              class="text-xs font-medium tabular-nums"
              :class="activeIndex === index ? 'text-white/60' : 'text-primary'"
            >
              {{ formatNumber(index + 1) }} /
            </span>

            <Icon
              name="tabler:arrow-up-right"
              class="size-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>

          <!-- Specialist name -->
          <span
            class="font-heading text-base font-medium sm:text-lg lg:text-xl"
          >
            {{ specialist.name }}
          </span>
        </button>
      </div>

      <!-- Profile -->
      <div
        id="team-profile"
        class="grid items-center gap-content md:grid-cols-[0.85fr_1.15fr]"
      >
        <!-- Portrait -->
        <figure class="flex min-w-0 flex-col gap-element-sm">
          <div
            class="relative aspect-[4/5] overflow-hidden rounded-outer bg-neutral"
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

        <!-- Profile information -->
        <div class="flex min-w-0 flex-col gap-element">
          <!-- Dynamic information -->
          <div aria-live="polite" aria-atomic="true">
            <motion.div
              :key="activeSpecialist.id"
              :variants="stagger(0.08)"
              initial="hidden"
              animate="visible"
              class="flex min-w-0 flex-col items-start gap-element"
            >
              <!-- Profile label -->
              <motion.span
                :variants="fadeUp"
                class="text-xs font-medium uppercase tracking-wider text-primary"
              >
                Профессиональный профиль
              </motion.span>

              <!-- Name -->
              <motion.h3
                :variants="fadeUp"
                class="font-heading text-[clamp(2rem,4vw,4rem)] font-medium leading-[1.15] tracking-tight"
              >
                {{ activeSpecialist.name }}
              </motion.h3>

              <!-- Role -->
              <motion.div
                :variants="fadeUp"
                class="flex flex-col gap-element-sm"
              >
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
                class="flex w-full flex-col gap-element-sm border-t border-border pt-6 lg:pt-8"
              >
                <span
                  class="text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Направление работы
                </span>

                <p class="max-w-xl">
                  {{ activeSpecialist.description }}
                </p>
              </motion.div>
            </motion.div>
          </div>

          <!-- Consultation action -->
          <NuxtLink
            to="/contacts"
            class="button button-primary group w-full sm:w-fit"
          >
            Обсудить консультацию

            <Icon
              name="tabler:arrow-up-right"
              class="size-4 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </NuxtLink>

          <!-- Profile navigation -->
          <div
            class="flex items-center justify-between gap-element border-t border-border pt-6 lg:pt-8"
          >
            <!-- Previous -->
            <button
              type="button"
              aria-label="Предыдущий специалист"
              class="group flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-primary/20 text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              @click="previousSpecialist"
            >
              <Icon
                name="tabler:arrow-left"
                class="size-5 transition-transform duration-300 motion-safe:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <!-- Progress -->
            <div class="flex max-w-40 flex-1 flex-col gap-2">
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
                  :class="
                    activeIndex === index ? 'bg-primary' : 'bg-primary/15'
                  "
                />
              </div>
            </div>

            <!-- Next -->
            <button
              type="button"
              aria-label="Следующий специалист"
              class="group flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-primary/20 text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              @click="nextSpecialist"
            >
              <Icon
                name="tabler:arrow-right"
                class="size-5 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </motion.div>

    <!-- Closing statement -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid items-center gap-element rounded-outer bg-primary/5 p-card lg:grid-cols-[auto_1fr_auto]"
    >
      <div
        class="flex size-14 items-center justify-center rounded-full border border-primary/15 text-primary"
      >
        <Icon name="tabler:users-group" class="size-7" aria-hidden="true" />
      </div>

      <div class="flex flex-col gap-element-sm">
        <h3 class="font-heading font-medium">
          Разные специалисты. Общий подход.
        </h3>

        <p class="max-w-2xl">
          В зависимости от запроса и индивидуальной ситуации в психологическую
          работу могут включаться специалисты разных направлений.
        </p>
      </div>

      <a
        href="#approach"
        class="group flex w-fit items-center gap-3 text-sm font-medium text-primary"
      >
        Наш подход

        <Icon
          name="tabler:arrow-up-right"
          class="size-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </a>
    </motion.div>
  </section>
</template>
