<script setup lang="ts">
import { motion } from "motion-v";
import { fadeUp, stagger } from "~/utils/motion";

const config = useRuntimeConfig();

const aboutImage = `${config.app.baseURL}img/about/team.jpg`;

const facts = [
  {
    title: "20 лет",
    description: "Опыт руководителя в работе с зависимостями",
  },
  {
    title: "Командный подход",
    description: "Совместная работа специалистов",
  },
  {
    title: "Конфиденциальность",
    description: "Уважение к человеку и его личной истории",
  },
];

const { initial, animate } = useRevealMotion("mount");
</script>

<template>
  <motion.section
    :variants="containerVariants"
    :initial="initial"
    :animate="animate"
    class="pt-section"
  >
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1, 0.1)"
      class="flex flex-col items-center justify-center gap-element text-center"
    >
      <motion.div :variants="fadeUp">
        <SharedEyebrow text="О центре TANAIS" />
      </motion.div>

      <motion.h1 :variants="fadeUp">
        Понимание человека —

        <span class="block italic text-primary"> основа нашей работы. </span>
      </motion.h1>

      <motion.p :variants="fadeUp" class="max-w-2xl">
        Центр психологической помощи, где за каждым переживанием мы стремимся
        увидеть человека, его историю и обстоятельства.
      </motion.p>
    </motion.div>

    <!-- Main composition -->
    <motion.div
      :variants="stagger(0.15, 0.2)"
      initial="hidden"
      animate="visible"
      class="grid items-center md:grid-cols-[0.9fr_1.1fr] gap-content"
    >
      <!-- Team photography -->
      <motion.figure
        :variants="fadeUp"
        class="flex min-w-0 flex-col gap-element-sm"
      >
        <div class="relative overflow-hidden rounded-outer bg-neutral">
          <img
            :src="aboutImage"
            alt="Команда центра психологической помощи TANAIS"
            fetchpriority="high"
            loading="eager"
            decoding="async"
            class="aspect-2/3 w-full object-contain"
          />
        </div>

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
        class="flex min-w-0 flex-col items-start gap-element"
      >
        <motion.span
          :variants="fadeUp"
          class="text-xs font-medium uppercase tracking-widest text-primary"
        >
          TANAIS / Алматы
        </motion.span>

        <motion.h2 :variants="fadeUp">
          За каждой историей
          <span class="text-primary"> стоит человек. </span>
        </motion.h2>

        <motion.p :variants="fadeUp" class="max-w-xl">
          Мы работаем с зависимым поведением, созависимостью, тревожными
          состояниями, семейными и личностными кризисами.
        </motion.p>

        <motion.p :variants="fadeUp" class="max-w-xl">
          В центре нашего внимания — не только проявления проблемы, но и система
          процессов, которая поддерживает состояние человека.
        </motion.p>

        <!-- Center facts -->
        <motion.div :variants="stagger(0.08)" class="flex w-full flex-col">
          <motion.div
            v-for="(fact, index) in facts"
            :key="fact.title"
            :variants="fadeUp"
            class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-element border-border border-b py-6"
            :class="index == 0 ? 'border-t' : ''"
          >
            <!-- Index -->
            <span class="text-xs font-medium tabular-nums text-primary">
              {{ String(index + 1).padStart(2, "0") }}
            </span>

            <!-- Information -->
            <div class="flex flex-col gap-element-sm">
              <h3>
                {{ fact.title }}
              </h3>

              <p class="text-sm">
                {{ fact.description }}
              </p>
            </div>
          </motion.div>
        </motion.div>

        <!-- Actions -->
        <motion.div
          :variants="fadeUp"
          class="flex w-full flex-wrap items-center gap-element-sm"
        >
          <SharedButton icon="tabler:arrow-up-right" icon-class="icon-diagonal"
            >Обсудить ситуацию</SharedButton
          >
          <SharedButton
            variant="outline"
            icon="tabler:arrow-right"
            icon-class="icon-slide"
            >Наш подход</SharedButton
          >
        </motion.div>
      </motion.div>
    </motion.div>
  </motion.section>
</template>
