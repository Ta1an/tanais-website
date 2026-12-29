<script setup lang="ts">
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
    class="flex flex-col items-start gap-element card bg-white/5"
  >
    <!-- Heading -->
    <div class="flex flex-col items-start gap-element">
      <SharedEyebrow text="Центр TANAIS" variant="light" />

      <h2 class="text-white" id="contact-info-title">Приём по записи</h2>

      <p class="text-white/70">
        Перед посещением центра свяжитесь с нами, чтобы согласовать удобное
        время встречи.
      </p>
    </div>

    <!-- Contact information -->
    <dl class="flex w-full flex-col border-t border-white/15">
      <div
        v-for="item in information"
        :key="item.title"
        class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-element-sm border-b border-white/15 py-6"
      >
        <SharedIconBox :name="item.icon" variant="light" size="h4" />
        <div class="flex flex-col gap-2">
          <dt class="text-xs uppercase tracking-wider text-white">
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

      <p class="text-sm text-white/70">
        Познакомьтесь с нашим подходом и основными направлениями психологической
        помощи.
      </p>

      <SharedButton
        to="/about#diagnostics"
        variant="link-light"
        icon="tabler:arrow-up-right"
        icon-class="icon-diagonal"
      >
        Как проходит первичный разбор
      </SharedButton>
      <SharedButton
        to="/directions"
        variant="link-light"
        icon="tabler:arrow-up-right"
        icon-class="icon-diagonal"
      >
        Направления помощи
      </SharedButton>
    </div>
  </aside>
</template>
