<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from "vue";

import { AnimatePresence, motion } from "motion-v";

import {
  fadeUp,
  stagger,
  motionViewport,
  motionTransition,
} from "~/utils/motion";

import { faqCategories } from "~/data/faq";
import { contacts } from "~/data/contacts";

import Eyebrow from "../shared/eyebrow.vue";

const activeCategory = ref(faqCategories[0]!.id);

const activeQuestion = ref<string | null>(
  faqCategories[0]?.items[0]?.id ?? null,
);

const currentCategory = computed(() =>
  faqCategories.find((category) => category.id === activeCategory.value),
);

const questions = computed(() => currentCategory.value?.items ?? []);

// Category controls
function selectCategory(id: string) {
  if (activeCategory.value === id) return;

  const category = faqCategories.find((item) => item.id === id);

  if (!category) return;

  activeCategory.value = id;
  activeQuestion.value = category.items[0]?.id ?? null;
}

// Accordion controls
function toggleQuestion(id: string) {
  activeQuestion.value = activeQuestion.value === id ? null : id;
}

// Reduced motion
const reducedMotion = ref(false);

let mediaQuery: MediaQueryList | null = null;

function updateMotionPreference() {
  reducedMotion.value = mediaQuery?.matches ?? false;
}

onMounted(() => {
  mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  updateMotionPreference();

  mediaQuery.addEventListener("change", updateMotionPreference);
});

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener("change", updateMotionPreference);
});

const accordionTransition = computed(() =>
  reducedMotion.value ? { duration: 0 } : motionTransition.fast,
);
</script>

