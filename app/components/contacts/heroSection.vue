<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "~/components/shared/eyebrow.vue";

import { fadeUp, fadeScale, stagger } from "~/utils/motion";

import { contactLinks } from "~/data/contacts";
import { useLeadTracking } from "~/composables/useLeadTracking";

const { trackLead } = useLeadTracking();

const steps = [
  {
    number: "01",
    title: "Выберите удобный способ связи",
  },
  {
    number: "02",
    title: "Расскажите о своём запросе",
  },
  {
    number: "03",
    title: "Обсудите возможные дальнейшие шаги",
  },
];
</script>

<template>
  <section class="pt-section flex flex-col gap-content">
    <!-- Editorial header -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      animate="visible"
      class="flex flex-wrap items-center justify-between gap-element-sm border-b border-border pb-6"
    >
      <Eyebrow text="Контакты" />

      <span class="text-xs uppercase tracking-wider text-muted">
        TANAIS / Contact
      </span>
    </motion.div>

    <!-- Main composition -->
    <div class="grid items-center gap-content lg:grid-cols-[1.2fr_0.8fr]">
      <!-- Content -->
      <motion.div
        :variants="stagger(0.1, 0.1)"
        initial="hidden"
        animate="visible"
        class="flex min-w-0 flex-col items-start gap-element"
      >
        <motion.h1 :variants="fadeUp">
          Начать можно

          <span class="block italic text-primary"> с обычного разговора. </span>
        </motion.h1>

        <motion.p :variants="fadeUp" class="max-w-2xl">
          Не обязательно заранее знать диагноз, специалиста или формат работы.
          Расскажите, что вас беспокоит, — вместе мы постараемся определить
          подходящий первый шаг.
        </motion.p>

        <!-- Contact actions -->
        <motion.div
          :variants="fadeUp"
          class="flex flex-wrap items-center gap-element-sm"
        >
          <a
            :href="contactLinks.whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            class="button button-primary"
            @click="trackLead('whatsapp_click', 'contact_hero')"
          >
            <Icon
              name="tabler:brand-whatsapp"
              class="size-6 shrink-0"
              aria-hidden="true"
            />

            Написать в WhatsApp
          </a>

          <a
            :href="contactLinks.phone"
            class="button button-outline"
            @click="trackLead('phone_click', 'contact_hero')"
          >
            <Icon
              name="tabler:phone"
              class="size-5 shrink-0"
              aria-hidden="true"
            />

            Позвонить
          </a>
        </motion.div>

        <motion.a
          href="#contact-form"
          :variants="fadeUp"
          class="group flex items-center gap-3 text-sm font-medium text-primary"
        >
          Подготовить сообщение

          <Icon
            name="tabler:arrow-down"
            class="size-4 transition-transform duration-300 motion-safe:group-hover:translate-y-1"
            aria-hidden="true"
          />
        </motion.a>
      </motion.div>

      <!-- First contact guide -->
      <motion.div
        :variants="fadeScale"
        initial="hidden"
        animate="visible"
        class="flex min-w-0 flex-col gap-element rounded-outer bg-primary/5 p-card"
      >
        <div class="flex items-center justify-between gap-3">
          <span class="text-xs uppercase tracking-wider text-primary">
            Первичное обращение
          </span>

          <Icon
            name="tabler:message-circle"
            class="size-7 text-primary"
            aria-hidden="true"
          />
        </div>

        <h2 class="font-heading text-2xl font-medium sm:text-3xl">
          Как сделать первый шаг?
        </h2>

        <!-- Steps -->
        <ol class="flex flex-col border-t border-primary/15">
          <li
            v-for="step in steps"
            :key="step.number"
            class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-element-sm border-b border-primary/15 py-5"
          >
            <span class="text-xs font-medium tabular-nums text-primary">
              {{ step.number }} /
            </span>

            <span class="font-medium">
              {{ step.title }}
            </span>
          </li>
        </ol>

        <!-- Note -->
        <div class="flex items-start gap-3">
          <Icon
            name="tabler:lock"
            class="mt-0.5 size-5 shrink-0 text-primary"
            aria-hidden="true"
          />

          <p class="text-sm">
            Вы сами определяете, чем готовы поделиться при первом обращении.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
</template>
