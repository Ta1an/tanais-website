<script setup lang="ts">
import { computed, ref } from "vue";
import { motion } from "motion-v";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

const mechanism = [
  {
    id: "nervous-system",
    number: "01",
    icon: "tabler:brain",
    title: "Нервная система",
    description:
      "Особенности нервной системы могут влиять на реакции на стресс, эмоциональное состояние и способность регулировать поведение.",
    x: 50,
    y: 13,
  },
  {
    id: "emotions",
    number: "02",
    icon: "tabler:heart",
    title: "Эмоции",
    description:
      "Эмоциональные переживания могут влиять на наши решения, реакции и способы справляться с трудностями.",
    x: 82,
    y: 31,
  },
  {
    id: "thoughts",
    number: "03",
    icon: "tabler:bulb",
    title: "Мысли",
    description:
      "Привычные способы мышления влияют на восприятие происходящего, отношение человека к себе и окружающим.",
    x: 82,
    y: 69,
  },
  {
    id: "behavior",
    number: "04",
    icon: "tabler:user",
    title: "Поведение",
    description:
      "Повторяющиеся действия могут становиться привычными способами реагирования на сложные ситуации и внутренние переживания.",
    x: 50,
    y: 87,
  },
  {
    id: "environment",
    number: "05",
    icon: "tabler:home",
    title: "Среда",
    description:
      "Отношения, семейная система и повседневное окружение могут поддерживать привычные модели поведения или способствовать изменениям.",
    x: 18,
    y: 69,
  },
  {
    id: "repetition",
    number: "06",
    icon: "tabler:refresh",
    title: "Повторение",
    description:
      "Повторение привычных реакций может закреплять определённые модели поведения. Важно понимать, что поддерживает этот процесс.",
    x: 18,
    y: 31,
  },
];

const activeIndex = ref(0);

const activeItem = computed(() => mechanism[activeIndex.value]!);

function selectItem(index: number) {
  activeIndex.value = index;
}

function nextItem() {
  activeIndex.value = (activeIndex.value + 1) % mechanism.length;
}

function previousItem() {
  activeIndex.value =
    (activeIndex.value - 1 + mechanism.length) % mechanism.length;
}
</script>

