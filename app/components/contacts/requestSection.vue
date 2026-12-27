<script setup lang="ts">
import { reactive } from "vue";
import { motion } from "motion-v";

import Eyebrow from "~/components/shared/eyebrow.vue";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import { contactLinks } from "~/data/contacts";
import { useLeadTracking } from "~/composables/useLeadTracking";

const { trackLead } = useLeadTracking();

const form = reactive({
  name: "",
  topic: "",
  message: "",
});

const topics = [
  "Игровая зависимость",
  "Другие формы зависимости",
  "Созависимость",
  "Пока не определился",
];

const fieldClass =
  "w-full min-w-0 rounded-2xl border border-border bg-bg px-4 py-3.5 text-foreground outline-none transition-colors duration-300 placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/10";

function sendToWhatsApp() {
  const name = form.name.trim();
  const topic = form.topic;
  const message = form.message.trim();

  const text = [
    "Здравствуйте! Обращение с сайта TANAIS.",
    name ? `Имя: ${name}` : "",
    topic ? `Тема обращения: ${topic}` : "",
    message ? `Вопрос: ${message}` : "",
    !topic && !message ? "Хотелось бы узнать подробнее о консультации." : "",
  ]
    .filter(Boolean)
    .join("\n");

  const url = `${contactLinks.whatsapp}?text=${encodeURIComponent(text)}`;

  // Preserve the existing conversion event.
  try {
    trackLead("whatsapp_form_submit", "contact_form");
  } finally {
    // Analytics must not prevent opening WhatsApp.
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
</script>

<template>
  <section
    id="contact-form"
    class="grid scroll-mt-32 items-start gap-content lg:grid-cols-[1.15fr_0.85fr]"
  >
    <!-- Request form -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex min-w-0 flex-col gap-content"
    >
      <!-- Heading -->
      <div class="flex flex-col items-start gap-element">
        <motion.div :variants="fadeUp">
          <Eyebrow text="Первое сообщение" />
        </motion.div>

        <motion.h2 :variants="fadeUp">
          Давайте

          <span class="italic text-primary"> познакомимся. </span>
        </motion.h2>

        <motion.p :variants="fadeUp" class="max-w-xl">
          Здесь можно подготовить первое сообщение. Заполните только те поля,
          которыми вам комфортно поделиться.
        </motion.p>

        <motion.span :variants="fadeUp" class="text-xs text-muted">
          Все поля необязательны.
        </motion.span>
      </div>

      <!-- Form -->
      <form class="flex flex-col gap-element" @submit.prevent="sendToWhatsApp">
        <!-- Name -->
        <motion.label :variants="fadeUp" class="flex flex-col gap-element-sm">
          <span class="text-sm font-medium"> Как к вам обращаться </span>

          <input
            v-model="form.name"
            :class="fieldClass"
            type="text"
            autocomplete="given-name"
            maxlength="80"
            placeholder="Ваше имя"
          />
        </motion.label>

        <!-- Topic selection -->
        <motion.fieldset
          :variants="fadeUp"
          class="flex min-w-0 flex-col gap-element-sm"
        >
          <legend class="mb-3 text-sm font-medium">Тема обращения</legend>

          <div class="grid gap-card sm:grid-cols-2">
            <label
              v-for="topic in topics"
              :key="topic"
              class="relative cursor-pointer"
            >
              <input
                v-model="form.topic"
                type="radio"
                name="contact-topic"
                :value="topic"
                class="peer sr-only"
              />

              <span
                class="flex h-full items-center gap-3 rounded-2xl border border-border bg-bg px-4 py-4 text-sm transition-colors duration-300 hover:border-primary/30 peer-checked:border-primary/40 peer-checked:bg-primary/5 peer-checked:text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-primary"
              >
                <span
                  class="flex size-5 shrink-0 items-center justify-center rounded-full border"
                  :class="
                    form.topic === topic ? 'border-primary' : 'border-border'
                  "
                  aria-hidden="true"
                >
                  <span
                    v-if="form.topic === topic"
                    class="size-2.5 rounded-full bg-primary"
                  />
                </span>

                {{ topic }}
              </span>
            </label>
          </div>

          <button
            v-if="form.topic"
            type="button"
            class="w-fit text-xs text-primary underline-offset-4 hover:underline"
            @click="form.topic = ''"
          >
            Сбросить выбор
          </button>
        </motion.fieldset>

        <!-- Message -->
        <motion.label :variants="fadeUp" class="flex flex-col gap-element-sm">
          <span class="text-sm font-medium"> Организационный вопрос </span>

          <textarea
            v-model="form.message"
            :class="fieldClass"
            class="min-h-32 resize-y"
            rows="4"
            maxlength="300"
            placeholder="Например, как записаться на консультацию?"
            aria-describedby="message-note"
          />

          <span
            id="message-note"
            class="flex flex-wrap items-start justify-between gap-2 text-xs text-muted"
          >
            <span> Без медицинских документов и личных подробностей. </span>

            <span class="tabular-nums"> {{ form.message.length }} / 300 </span>
          </span>
        </motion.label>

        <!-- Submit -->
        <motion.button
          :variants="fadeUp"
          type="submit"
          class="button button-primary group w-full"
        >
          Продолжить в WhatsApp

          <Icon
            name="tabler:brand-whatsapp"
            class="size-6 shrink-0"
            aria-hidden="true"
          />
        </motion.button>

        <!-- Privacy and submission explanation -->
        <motion.div :variants="fadeUp" class="flex items-start gap-3">
          <Icon
            name="tabler:info-circle"
            class="mt-0.5 size-5 shrink-0 text-primary"
            aria-hidden="true"
          />

          <p class="text-xs">
            Введённые данные будут переданы в WhatsApp через ссылку с
            подготовленным сообщением. Перед отправкой вы сможете проверить и
            отредактировать его. Для обсуждения личных обстоятельств лучше
            написать непосредственно в чате.
          </p>
        </motion.div>
      </form>
    </motion.div>

    <!-- Information panel -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="min-w-0"
    >
      <ContactsInfoPanel />
    </motion.div>
  </section>
</template>
