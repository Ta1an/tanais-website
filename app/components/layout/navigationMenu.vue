<script setup lang="ts">
import { onMounted, ref } from "vue";
import { motion } from "motion-v";

import { navigation, directionLinks, aboutLinks } from "~/data/navigation";

import { contacts } from "~/data/contacts";

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  navigate: [];
}>();

const route = useRoute();

const reducedMotion = ref(false);

onMounted(() => {
  reducedMotion.value = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
});

const ease = [0.22, 1, 0.36, 1] as const;

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

function isActive(href: string) {
  const current = normalizePath(route.path);
  const target = normalizePath(href);

  if (target === "/") return current === "/";

  return current === target || current.startsWith(`${target}/`);
}
</script>

<template>
  <motion.div
    id="fullscreen-navigation"
    :initial="false"
    :animate="{
      clipPath: open ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
    }"
    :transition="{
      duration: reducedMotion ? 0 : 0.65,
      ease,
    }"
    :inert="!open"
    :aria-hidden="!open"
    data-lenis-prevent
    class="fixed overflow-y-auto inset-0 z-40 flex flex-col bg-neutral text-foreground px-[calc(var(--x-padding)+1.5rem)] pt-section"
    :class="open ? 'pointer-events-auto' : 'pointer-events-none'"
  >
    <!-- Menu grid -->
    <div class="grid grid-cols-1 gap-content lg:grid-cols-[1.25fr_0.75fr]">
      <!-- Main navigation -->
      <nav aria-label="Основная навигация" class="flex flex-col gap-element">
        <motion.span
          :initial="false"
          :animate="{
            opacity: open ? 1 : 0,
          }"
          :transition="{
            duration: reducedMotion ? 0 : 0.35,
            delay: open && !reducedMotion ? 0.2 : 0,
          }"
          class="text-xs font-medium uppercase tracking-[0.18em] text-muted"
        >
          Навигация
        </motion.span>

        <!-- Main links -->
        <div class="flex flex-col">
          <motion.div
            v-for="(item, index) in navigation"
            :key="item.href"
            :initial="false"
            :animate="{
              opacity: open ? 1 : 0,
              y: open || reducedMotion ? 0 : 24,
            }"
            :transition="{
              duration: reducedMotion ? 0 : 0.5,
              delay: open && !reducedMotion ? 0.2 + index * 0.055 : 0,
              ease,
            }"
          >
            <NuxtLink
              :to="item.href"
              :aria-current="
                normalizePath(route.path) === normalizePath(item.href)
                  ? 'page'
                  : undefined
              "
              class="group inline-flex items-start gap-3 transition-colors duration-300"
              :class="
                isActive(item.href)
                  ? 'text-primary'
                  : 'text-foreground hover:text-primary'
              "
              @click="emit('navigate')"
            >
              <!-- Index -->
              <span class="shrink-0 text-xs tabular-nums text-muted">
                {{ String(index + 1).padStart(2, "0") }}
              </span>

              <!-- Label -->
              <span
                class="font-heading text-[clamp(2rem,5vw,5rem)] font-medium leading-[1.3] tracking-tight transition-transform duration-500 lg:group-hover:translate-x-2"
              >
                {{ item.label }}
              </span>

              <!-- Hover arrow -->
              <Icon
                name="tabler:arrow-up-right"
                class="size-5 shrink-0 text-primary transition-all duration-300 lg:size-7 lg:translate-y-1 opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
              />
            </NuxtLink>
          </motion.div>
        </div>
      </nav>

      <!-- Right column -->
      <motion.div
        :initial="false"
        :animate="{
          opacity: open ? 1 : 0,
          y: open || reducedMotion ? 0 : 24,
        }"
        :transition="{
          duration: reducedMotion ? 0 : 0.5,
          delay: open && !reducedMotion ? 0.35 : 0,
          ease,
        }"
        class="grid-template"
      >
        <!-- Directions -->
        <div style="grid-area: directions" class="flex flex-col gap-element">
          <h4>Направления помощи</h4>

          <div class="flex flex-col gap-element-sm">
            <NuxtLink
              v-for="item in directionLinks"
              :key="item.href"
              :to="item.href"
              class="group flex items-center gap-1 text-sm text-muted transition-colors duration-300 hover:text-primary sm:text-base"
              @click="emit('navigate')"
            >
              {{ item.label }}

              <Icon
                name="tabler:arrow-up-right"
                class="size-4 text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </NuxtLink>
          </div>
        </div>

        <!-- About -->
        <div style="grid-area: about" class="flex flex-col gap-element">
          <span class="font-heading text-xl font-semibold"> О центре </span>

          <div class="flex flex-wrap gap-x-5 gap-y-3">
            <NuxtLink
              v-for="item in aboutLinks"
              :key="item.href"
              :to="item.href"
              class="text-sm text-muted transition-colors hover:text-primary"
              @click="emit('navigate')"
            >
              {{ item.label }}
            </NuxtLink>
          </div>
        </div>

        <!-- Contacts -->
        <div style="grid-area: contacts" class="flex flex-col gap-element">
          <h4>Связаться с нами</h4>

          <div class="flex flex-col gap-2">
            <a
              :href="contacts.phoneRaw ? `tel:${contacts.phoneRaw}` : undefined"
              class="w-fit font-heading text-sm font-semibold transition-colors hover:text-primary"
            >
              {{ contacts.phone }}
            </a>

            <NuxtLink
              to="/contacts"
              class="w-fit text-sm text-muted transition-colors hover:text-primary"
              @click="emit('navigate')"
            >
              {{ contacts.address }}
            </NuxtLink>
          </div>

          <!-- Socials -->
          <div class="flex items-center gap-2">
            <a
              v-if="contacts.whatsappRaw"
              :href="`https://wa.me/${contacts.whatsappRaw}`"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              class="flex size-11 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
            >
              <Icon name="tabler:brand-whatsapp" class="size-5" />
            </a>

            <a
              :href="contacts.instagramUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              class="flex size-11 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
            >
              <Icon name="tabler:brand-instagram" class="size-5" />
            </a>
          </div>

          <!-- CTA -->
          <SharedButton
            @click="emit('navigate')"
            to="/contacts"
            icon="tabler:arrow-up-right"
            icon-class="icon-diagonal"
          >
            Запись на консультацию</SharedButton
          >
        </div>
      </motion.div>
    </div>
  </motion.div>
</template>

<style scoped>
@reference "@/assets/css/main.css";
.grid-template {
  @apply grid gap-element;
  grid-template-areas:
    "directions"
    "about"
    "contacts";
}

@media (width >= 40rem) {
  .grid-template {
    @apply grid gap-element;
    grid-template-areas:
      "directions about"
      "directions contacts";
  }
}

@media (width >= 64rem) {
  .grid-template {
    @apply grid gap-element;
    grid-template-areas:
      "directions"
      "about"
      "contacts";
  }
}
</style>