<template>
  <section
    id="approach"
    class="flex scroll-mt-28 flex-col gap-content bg-secondary"
  >
    <!-- System map panel -->

    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="grid items-end gap-element lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div class="flex flex-col items-start gap-element">
        <!-- Eyebrow -->
        <motion.div :variants="fadeUp">
          <SharedEyebrow text="Наш подход" variant="light" />
        </motion.div>

        <!-- Heading -->
        <motion.h2 :variants="fadeUp" class="text-white">
          Мы ищем не только причину.

          <span class="block italic text-white/65">
            Мы разбираем механизм.
          </span>
        </motion.h2>
      </div>

      <motion.p
        :variants="fadeUp"
        class="max-w-xl text-white/75 lg:justify-self-end"
      >
        Одной причины часто недостаточно, чтобы объяснить, почему проблема
        сохраняется. Важно увидеть взаимосвязь процессов, которые могут
        поддерживать состояние человека.
      </motion.p>
    </motion.div>

    <!-- Interactive system -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid items-center gap-content lg:grid-cols-[1.1fr_0.9fr]"
    >
      <!-- Desktop orbit -->
      <div
        class="relative mx-auto hidden aspect-square w-full max-w-140 lg:block"
        role="group"
        aria-label="Элементы системного подхода"
      >
        <!-- SVG connections -->
        <svg
          viewBox="0 0 100 100"
          class="pointer-events-none absolute inset-0 size-full"
          aria-hidden="true"
        >
          <!-- Outer orbit -->
          <circle
            cx="50"
            cy="50"
            r="37"
            fill="none"
            stroke="currentColor"
            stroke-width="0.2"
            stroke-dasharray="0.8 1.4"
            class="text-white/25"
          />

          <!-- Inner orbit -->
          <circle
            cx="50"
            cy="50"
            r="25"
            fill="none"
            stroke="currentColor"
            stroke-width="0.15"
            class="text-white/10"
          />

          <!-- Connections -->
          <line
            v-for="(item, index) in mechanism"
            :key="item.id"
            x1="50"
            y1="50"
            :x2="item.x"
            :y2="item.y"
            stroke="currentColor"
            stroke-linecap="round"
            class="transition-all duration-500 motion-reduce:transition-none"
            :class="activeIndex === index ? 'text-white/90' : 'text-white/15'"
            :stroke-width="activeIndex === index ? 0.45 : 0.2"
          />
        </svg>

        <!-- Center -->
        <div
          aria-hidden="true"
          class="absolute left-1/2 top-1/2 flex aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-2 rounded-full bg-neutral text-surface-dark"
        >
          <Icon name="tabler:user" class="size-8 xl:size-10" />

          <span class="font-heading text-sm font-medium xl:text-lg">
            Человек
          </span>
        </div>

        <!-- Orbit nodes -->
        <button
          v-for="(item, index) in mechanism"
          :key="item.id"
          type="button"
          :aria-pressed="activeIndex === index"
          aria-controls="approach-details"
          :style="{
            left: `${item.x}%`,
            top: `${item.y}%`,
          }"
          class="absolute flex min-h-21 w-[29%] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-3 text-center transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none xl:min-h-26"
          :class="
            activeIndex === index
              ? 'border-neutral bg-neutral text-surface-dark'
              : 'border-white/15 bg-surface-dark text-white/75 hover:border-white/50 hover:text-white'
          "
          @click="selectItem(index)"
        >
          <Icon
            :name="item.icon"
            class="size-6 shrink-0 xl:size-8"
            aria-hidden="true"
          />

          <span class="text-xs font-medium leading-snug xl:text-sm">
            {{ item.title }}
          </span>
        </button>
      </div>

      <!-- Mobile and tablet controls -->
      <div
        role="group"
        aria-label="Элементы системного подхода"
        class="grid grid-cols-1 gap-card sm:grid-cols-2 lg:hidden"
      >
        <button
          v-for="(item, index) in mechanism"
          :key="item.id"
          type="button"
          :aria-pressed="activeIndex === index"
          aria-controls="approach-details"
          class="flex min-w-0 cursor-pointer items-center gap-3 rounded-2xl border p-card-sm text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
          :class="
            activeIndex === index
              ? 'border-neutral bg-neutral text-surface-dark'
              : 'border-white/15 bg-white/5 text-white/75'
          "
          @click="selectItem(index)"
        >
          <Icon :name="item.icon" class="size-6 shrink-0" aria-hidden="true" />

          <span class="flex min-w-0 flex-1 flex-col gap-1">
            <span class="text-xs tabular-nums opacity-60">
              {{ item.number }} /
            </span>

            <span class="text-sm font-medium">
              {{ item.title }}
            </span>
          </span>

          <Icon
            name="tabler:arrow-up-right"
            class="size-4 shrink-0 opacity-60"
            aria-hidden="true"
          />
        </button>
      </div>

      <!-- Active element -->
      <div
        id="approach-details"
        class="flex min-w-0 flex-col gap-element rounded-outer border border-white/10 bg-white/5 p-card"
      >
        <!-- Panel heading -->
        <div
          class="flex items-center justify-between gap-3 border-b border-white/10 pb-5"
        >
          <span
            class="text-xs font-medium uppercase tracking-wider text-white/60"
          >
            Элементы системы
          </span>

          <span class="text-xs tabular-nums text-white/80">
            {{ activeItem.number }} /
            {{ String(mechanism.length).padStart(2, "0") }}
          </span>
        </div>

        <!-- Dynamic content -->
        <div aria-live="polite" aria-atomic="true" class="lg:min-h-72">
          <motion.div
            :key="activeItem.id"
            :initial="{ opacity: 0, y: 8 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.3 }"
            class="flex flex-col items-start gap-element"
          >
            <!-- Icon -->
            <div
              class="flex size-16 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white"
            >
              <Icon :name="activeItem.icon" class="size-8" aria-hidden="true" />
            </div>

            <!-- Title -->
            <h3
              class="font-heading text-2xl font-medium text-white sm:text-3xl xl:text-4xl"
            >
              {{ activeItem.title }}
            </h3>

            <!-- Description -->
            <p class="text-white/75">
              {{ activeItem.description }}
            </p>
          </motion.div>
        </div>

        <!-- Progress -->
        <div class="flex gap-1.5" aria-hidden="true">
          <span
            v-for="(item, index) in mechanism"
            :key="item.id"
            class="h-0.5 flex-1 rounded-full transition-colors duration-300"
            :class="activeIndex === index ? 'bg-white' : 'bg-white/15'"
          />
        </div>

        <!-- Navigation -->
        <div class="flex items-center justify-between gap-4">
          <button
            type="button"
            aria-label="Предыдущий элемент"
            class="group flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-surface-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            @click="previousItem"
          >
            <Icon
              name="tabler:arrow-left"
              class="size-5 transition-transform motion-safe:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <span class="text-xs text-white/50"> Исследуйте взаимосвязи </span>

          <button
            type="button"
            aria-label="Следующий элемент"
            class="group flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-surface-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            @click="nextItem"
          >
            <Icon
              name="tabler:arrow-right"
              class="size-5 transition-transform motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </motion.div>

    <!-- System statement -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-col items-start justify-between gap-element border-t border-white/15 pt-6 lg:flex-row lg:items-center"
    >
      <span
        class="font-heading text-xl font-medium italic text-white sm:text-2xl"
      >
        Поэтому мы смотрим на систему целиком.
      </span>

      <span class="max-w-sm text-xs text-white/60">
        Упрощённая модель взаимосвязей, а не универсальная последовательность
        или диагностический инструмент.
      </span>
    </motion.div>
  </section>
</template>
