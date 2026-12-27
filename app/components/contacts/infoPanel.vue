<script setup lang="ts">
import Eyebrow from "~/components/shared/eyebrow.vue";

import { contacts } from "~/data/contacts";

const information = [
  {
    icon: "tabler:map-pin",
    title: "Адрес центра",
    text: contacts.address,
  },
  {
    icon: "tabler:clock",
    title: "График работы",
    text: contacts.hours,
  },
  {
    icon: "tabler:users-group",
    title: "Формат обращения",
    text: "Индивидуальные обращения, работа с родственниками и семьёй.",
  },
];
</script>

<template>
  <aside
    aria-labelledby="contact-info-title"
    class="flex min-w-0 flex-col items-start gap-content rounded-outer bg-primary/5 p-card"
  >
    <!-- Heading -->
    <div class="flex flex-col items-start gap-element">
      <Eyebrow text="Центр TANAIS" />

      <h2 id="contact-info-title">
        Приём

        <span class="block italic text-primary"> по записи. </span>
      </h2>

      <p>
        Перед посещением центра свяжитесь с нами, чтобы согласовать удобное
        время встречи.
      </p>
    </div>

    <!-- Contact information -->
    <dl class="flex w-full flex-col border-t border-primary/15">
      <div
        v-for="item in information"
        :key="item.title"
        class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-element-sm border-b border-primary/15 py-6"
      >
        <div
          class="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/15 text-primary"
        >
          <Icon :name="item.icon" class="size-5" aria-hidden="true" />
        </div>

        <div class="flex min-w-0 flex-col gap-2">
          <dt class="text-xs uppercase tracking-wider text-primary">
            {{ item.title }}
          </dt>

          <dd class="font-medium">
            {{ item.text }}
          </dd>
        </div>
      </div>
    </dl>

    <!-- Additional navigation -->
    <div class="flex flex-col items-start gap-element">
      <span class="font-heading text-xl font-medium">
        Хотите узнать больше перед обращением?
      </span>

      <p class="text-sm">
        Познакомьтесь с нашим подходом и основными направлениями психологической
        помощи.
      </p>

      <NuxtLink
        to="/about#diagnostics"
        class="group flex items-center gap-3 text-sm font-medium text-primary"
      >
        Как проходит первичный разбор

        <Icon
          name="tabler:arrow-up-right"
          class="size-5 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </NuxtLink>

      <NuxtLink
        to="/directions"
        class="group flex items-center gap-3 text-sm font-medium text-primary"
      >
        Направления помощи

        <Icon
          name="tabler:arrow-up-right"
          class="size-5 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </NuxtLink>
    </div>
  </aside>
</template>
