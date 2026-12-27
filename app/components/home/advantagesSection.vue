<script setup lang="ts">
import { motion } from "motion-v";
import { fadeUp, stagger, motionViewport } from "~/utils/motion";
</script>

<template>
  <section
    id="advantages"
    class="relative isolate flex flex-col gap-content overflow-hidden bg-secondary"
  >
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
          <SharedEyebrow text="Почему мы" />
        </motion.div>

        <!-- Title -->
        <motion.h2 :variants="fadeUp" class="text-white">
          Помощь, в основе которой —

          <span class="text-white/65"> доверие. </span>
        </motion.h2>
      </div>

      <!-- Description -->
      <motion.p :variants="fadeUp" class="max-w-xl text-white/80">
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
        class="group flex flex-col justify-between border border-white/10 bg-white/8 sm:col-span-2 card"
      >
        <!-- Card header -->
        <div class="flex items-start justify-between">
          <span
            class="text-xs font-medium uppercase tracking-wider text-white/70"
          >
            01 / Профессиональный опыт
          </span>

          <Icon name="tabler:school" class="size-8 shrink-0 text-white/80" />
        </div>

        <!-- Main content -->
        <div class="flex flex-col gap-element">
          <span
            class="font-heading text-[clamp(3rem,7vw,5.5rem)] font-medium leading-none tracking-tight text-white"
          >
            20 лет
          </span>

          <h3 class="text-white">Работы с зависимостями</h3>

          <p class="max-w-xl text-sm sm:text-base text-white/80">
            Опыт руководителя центра в работе с зависимым поведением и его
            влиянием на жизнь человека и его близких.
          </p>
        </div>
      </motion.article>

      <!-- 02 / Confidentiality -->
      <motion.article
        :variants="fadeUp"
        class="group flex flex-col justify-between card"
      >
        <div class="flex items-start justify-between">
          <span class="text-xs font-medium tabular-nums text-primary">
            02 /
          </span>

          <Icon
            name="tabler:shield-check"
            class="size-8 shrink-0 text-primary"
          />
        </div>

        <div class="flex flex-col gap-element-sm">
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
        class="group flex flex-col justify-between card border border-white/10 bg-white/8"
      >
        <div class="flex items-start justify-between">
          <span class="text-xs font-medium tabular-nums text-white/70">
            03 /
          </span>

          <Icon
            name="tabler:home-heart"
            class="size-8 shrink-0 text-white/80"
          />
        </div>

        <div class="flex flex-col gap-element-sm">
          <h3 class="text-white">Без изоляции</h3>

          <p class="text-sm text-white/80">
            Амбулаторный формат психологической помощи без необходимости
            отрываться от привычной жизненной среды.
          </p>
        </div>
      </motion.article>

      <!-- 04 / Individual approach -->
      <motion.article
        :variants="fadeUp"
        class="group grid min-h-72 overflow-hidden card p-0 border border-white/10 bg-white/8 sm:col-span-2 md:grid-cols-[1fr_0.85fr]"
      >
        <!-- Content -->
        <div class="flex flex-col justify-between p-card">
          <div class="flex items-start justify-between">
            <span class="text-xs font-medium tabular-nums text-white/70"> 04 / </span>

            <Icon
              name="tabler:heart-handshake"
              class="size-8 shrink-0 text-white/80"
            />
          </div>

          <div class="flex flex-col gap-element-sm">
            <h3 class="text-white">У каждого свой путь</h3>

            <p class="text-sm text-white/80">
              Индивидуальный подход с учётом особенностей человека, его
              жизненных обстоятельств и отношений с близкими.
            </p>
          </div>
        </div>

        <!-- Photo -->
        <div class="relative aspect-4/3 overflow-hidden">
          <img
            src="/img/advantages/approach.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            class="absolute inset-0 size-full object-cover"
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
      class="flex flex-col items-start justify-between gap-6 border-t border-border pt-6 sm:flex-row sm:items-center"
    >
      <p class="text-sm text-white/75">Уважение к человеку на каждом этапе работы.</p>

      <SharedButton
        variant="outline-light"
        icon="tabler:arrow-right"
        icon-class="icon-slide"
        >Подробнее о центре</SharedButton
      >
    </motion.div>
  </section>
</template>
