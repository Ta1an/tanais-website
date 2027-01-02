<script setup lang="ts">
import { motion } from "motion-v";


import { fadeUp, stagger, containerVariants } from "~/utils/motion";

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
const { initial, animate } = useRevealMotion("mount");
</script>

<template>
  <motion.section
    :variants="containerVariants"
    :initial="initial"
    :animate="animate"
    class="pt-section grid items-center lg:grid-cols-[1.2fr_0.8fr]"
  >
    <!-- Main composition -->
    <motion.div
      :variants="stagger(0.1, 0.1)"
      initial="hidden"
      animate="visible"
      class="flex flex-col items-start gap-element"
    >
      <motion.div :variants="fadeUp">
        <SharedEyebrow text="Контакты" />
      </motion.div>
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
        <SharedButton
          :href="contactLinks.whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          icon="tabler:brand-whatsapp"
          icon-position="left"
          @click="trackLead('whatsapp_click', 'contact_hero')"
        >
          Написать в WhatsApp
        </SharedButton>

        <SharedButton
          :href="contactLinks.phone"
          variant="outline"
          icon="tabler:phone"
          icon-position="left"
          @click="trackLead('phone_click', 'contact_hero')"
        >
          Позвонить
        </SharedButton>
      </motion.div>
    </motion.div>

    <!-- First contact guide -->
    <motion.div
    :variants="fadeUp"
      class="flex flex-col bg-primary/5 gap-element card"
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

      <h3>Как сделать первый шаг?</h3>

      <!-- Steps -->
      <ol class="flex flex-col border-t border-primary/15">
        <li
          v-for="step in steps"
          :key="step.number"
          class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-element-sm border-b border-primary/15 py-5"
        >
          <span class="text-xs font-medium tabular-nums text-primary">
            {{ step.number }}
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
          class="size-5 shrink-0 text-primary"
          aria-hidden="true"
        />

        <p class="text-sm">
          Вы сами определяете, чем готовы поделиться при первом обращении.
        </p>
      </div>
    </motion.div>
  </motion.section>
</template>
