<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from "vue";
import { contacts } from "~/data/contacts";

const route = useRoute();
const nuxtApp = useNuxtApp();

const isMenuOpen = ref(false);
const navbarRef = ref<HTMLElement | null>(null);
const menuButton = ref<HTMLButtonElement | null>(null);

let previousOverflow: string | null = null;
let resumeLenis: (() => void) | null = null;

function lockScroll() {
  if (!import.meta.client || previousOverflow !== null) return;

  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  const lenis = nuxtApp.$lenis as
    | {
        stop: () => void;
        start: () => void;
        isStopped?: boolean;
      }
    | undefined;

  if (lenis && !lenis.isStopped) {
    lenis.stop();
    resumeLenis = () => lenis.start();
  }
}

function unlockScroll() {
  if (!import.meta.client || previousOverflow === null) return;

  document.body.style.overflow = previousOverflow;
  previousOverflow = null;

  resumeLenis?.();
  resumeLenis = null;
}

function openMenu() {
  if (isMenuOpen.value) return;

  lockScroll();
  isMenuOpen.value = true;

  menuButton.value?.focus({ preventScroll: true });
}

function closeMenu() {
  if (!isMenuOpen.value) return;

  menuButton.value?.focus({ preventScroll: true });

  isMenuOpen.value = false;
  unlockScroll();
}

function toggleMenu() {
  isMenuOpen.value ? closeMenu() : openMenu();
}

function handleKeydown(event: KeyboardEvent) {
  if (!isMenuOpen.value) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeMenu();
    return;
  }

  if (event.key !== "Tab" || !navbarRef.value) return;

  const focusable = Array.from(
    navbarRef.value.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex="0"]',
    ),
  ).filter(
    (element) =>
      element.getClientRects().length > 0 && !element.closest("[inert]"),
  );

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (!first || !last) return;

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

watch(() => route.fullPath, closeMenu);

onBeforeUnmount(unlockScroll);
</script>

<template>
  <header
    ref="navbarRef"
    class="pointer-events-none fixed inset-0 z-50"
    :role="isMenuOpen ? 'dialog' : undefined"
    :aria-modal="isMenuOpen ? true : undefined"
    :aria-label="isMenuOpen ? 'Навигация по сайту' : undefined"
    @keydown="handleKeydown"
  >
    <div
      class="pointer-events-auto relative z-50 shrink-0 pt-3 transition-all backdrop-blur-md duration-500 rounded-outer flex items-center justify-between py-3 px-6"
      :class="isMenuOpen ? 'bg-transparent' : 'bg-neutral/80 shadow-md'"
    >
      <!-- Logo -->
      <NuxtLink
        to="/#home"
        aria-label="TANAIS — Главная"
        class="flex shrink-0 items-center gap-2.5"
        @click="closeMenu"
      >
        <img
          src="/img/logo.png"
          alt=""
          width="48"
          height="48"
          class="size-10 shrink-0 object-contain sm:size-12"
        />

        <div class="flex flex-col">
          <span
            class="font-heading text-lg font-semibold leading-tight tracking-[0.12em] text-foreground"
          >
            TANAIS
          </span>

          <span class="hidden whitespace-nowrap text-xs text-muted sm:block">
            Центр психологической помощи
          </span>
        </div>
      </NuxtLink>

      <!-- Actions -->
      <div class="flex items-center gap-4 sm:gap-5">
        <!-- Contacts -->
        <div class="hidden flex-col lg:flex items-end">
          <a
            :href="contacts.phoneRaw ? `tel:${contacts.phoneRaw}` : undefined"
            class="whitespace-nowrap text-base font-semibold text-foreground transition-colors hover:text-primary"
          >
            {{ contacts.phone }}
          </a>

          <NuxtLink
            to="/contacts"
            class="max-w-56 truncate text-xs text-muted transition-colors hover:text-primary"
            @click="closeMenu"
          >
            {{ contacts.address }}
          </NuxtLink>
        </div>

        <!-- CTA -->
        <NuxtLink
          to="/contacts"
          class="button button-primary group hidden shrink-0 md:inline-flex"
          @click="closeMenu"
        >
          Записаться

          <Icon
            name="tabler:arrow-up-right"
            class="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </NuxtLink>

        <!-- Mobile phone -->
        <a
          v-if="contacts.phoneRaw"
          :href="`tel:${contacts.phoneRaw}`"
          aria-label="Позвонить в TANAIS"
          class="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary lg:hidden"
        >
          <Icon name="tabler:phone" class="size-5" />
        </a>

        <!-- Menu toggle -->
        <button
          ref="menuButton"
          type="button"
          :aria-expanded="isMenuOpen"
          :aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
          aria-controls="fullscreen-navigation"
          class="group flex shrink-0 cursor-pointer items-center gap-3 text-foreground transition-colors hover:text-primary"
          @click="toggleMenu"
        >
          <!-- Label -->
          <span class="hidden text-sm font-medium sm:block">
            {{ isMenuOpen ? "Закрыть" : "Меню" }}
          </span>

          <!-- Animated burger -->
          <span
            class="relative flex size-11 items-center justify-center rounded-full border border-primary/50 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white"
          >
            <span class="relative block h-4 w-5">
              <span
                class="absolute left-0 top-1/2 h-px w-full rounded-full bg-current transition-transform duration-300"
                :class="
                  isMenuOpen ? '-translate-y-1/2 rotate-45' : '-translate-y-1'
                "
              />

              <span
                class="absolute left-0 top-1/2 h-px w-full rounded-full bg-current transition-transform duration-300"
                :class="
                  isMenuOpen ? '-translate-y-1/2 -rotate-45' : 'translate-y-1'
                "
              />
            </span>
          </span>
        </button>
      </div>
    </div>
  </header>

  <LayoutNavigationMenu :open="isMenuOpen" @navigate="closeMenu" />
</template>
