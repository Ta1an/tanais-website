<script setup lang="ts">
import { motion } from "motion-v";

import {
  fadeUp,
  stagger,
  textReveal,
  imageReveal,
  scaleOut,
  containerVariants,
} from "~/utils/motion";

const centerFacts = [
  {
    title: "20 лет",
    description: "Опыта руководителя в работе с зависимостями",
  },
  {
    title: "Без изоляции",
    description: "Амбулаторный формат психологической помощи",
  },
  {
    title: "Индивидуально",
    description: "Работа с учётом человека и его семьи",
  },
];
const assetUrl = useAssetUrl();
const { initial, animate } = useRevealMotion("mount");
</script>

<template>
  <motion.section
    :variants="containerVariants"
    :initial="initial"
    :animate="animate"
    id="home"
    class="pt-section"
  >
    <div class="grid grid-cols-1 items-center gap-content lg:grid-cols-[1.1fr_0.9fr]">
      <div class="flex flex-col items-start gap-element">
        <motion.div
          :variants="stagger(0, 0.3)"
          class="flex flex-col items-start gap-element"
        >
          <!-- Eyebrow -->
          <motion.div :variants="fadeUp">
            <SharedEyebrow text="Психологическая помощь · Алматы" />
          </motion.div>

          <!-- Heading -->
          <motion.h1 :variants="stagger(0.3)">
            <span class="block overflow-hidden">
              <motion.span :variants="textReveal" class="block">
                Путь к изменениям начинается
              </motion.span>
            </span>

            <span class="block overflow-hidden">
              <motion.span :variants="textReveal" class="block text-primary">
                с понимания.
              </motion.span>
            </span>
          </motion.h1>
        </motion.div>

        <!-- Description -->
        <motion.div
          :variants="stagger(0.2, 0.8)"
          class="flex w-full flex-col items-start gap-element"
        >
          <motion.p :variants="fadeUp" class="max-w-2xl">
            Помогаем людям с игровой зависимостью, созависимостью и их близким
            разобраться в происходящем, восстановить опору и определить
            дальнейшие шаги.
          </motion.p>

          <!-- Actions -->
          <motion.div
            :variants="stagger(0.2, 0)"
            class="flex w-full flex-wrap items-center gap-element-sm"
          >
            <motion.div :variants="fadeUp">
              <SharedButton
                to="/contacts"
                icon="tabler:arrow-up-right"
                icon-class="icon-diagonal"
              >
                Обсудить ситуацию
              </SharedButton>
            </motion.div>
            <motion.div :variants="fadeUp">
              <SharedButton
                to="/directions"
                variant="outline"
                icon="tabler:arrow-right"
                icon-class="icon-slide"
              >
                Посмотреть направления
              </SharedButton>
            </motion.div>
          </motion.div>

          <!-- Trust indicators -->
          <motion.div
            :variants="stagger(0.2, 0)"
            class="flex flex-wrap items-center gap-element-sm"
          >
            <motion.div
              :variants="fadeUp"
              class="flex items-center gap-1 text-sm text-muted"
            >
              <Icon
                name="tabler:shield-check"
                class="size-4 shrink-0 text-primary"
              />

              Конфиденциально
            </motion.div>

            <motion.div
              :variants="fadeUp"
              class="flex items-center gap-1 text-sm text-muted"
            >
              <Icon
                name="tabler:heart-handshake"
                class="size-4 shrink-0 text-primary"
              />

              Без осуждения
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <!-- Visual -->
      <motion.figure
        :variants="stagger(0.2)"
        class="flex min-w-0 flex-col gap-element-sm"
      >
        <motion.div
          :variants="imageReveal"
          class="aspect-4/3 overflow-hidden rounded-outer lg:aspect-square shadow-md"
        >
          <motion.img
            :variants="scaleOut"
            :src="assetUrl('/img/home/hero.jpg')"
            alt="Специалист TANAIS во время психологической консультации"
            format="webp"
            width="1600"
            height="1200"
            sizes="100vw lg:50vw xl:640px"
            quality="85"
            loading="eager"
            fetchpriority="high"
            class="size-full object-cover"
          />
        </motion.div>

        <!-- Editorial caption -->
        <motion.figcaption
          :variants="fadeUp"
          class="flex flex-wrap items-center justify-between gap-2 text-xs text-muted"
        >
          <span class="flex items-center gap-2">
            <span class="size-1.5 rounded-full bg-primary" />

            Центр психологической помощи TANAIS
          </span>

          <span>Алматы, Казахстан</span>
        </motion.figcaption>
      </motion.figure>
    </div>

    <!-- Center facts -->
    <motion.div
      :variants="stagger(0.1, 0)"
      class="grid grid-cols-1 gap-card sm:border-y border-y-0 border-border sm:grid-cols-3 py-8"
    >
      <motion.div
        v-for="(fact, index) in centerFacts"
        :key="fact.title"
        :variants="fadeUp"
        class="flex flex-col gap-element-sm sm:px-6 lg:px-10 border-t pt-6 sm:border-t-0 sm:pt-0"
        :class="[
          index > 0 ? 'border-border sm:border-l' : 'sm:pl-0',

          index === centerFacts.length - 1 ? 'sm:pr-0' : '',
        ]"
      >
        <!-- Fact -->
        <div class="flex flex-col gap-element-sm">
          <span
            class="font-heading font-semibold text-foreground text-[clamp(1.5rem,2vw,2.5rem)]"
          >
            {{ fact.title }}
          </span>

          <p class="text-sm">
            {{ fact.description }}
          </p>
        </div>
      </motion.div>
    </motion.div>
  </motion.section>
</template>
