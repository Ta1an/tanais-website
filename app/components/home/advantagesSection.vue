<script setup lang="ts">
import { motion } from "motion-v";
import { fadeUp, stagger, motionViewport } from "~/utils/motion";
</script>

<template>
  <section
    id="advantages"
    class="relative isolate flex flex-col gap-10 overflow-hidden rounded-outer bg-primary/5"
  >
    <!-- Section heading -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div class="flex flex-col items-start gap-6">
        <!-- Eyebrow -->
        <motion.div :variants="fadeUp">
          <Eyebrow text="О центре" />
        </motion.div>

        <!-- Title -->
        <motion.h2 :variants="fadeUp">
          Помощь, в основе которой —

          <span class="text-primary"> доверие. </span>
        </motion.h2>
      </div>

      <!-- Description -->
      <motion.p :variants="fadeUp" class="max-w-xl">
        Мы уделяем внимание не только тому, с чем обращается человек, но и тому,
        в каких условиях происходят его изменения.
      </motion.p>
    </motion.div>

    <!-- Bento grid -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-card"
    >
      <!-- 01 / Experience -->
      <motion.article
        :variants="fadeUp"
        class="group flex flex-col justify-between gap-8 sm:col-span-2 card"
      >
        <!-- Card header -->
        <div class="flex items-start justify-between gap-4">
          <span class="text-xs font-medium uppercase tracking-wider">
            01 / Профессиональный опыт
          </span>

          <Icon name="tabler:school" class="size-8 shrink-0" />
        </div>

        <!-- Main content -->
        <div class="flex flex-col gap-4">
          <span
            class="font-heading text-[clamp(3rem,7vw,6.5rem)] font-medium leading-none tracking-tight text-primary"
          >
            20 лет
          </span>

          <h3 class="font-heading font-medium">Работы с зависимостями</h3>

          <p class="max-w-xl text-sm sm:text-base">
            Опыт руководителя центра в работе с зависимым поведением и его
            влиянием на жизнь человека и его близких.
          </p>
        </div>
      </motion.article>

      <!-- 02 / Confidentiality -->
      <motion.article
        :variants="fadeUp"
        class="group flex flex-col justify-between gap-10 card"
      >
        <div class="flex items-start justify-between">
          <span class="text-xs font-medium tabular-nums text-primary">
            02 /
          </span>

          <Icon
            name="tabler:shield-check"
            class="size-8 shrink-0 text-primary transition-transform duration-500 motion-safe:group-hover:scale-110"
          />
        </div>

        <div class="flex flex-col gap-4">
          <h3>Конфиденциальность</h3>

          <p class="text-sm">
            Уважительное отношение к личной истории, переживаниям и приватности
            человека.
          </p>
        </div>
      </motion.article>

      <!-- 03 / Outpatient format -->
      <motion.article
        :variants="fadeUp"
        class="group flex flex-col justify-between gap-10 card"
      >
        <div class="flex items-start justify-between">
          <span class="text-xs font-medium tabular-nums"> 03 / </span>

          <Icon
            name="tabler:home-heart"
            class="size-8 shrink-0 text-white/80 transition-transform duration-500 motion-safe:group-hover:scale-110"
          />
        </div>

        <div class="flex flex-col gap-4">
          <h3>Без изоляции</h3>

          <p class="text-sm">
            Амбулаторный формат психологической помощи без необходимости
            отрываться от привычной жизненной среды.
          </p>
        </div>
      </motion.article>

      <!-- 04 / Individual approach -->
      <motion.article
        :variants="fadeUp"
        class="group grid min-h-72 overflow-hidden card p-0 sm:col-span-2 md:grid-cols-[1fr_0.85fr]"
      >
        <!-- Content -->
        <div class="flex flex-col justify-between p-card">
          <div class="flex items-start justify-between">
            <span class="text-xs font-medium tabular-nums"> 04 / </span>

            <Icon name="tabler:heart-handshake" class="size-8 shrink-0" />
          </div>

          <div class="flex flex-col gap-4">
            <h3>У каждого свой путь</h3>

            <p class="text-sm">
              Индивидуальный подход с учётом особенностей человека, его
              жизненных обстоятельств и отношений с близкими.
            </p>
          </div>
        </div>

        <!-- Photo -->
        <div class="relative aspect-[5/3] overflow-hidden md:aspect-auto">
          <img
            src="/img/advantages/approach.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
        </div>
      </motion.article>
    </motion.div>

    <!-- Section bottom -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center lg:pt-8"
    >
      <p class="text-sm leading-relaxed text-white/75">
        Уважение к человеку на каждом этапе работы.
      </p>

      <NuxtLink
        to="/about"
        class="group flex w-fit shrink-0 items-center gap-3 border-b border-white/40 pb-2 text-sm font-medium text-white transition-colors hover:border-white"
      >
        Подробнее о центре

        <Icon
          name="tabler:arrow-up-right"
          class="size-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
        />
      </NuxtLink>
    </motion.div>
  </section>
</template>