<template>
  <section
    id="faq"
    class="grid items-start gap-10 sm:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 xl:gap-24"
  >
    <!-- Left column -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.medium"
      class="flex min-w-0 flex-col items-start gap-6 lg:sticky lg:top-28 lg:gap-8"
    >
      <!-- Eyebrow -->
      <motion.div :variants="fadeUp">
        <Eyebrow text="Частые вопросы" />
      </motion.div>

      <!-- Heading -->
      <motion.h2 :variants="fadeUp">
        Вопросы, которые
        <span class="text-primary"> важно прояснить. </span>
      </motion.h2>

      <!-- Description -->
      <motion.p :variants="fadeUp" class="max-w-lg leading-relaxed text-muted">
        Перед обращением за психологической помощью могут возникать сомнения.
        Собрали ответы на вопросы, которые помогут лучше понять наш подход и
        формат работы.
      </motion.p>

      <!-- Contact card -->
      <motion.div
        :variants="fadeUp"
        class="flex w-full flex-col items-start gap-5 rounded-outer border border-primary/10 bg-primary/5 p-6 sm:p-8"
      >
        <div
          class="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary"
        >
          <Icon name="tabler:message-circle" class="size-6" />
        </div>

        <div class="flex flex-col gap-3">
          <h3 class="font-heading font-medium">Не нашли свой ответ?</h3>

          <p class="max-w-sm text-sm leading-relaxed text-muted">
            Вы всегда можете задать нам свой вопрос и обсудить то, что важно
            именно для вас.
          </p>
        </div>

        <!-- WhatsApp -->
        <a
          v-if="contacts.whatsappRaw"
          :href="`https://wa.me/${contacts.whatsappRaw}`"
          target="_blank"
          rel="noopener noreferrer"
          class="group flex w-fit items-center gap-3 border-b border-primary/30 pb-2 text-sm font-medium text-primary transition-colors hover:border-primary"
        >
          <Icon name="tabler:brand-whatsapp" class="size-5 shrink-0" />

          Написать в WhatsApp

          <Icon
            name="tabler:arrow-up-right"
            class="size-4 shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          />
        </a>

        <!-- Contacts fallback -->
        <NuxtLink
          v-else
          to="/contacts"
          class="group flex w-fit items-center gap-3 border-b border-primary/30 pb-2 text-sm font-medium text-primary transition-colors hover:border-primary"
        >
          Связаться с нами

          <Icon
            name="tabler:arrow-up-right"
            class="size-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          />
        </NuxtLink>
      </motion.div>
    </motion.div>

    <!-- Right column -->
    <motion.div
      :variants="fadeUp"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="flex min-w-0 flex-col gap-8 lg:gap-10"
    >
      <!-- Categories -->
      <div
        role="group"
        aria-label="Категории вопросов"
        class="flex flex-wrap gap-2 sm:gap-3"
      >
        <button
          v-for="category in faqCategories"
          :key="category.id"
          type="button"
          :aria-pressed="activeCategory === category.id"
          class="cursor-pointer rounded-full border px-4 py-2.5 text-xs font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:px-5 sm:py-3 sm:text-sm"
          :class="
            activeCategory === category.id
              ? 'border-primary bg-primary text-white'
              : 'border-border text-muted hover:border-primary/40 hover:text-primary'
          "
          @click="selectCategory(category.id)"
        >
          {{ category.label }}
        </button>
      </div>

      <!-- Category information -->
      <div class="flex items-center justify-between gap-4" aria-live="polite">
        <span class="text-xs font-medium uppercase tracking-wider text-muted">
          {{ currentCategory?.label }}
        </span>

        <span class="text-xs tabular-nums text-primary">
          {{ String(questions.length).padStart(2, "0") }}
          / Вопросы
        </span>
      </div>

      <!-- Accordion -->
      <div class="flex flex-col border-t border-border">
        <article
          v-for="(item, index) in questions"
          :key="item.id"
          class="border-b border-border"
        >
          <!-- Question -->
          <h3 class="m-0">
            <button
              :id="`faq-question-${item.id}`"
              type="button"
              :aria-expanded="activeQuestion === item.id"
              :aria-controls="`faq-answer-${item.id}`"
              class="group grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:gap-5 sm:py-6 lg:py-8"
              @click="toggleQuestion(item.id)"
            >
              <!-- Index -->
              <span class="text-xs font-normal tabular-nums text-muted">
                {{ String(index + 1).padStart(2, "0") }}
              </span>

              <!-- Question text -->
              <span
                class="font-body text-base font-medium leading-snug transition-colors duration-300 sm:text-lg lg:text-xl"
                :class="
                  activeQuestion === item.id
                    ? 'text-primary'
                    : 'text-foreground group-hover:text-primary'
                "
              >
                {{ item.question }}
              </span>

              <!-- Plus / Minus -->
              <span
                aria-hidden="true"
                class="relative flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 sm:size-11"
                :class="
                  activeQuestion === item.id
                    ? 'border-primary bg-primary text-white'
                    : 'border-primary/15 text-primary group-hover:bg-primary/5'
                "
              >
                <!-- Horizontal line -->
                <span class="absolute h-px w-4 rounded-full bg-current" />

                <!-- Vertical line -->
                <span
                  class="absolute h-4 w-px rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none"
                  :class="activeQuestion === item.id ? 'rotate-90' : 'rotate-0'"
                />
              </span>
            </button>
          </h3>

          <!-- Answer wrapper -->
          <div
            :id="`faq-answer-${item.id}`"
            :aria-labelledby="`faq-question-${item.id}`"
            :aria-hidden="activeQuestion !== item.id"
            role="region"
          >
            <AnimatePresence :initial="false">
              <motion.div
                v-if="activeQuestion === item.id"
                :key="item.id"
                :initial="{
                  height: 0,
                  opacity: 0,
                }"
                :animate="{
                  height: 'auto',
                  opacity: 1,
                }"
                :exit="{
                  height: 0,
                  opacity: 0,
                }"
                :transition="accordionTransition"
                class="overflow-hidden"
              >
                <div
                  class="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-3 pb-6 sm:gap-5 sm:pb-8"
                >
                  <!-- Alignment spacer -->
                  <span
                    aria-hidden="true"
                    class="invisible text-xs tabular-nums"
                  >
                    {{ String(index + 1).padStart(2, "0") }}
                  </span>

                  <!-- Answer -->
                  <p class="text-sm leading-relaxed text-muted sm:text-base">
                    {{ item.answer }}
                  </p>

                  <!-- Alignment spacer -->
                  <span aria-hidden="true" class="size-10 sm:size-11" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </article>
      </div>

      <!-- Additional note -->
      <div class="flex items-start gap-3">
        <Icon
          name="tabler:info-circle"
          class="mt-0.5 size-4 shrink-0 text-primary"
        />

        <p class="max-w-xl text-xs leading-relaxed text-muted">
          Ответы носят информационный характер и не заменяют индивидуальную
          консультацию специалиста.
        </p>
      </div>
    </motion.div>
  </section>
</template>
