<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";
import { motion } from "motion-v";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import Eyebrow from "../shared/eyebrow.vue";

const steps = [
  {
    id: "contact",
    index: "01",
    label: "Знакомство",
    title: "Первое обращение",
    description:
      "Вы связываетесь с нами удобным способом и рассказываете о своей ситуации. Мы отвечаем на первоначальные вопросы и договариваемся о консультации.",
    points: [
      "Знакомство с вашей ситуацией",
      "Ответы на первоначальные вопросы",
      "Выбор времени консультации",
    ],
    image: "/img/process/contact.jpg",
  },
  {
    id: "assessment",
    index: "02",
    label: "Понимание",
    title: "Первичный разбор",
    description:
      "Вместе со специалистом разбираемся в происходящем, рассматриваем обстоятельства, особенности поведения и отношения с близкими.",
    points: [
      "Обсуждение текущих трудностей",
      "Изучение обстоятельств",
      "Определение основных потребностей",
    ],
    image: "/img/process/assessment.jpg",
  },
  {
    id: "planning",
    index: "03",
    label: "Определение пути",
    title: "План дальнейшей работы",
    description:
      "На основе первичного разбора определяем цели и подходящий формат психологической помощи с учётом индивидуальной ситуации.",
    points: [
      "Определение целей работы",
      "Обсуждение формата помощи",
      "Согласование дальнейших шагов",
    ],
    image: "/img/process/planning.jpg",
  },
  {
    id: "support",
    index: "04",
    label: "Движение вперёд",
    title: "Работа и поддержка",
    description:
      "Последовательно работаем с обозначенными трудностями, обсуждаем происходящие изменения и при необходимости корректируем дальнейший план.",
    points: [
      "Психологические консультации",
      "Обсуждение изменений",
      "Корректировка плана работы",
    ],
    image: "/img/process/support.jpg",
  },
];

const activeStep = ref(0);
const timelineRef = ref<HTMLElement | null>(null);

let frameId: number | null = null;

// Determine the current step
function updateActiveStep() {
  if (!timelineRef.value) return;

  const elements = timelineRef.value.querySelectorAll<HTMLElement>(
    "[data-process-step]",
  );

  const triggerPoint = window.innerHeight * 0.55;

  let currentIndex = 0;

  elements.forEach((element, index) => {
    const { top } = element.getBoundingClientRect();

    if (top <= triggerPoint) {
      currentIndex = index;
    }
  });

  activeStep.value = currentIndex;
}

// Limit scroll calculations to one per frame
function handleScroll() {
  if (frameId !== null) return;

  frameId = window.requestAnimationFrame(() => {
    updateActiveStep();
    frameId = null;
  });
}

onMounted(() => {
  updateActiveStep();

  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  window.addEventListener("resize", handleScroll);
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("resize", handleScroll);

  if (frameId !== null) {
    window.cancelAnimationFrame(frameId);
  }
});
</script>

