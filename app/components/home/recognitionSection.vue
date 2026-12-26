<script setup lang="ts">
import { motion } from "motion-v";
import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import Eyebrow from "../shared/eyebrow.vue";

const situations = [
  {
    id: "personal",
    index: "01",
    label: "Для себя",
    title: "Если вы замечаете это у себя",
    items: [
      "Возвращаетесь к игре, несмотря на решение остановиться.",
      "Становится сложно контролировать время и деньги, потраченные на игру.",
      "Мысли об игре мешают работе, отношениям или повседневной жизни.",
      "Появляется желание скрывать происходящее от близких.",
      "Попытки справиться самостоятельно не приводят к устойчивым изменениям.",
    ],
  },
  {
    id: "family",
    index: "02",
    label: "Для семьи и близких",
    title: "Если вы переживаете за близкого",
    items: [
      "Постоянно пытаетесь контролировать его поведение и решения.",
      "Берёте на себя последствия его поступков.",
      "Испытываете тревогу, эмоциональную усталость или бессилие.",
      "Собственные потребности и интересы отходят на второй план.",
      "Не знаете, как помочь близкому, не теряя при этом себя.",
    ],
  },
];
</script>

<template>
  <section
    id="recognition"
    class="grid items-start gap-section lg:grid-cols-[0.9fr_1.1fr] bg-primary/5"
  >
    <!-- Left column -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="flex min-w-0 flex-col items-start gap-content"
    >
      <!-- Eyebrow -->
      <motion.div :variants="fadeUp">
        <Eyebrow text="Когда стоит обратиться" />
      </motion.div>

      <!-- Heading -->
      <motion.h2 :variants="fadeUp">
        Иногда важно остановиться
        <span class="text-primary"> и услышать себя. </span>
      </motion.h2>

      <!-- Description -->
      <motion.p :variants="fadeUp" class="max-w-lg">
        Не всегда легко понять, в какой момент ситуация требует внимания.
        Особенно когда происходящее постепенно становится привычной частью
        жизни. Возможно, некоторые из этих переживаний вам знакомы.
      </motion.p>

      <!-- Editorial note -->
      <motion.div
        :variants="fadeUp"
        class="border-l-2 border-primary/50 py-1 pl-5 sm:pl-6"
      >
        <p class="max-w-md font-heading font-medium italic text-foreground">
          Не обязательно ждать, пока ситуация станет критической, чтобы
          обратиться за поддержкой.
        </p>
      </motion.div>

      <!-- CTA -->
      <motion.div :variants="fadeUp">
        <NuxtLink
          to="/contacts"
          class="group flex w-fit items-center gap-3 border-b border-primary/30 pb-2 text-sm font-medium text-primary transition-colors duration-300 hover:border-primary"
        >
          Поговорить со специалистом

          <Icon
            name="tabler:arrow-up-right"
            class="size-4 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          />
        </NuxtLink>
      </motion.div>
    </motion.div>

    <!-- Right column -->
    <div class="flex flex-col gap-content">
      <motion.article
        v-for="situation in situations"
        :key="situation.id"
        :variants="stagger(0.065)"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="flex flex-col gap-5 sm:gap-6"
      >
        <!-- Group index -->
        <motion.div :variants="fadeUp" class="flex items-center gap-3">
          <span class="text-sm font-medium tabular-nums text-primary">
            {{ situation.index }}
          </span>

          <span class="text-sm font-medium uppercase tracking-wider text-muted">
            {{ situation.label }}
          </span>
        </motion.div>

        <!-- Group heading -->
        <motion.h3 :variants="fadeUp">
          {{ situation.title }}
        </motion.h3>

        <!-- Situations list -->
        <ul class="flex flex-col">
          <motion.li
            v-for="item in situation.items"
            :key="item"
            :variants="fadeUp"
            class="flex items-start gap-4 border-t border-primary/10 py-4 last:border-b sm:gap-5 sm:py-5"
          >
            <Icon
              name="tabler:minus"
              class="mt-1 size-5 shrink-0 text-primary"
            />

            <span
              class="text-sm leading-relaxed text-foreground/80 sm:text-base"
            >
              {{ item }}
            </span>
          </motion.li>
        </ul>
      </motion.article>
    </div>

    <!-- Disclaimer -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex items-start gap-3 border-t border-primary/10 pt-6 lg:col-span-2"
    >
      <Icon
        name="tabler:info-circle"
        class="mt-0.5 size-4 shrink-0 text-primary"
      />

      <p class="max-w-3xl text-xs sm:text-sm">
        Эти ситуации не являются диагнозом. Каждая история индивидуальна и
        требует внимательного рассмотрения с учётом обстоятельств конкретного
        человека.
      </p>
    </motion.div>
  </section>
</template>
