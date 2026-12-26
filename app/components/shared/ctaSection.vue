<script setup lang="ts">
import { computed } from "vue";
import { motion } from "motion-v";

import { fadeUp, motionViewport, stagger } from "~/utils/motion";

type CtaButton = {
  text: string;
  to?: string;
  icon?: string;
  target?: "_blank" | "_self";
};

type TrustItem = {
  text: string;
  icon: string;
};

type CtaImage = {
  src: string;
  alt?: string;
};

type Props = {
  eyebrow?: string;

  title: string;
  titleHighlight?: string;
  gradientTitle?: string;
  text: string;

  primaryButton: CtaButton;
  secondaryButton?: CtaButton;

  image?: CtaImage;
  icon?: string;
  sectionId?: string;

  trustItems?: TrustItem[];
};

const props = withDefaults(defineProps<Props>(), {
  eyebrow: "Первый шаг",
  sectionId: "contact",
});

const defaultTrustItems: TrustItem[] = [
  {
    icon: "tabler:lock",
    text: "Конфиденциально",
  },
  {
    icon: "tabler:user-check",
    text: "Индивидуальный разбор",
  },
  {
    icon: "tabler:route",
    text: "Понятный следующий шаг",
  },
];

const trustItems = computed(() => props.trustItems ?? defaultTrustItems);

// Compatibility with previous CTA components
const highlightedTitle = computed(
  () => props.titleHighlight ?? props.gradientTitle,
);
</script>

<template>
  <section
    :id="sectionId"
    class="relative isolate flex flex-col gap-section overflow-hidden"
  >
    <!-- Main composition -->
    <div
      class="grid items-center gap-content bg-secondary card py-(--y-padding)"
      :class="
        image
          ? 'lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 xl:gap-20'
          : 'mx-auto w-full'
      "
    >
      <!-- Content -->
      <motion.div
        :variants="stagger(0.1)"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.medium"
        class="flex min-w-0 flex-col gap-content"
        :class="image ? 'items-start text-left' : 'items-center text-center'"
      >
        <!-- Eyebrow -->
        <motion.div :variants="fadeUp"
          ><SharedEyebrow :text="eyebrow" variant="light"
        /></motion.div>

        <!-- Heading -->
        <motion.h2 :variants="fadeUp" class="text-white">
          {{ title }}

          <span v-if="highlightedTitle" class="block text-white/70">
            {{ highlightedTitle }}
          </span>
        </motion.h2>

        <!-- Description -->
        <motion.p :variants="fadeUp" class="max-w-xl text-white/80">
          {{ text }}
        </motion.p>

        <!-- Actions -->
        <motion.div
          :variants="fadeUp"
          class="flex w-full flex-wrap items-center gap-3 sm:gap-4"
          :class="!image && 'justify-center'"
        >
          <!-- Primary button -->
          <NuxtLink
            :to="primaryButton.to ?? '/contacts'"
            :target="primaryButton.target"
            :rel="
              primaryButton.target === '_blank'
                ? 'noopener noreferrer'
                : undefined
            "
            class="button button-light group w-full sm:w-fit"
          >
            {{ primaryButton.text }}

            <Icon
              :name="primaryButton.icon ?? 'tabler:arrow-up-right'"
              class="size-4 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5"
            />
          </NuxtLink>

          <!-- Secondary button -->
          <NuxtLink
            v-if="secondaryButton"
            :to="secondaryButton.to ?? '/contacts'"
            :target="secondaryButton.target"
            :rel="
              secondaryButton.target === '_blank'
                ? 'noopener noreferrer'
                : undefined
            "
            class="button button-outline-light group w-full sm:w-fit"
          >
            <Icon
              v-if="secondaryButton.icon"
              :name="secondaryButton.icon"
              class="size-5 shrink-0"
            />

            {{ secondaryButton.text }}
          </NuxtLink>
        </motion.div>
      </motion.div>

      <!-- Optional visual -->
      <motion.figure
        v-if="image"
        :variants="fadeUp"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="min-w-0"
      >
        <div
          class="relative aspect-5/3 overflow-hidden rounded-outer bg-white/5 lg:aspect-4/5"
        >
          <img
            :src="image.src"
            :alt="image.alt ?? ''"
            loading="lazy"
            decoding="async"
            class="size-full object-cover"
          />
        </div>
      </motion.figure>

      <motion.ul
        v-if="trustItems.length"
        :variants="stagger(0.08)"
        initial="hidden"
        while-in-view="visible"
        :in-view-options="motionViewport.early"
        class="flex flex-wrap items-center justify-evenly gap-x-6 gap-y-4 border-t border-white/15 pt-6 lg:pt-8"
      >
        <motion.li
          v-for="item in trustItems"
          :key="item.text"
          :variants="fadeUp"
          class="flex items-center gap-3 text-xs text-white/80 sm:text-sm"
        >
          <Icon :name="item.icon" class="size-5 shrink-0 text-white/85" />

          {{ item.text }}
        </motion.li>
      </motion.ul>
    </div>
  </section>
</template>