<template>
  <section id="process" class="flex flex-col gap-section">
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="grid items-end gap-content lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div class="flex flex-col items-start gap-content">
        <motion.div :variants="fadeUp">
          <Eyebrow text="Как мы работаем" />
        </motion.div>

        <motion.h2 :variants="fadeUp">
          От первого разговора
          <span class="text-primary"> к изменениям. </span>
        </motion.h2>
      </div>

      <motion.p :variants="fadeUp" class="max-w-xl">
        Психологическая помощь — это последовательный процесс. Важно, чтобы
        каждый следующий шаг был понятен человеку и соответствовал его
        индивидуальной ситуации.
      </motion.p>
    </motion.div>

    <!-- Main composition -->
    <div
      class="grid items-start gap-section lg:grid-cols-[0.95fr_1.05fr]"
    >
      <!-- Sticky visual: desktop -->
      <div class="hidden flex-col gap-5 lg:sticky lg:top-28 lg:flex">
        <!-- Image container -->
        <div
          class="relative aspect-4/5 max-h-[65dvh] overflow-hidden rounded-outer bg-neutral"
        >
          <!-- Image layers -->
          <img
            v-for="(step, index) in steps"
            :key="step.id"
            :src="step.image"
            alt=""
            loading="lazy"
            decoding="async"
            class="absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none"
            :class="
              activeStep === index
                ? 'scale-100 opacity-100'
                : 'scale-[1.035] opacity-0'
            "
          />

          <!-- Image caption -->
          <div class="absolute inset-x-0 bottom-0 p-5 xl:p-6">
            <div
              class="flex flex-col gap-2 rounded-2xl bg-neutral/90 p-5 backdrop-blur-md xl:p-6"
            >
              <span
                class="text-xs font-medium uppercase tracking-wider text-primary"
              >
                Этап {{ steps[activeStep]?.index }} / 04
              </span>

              <span
                class="font-heading text-xl font-medium text-foreground xl:text-2xl"
              >
                {{ steps[activeStep]?.title }}
              </span>
            </div>
          </div>
        </div>

        <!-- Progress indicator -->
        <div class="flex gap-2" aria-hidden="true">
          <div
            v-for="(step, index) in steps"
            :key="step.id"
            class="h-0.5 flex-1 overflow-hidden rounded-full bg-primary/10"
          >
            <div
              class="size-full origin-left rounded-full bg-primary transition-transform duration-500 motion-reduce:transition-none"
              :class="index <= activeStep ? 'scale-x-100' : 'scale-x-0'"
            />
          </div>
        </div>

        <!-- Visual caption -->
        <div class="flex items-center justify-between">
          <span class="text-xs text-muted"> Индивидуальный путь </span>

          <span class="text-xs tabular-nums text-primary">
            {{ steps[activeStep]?.index }} / 04
          </span>
        </div>
      </div>

      <!-- Timeline -->
      <ol ref="timelineRef" class="flex min-w-0 flex-col">
        <li
          v-for="(step, index) in steps"
          :key="step.id"
          :data-process-step="index"
          class="relative grid grid-cols-[auto_minmax(0,1fr)] gap-4 sm:gap-6 lg:gap-8"
        >
          <!-- Timeline track -->
          <div class="relative flex justify-center">
            <!-- Connecting line -->
            <div
              v-if="index < steps.length - 1"
              class="absolute bottom-0 top-0 w-px bg-border"
            >
              <div
                class="size-full origin-top bg-primary transition-transform duration-700 motion-reduce:transition-none"
                :class="activeStep > index ? 'scale-y-100' : 'scale-y-0'"
              />
            </div>

            <!-- Step number -->
            <div
              class="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border font-heading text-sm font-medium transition-colors duration-500 sm:size-12 lg:size-14"
              :class="
                activeStep >= index
                  ? 'border-primary bg-primary text-white'
                  : 'border-border bg-neutral text-muted'
              "
            >
              {{ step.index }}
            </div>
          </div>

          <!-- Step content -->
          <motion.div
            :variants="stagger(0.08)"
            initial="hidden"
            while-in-view="visible"
            :in-view-options="motionViewport.early"
            class="flex min-w-0 flex-col items-start gap-5 pb-12 sm:pb-16 lg:min-h-80 lg:gap-6 lg:pb-20"
            :class="index === steps.length - 1 && 'lg:pb-0'"
          >
            <!-- Mobile image -->
            <motion.div
              :variants="fadeUp"
              class="aspect-video w-full overflow-hidden rounded-outer bg-neutral lg:hidden"
            >
              <img
                :src="step.image"
                alt=""
                loading="lazy"
                decoding="async"
                class="size-full object-cover"
              />
            </motion.div>

            <!-- Label -->
            <motion.span
              :variants="fadeUp"
              class="text-xs font-medium uppercase tracking-wider text-primary"
            >
              {{ step.label }}
            </motion.span>

            <!-- Title -->
            <motion.h3
              :variants="fadeUp"
              class="font-heading font-medium tracking-tight text-foreground"
            >
              {{ step.title }}
            </motion.h3>

            <!-- Description -->
            <motion.p
              :variants="fadeUp"
              class="max-w-xl leading-relaxed text-muted"
            >
              {{ step.description }}
            </motion.p>

            <!-- Details -->
            <motion.ul :variants="fadeUp" class="flex flex-col gap-3">
              <li
                v-for="point in step.points"
                :key="point"
                class="flex items-start gap-3"
              >
                <Icon
                  name="tabler:check"
                  class="mt-0.5 size-4 shrink-0 text-primary"
                />

                <span class="text-sm leading-relaxed text-foreground/80">
                  {{ point }}
                </span>
              </li>
            </motion.ul>
          </motion.div>
        </li>
      </ol>
    </div>

    <!-- Closing statement -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="flex flex-col items-start justify-between gap-6 border-y border-border py-8 lg:flex-row lg:items-center lg:gap-12 lg:py-10"
    >
      <div class="flex max-w-3xl items-start gap-4">
        <Icon
          name="tabler:info-circle"
          class="mt-1 size-5 shrink-0 text-primary"
        />

        <p class="text-sm leading-relaxed text-muted">
          Продолжительность и формат психологической работы определяются
          индивидуально. У каждого человека свой темп и свой путь к изменениям.
        </p>
      </div>

      <NuxtLink
        to="/contacts"
        class="button button-outline group w-full shrink-0 sm:w-fit"
      >
        Сделать первый шаг

        <Icon
          name="tabler:arrow-up-right"
          class="size-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
        />
      </NuxtLink>
    </motion.div>
  </section>
</template>
