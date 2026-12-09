<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from "vue";
import { AnimatePresence, motion } from "motion-v";
import { fadeDown, motionTransition } from "~/utils/motion";

const route = useRoute();

type NavChild = {
  label: string;
  href: string;
  icon: string;
};

type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

const navItems: NavItem[] = [
  {
    label: "О центре",
    href: "/about",
    children: [
      {
        label: "О TANAIS",
        href: "/about",
        icon: "tabler:building-community",
      },
      {
        label: "Наш подход",
        href: "/about#approach",
        icon: "tabler:brain",
      },
      {
        label: "Первичный разбор",
        href: "/about#diagnostics",
        icon: "tabler:scan",
      },
      {
        label: "Команда",
        href: "/about#team",
        icon: "tabler:users",
      },
    ],
  },
  {
    label: "Направления",
    href: "/directions",
    children: [
      {
        label: "Все направления",
        href: "/directions",
        icon: "tabler:layout-grid",
      },
      {
        label: "Зависимости",
        href: "/directions/addictions",
        icon: "tabler:unlink",
      },
      {
        label: "Созависимость",
        href: "/directions/codependency",
        icon: "tabler:heart-handshake",
      },
    ],
  },
  {
    label: "Материалы",
    href: "/materials",
  },
  {
    label: "Контакты",
    href: "/contacts",
  },
];

const navbarRef = ref<HTMLElement | null>(null);

const isMenuOpen = ref(false);
const mobileOpenSection = ref<string | null>(null);

function isActive(href: string) {
  if (href === "/") return route.path === "/";

  return route.path === href || route.path.startsWith(`${href}/`);
}

function closeMenu() {
  isMenuOpen.value = false;
  mobileOpenSection.value = null;
}

function toggleMenu() {
  if (isMenuOpen.value) {
    closeMenu();
  } else {
    activeDropdown.value = null;
    isMenuOpen.value = true;
  }
}

function toggleMobileSection(label: string) {
  mobileOpenSection.value = mobileOpenSection.value === label ? null : label;
}

const activeDropdown = ref<string | null>(null);
const lockedDropdown = ref<string | null>(null);

function openDropdown(label: string) {
  if (lockedDropdown.value === label) return;

  activeDropdown.value = label;
}

function leaveDropdown(label: string) {
  if (activeDropdown.value === label) {
    activeDropdown.value = null;
  }

  if (lockedDropdown.value === label) {
    lockedDropdown.value = null;
  }
}

function closeDropdown(label: string) {
  activeDropdown.value = null;
  lockedDropdown.value = label;
}

function handleDropdownFocusOut(event: FocusEvent) {
  const container = event.currentTarget;

  if (
    container instanceof HTMLElement &&
    !container.contains(event.relatedTarget as Node | null)
  ) {
    activeDropdown.value = null;
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    closeMenu();
    activeDropdown.value = null;
  }
}

function handleOutsideClick(event: PointerEvent) {
  if (
    navbarRef.value &&
    event.target instanceof Node &&
    !navbarRef.value.contains(event.target)
  ) {
    closeMenu();
    activeDropdown.value = null;
    lockedDropdown.value = null;
  }
}

function handleResize() {
  if (window.innerWidth >= 1280) {
    closeMenu();
  }
}

watch(
  () => route.fullPath,
  () => {
    closeMenu();
    activeDropdown.value = null;
  },
);

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
  window.addEventListener("pointerdown", handleOutsideClick);
  window.addEventListener("resize", handleResize);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
  window.removeEventListener("pointerdown", handleOutsideClick);
  window.removeEventListener("resize", handleResize);
});
</script>

<template>
  <header ref="navbarRef" class="fixed inset-x-0 top-0 z-50 pt-3">
    <div class="relative flex items-center justify-between gap-5 px-4 py-3">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 -z-1 rounded-outer bg-bg/60 shadow-s backdrop-blur-md"
      />

      <!-- Logo -->
      <NuxtLink
        to="/"
        aria-label="TANAIS — Главная"
        class="flex min-w-0 items-center gap-2.5"
        @click="closeMenu"
      >
        <img
          src="/img/logo.png"
          alt=""
          width="48"
          height="48"
          class="size-11 shrink-0 object-contain sm:size-12"
        />

        <div class="flex flex-col">
          <span
            class="font-heading text-base font-semibold leading-tight tracking-[0.12em] text-text sm:text-lg"
          >
            TANAIS
          </span>

          <span class="whitespace-nowrap text-xs leading-relaxed text-fg-muted">
            Центр психологической помощи
          </span>
        </div>
      </NuxtLink>

      <!-- Desktop navigation -->
      <nav
        aria-label="Основная навигация"
        class="hidden items-center gap-8 xl:flex"
      >
        <div
          v-for="(item, index) in navItems"
          :key="item.label"
          class="group relative"
          @mouseenter="item.children && openDropdown(item.label)"
          @mouseleave="leaveDropdown(item.label)"
          @focusin="item.children && (activeDropdown = item.label)"
          @focusout="handleDropdownFocusOut"
        >
          <!-- With dropdown -->
          <template v-if="item.children">
            <NuxtLink
              :to="item.href"
              class="nav-link"
              :class="
                isActive(item.href)
                  ? 'text-primary'
                  : 'text-fg-muted hover:text-fg'
              "
              :aria-current="route.path === item.href ? 'page' : undefined"
            >
              {{ item.label }}

              <Icon
                name="tabler:chevron-down"
                class="size-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
              />
            </NuxtLink>

            <!-- Dropdown -->
            <div
              class="absolute left-1/2 top-full w-76 -translate-x-1/2 pt-3"
              :class="
                activeDropdown === item.label
                  ? 'pointer-events-auto'
                  : 'pointer-events-none'
              "
            >
              <AnimatePresence :initial="false">
                <div class="h-4" />
                <motion.div
                  v-if="activeDropdown === item.label"
                  :id="`desktop-dropdown-${index}`"
                  :key="item.label"
                  :variants="fadeDown"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  :transition="motionTransition.fast"
                  class="rounded-outer bg-bg/60 p-2 shadow-l backdrop-blur-md"
                >
                  <NuxtLink
                    v-for="child in item.children"
                    :key="child.href"
                    :to="child.href"
                    class="group/item flex items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-bg-light"
                    @click="closeDropdown(item.label)"
                  >
                    <div
                      class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/5 text-primary"
                    >
                      <Icon :name="child.icon" class="size-4" />
                    </div>

                    <span
                      class="text-sm text-fg-muted transition-colors duration-200 group-hover/item:text-fg"
                    >
                      {{ child.label }}
                    </span>

                    <Icon
                      name="tabler:arrow-up-right"
                      class="ml-auto size-4 text-primary/40 transition-colors duration-200 group-hover/item:text-primary"
                    />
                  </NuxtLink>
                </motion.div>
              </AnimatePresence>
            </div>
          </template>

          <!-- Simple link -->
          <NuxtLink
            v-else
            :to="item.href"
            @click="closeDropdown(item.label)"
            class="nav-link"
            :class="
              isActive(item.href)
                ? 'text-primary'
                : 'text-fg-muted hover:text-fg'
            "
            :aria-current="route.path === item.href ? 'page' : undefined"
          >
            {{ item.label }}
          </NuxtLink>
        </div>
      </nav>

      <!-- Desktop CTA -->
      <NuxtLink
        to="/contacts"
        class="button button-primary group hidden shrink-0 xl:inline-flex"
      >
        Записаться

        <Icon
          name="tabler:arrow-up-right"
          class="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </NuxtLink>

      <!-- Mobile toggle -->
      <button
        type="button"
        class="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary text-primary transition-colors duration-200 hover:bg-primary/10 xl:hidden"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-navigation"
        :aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span class="relative block h-4 w-5">
          <span
            class="absolute left-0 top-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ease-in-out"
            :class="isMenuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : ''"
          />
          <span
            class="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded-full bg-current transition-all duration-300 ease-in-out"
            :class="
              isMenuOpen ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
            "
          />
          <span
            class="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ease-in-out"
            :class="isMenuOpen ? 'bottom-1/2 translate-y-1/2 -rotate-45' : ''"
          />
        </span>
      </button>

      <!-- Mobile menu -->
      <AnimatePresence :initial="false">
        <motion.nav
          v-if="isMenuOpen"
          key="mobile-navigation"
          :variants="fadeDown"
          initial="hidden"
          animate="visible"
          exit="hidden"
          :transition="motionTransition.fast"
          id="mobile-navigation"
          data-lenis-prevent
          aria-label="Мобильная навигация"
          class="absolute left-0 right-0 top-[calc(100%+12px)] max-h-[calc(100dvh-110px)] overflow-y-auto rounded-outer bg-bg/60 backdrop-blur-md p-3 shadow-l xl:hidden"
        >
          <div class="flex flex-col gap-1">
            <div v-for="(item, index) in navItems" :key="item.label">
              <!-- Mobile group -->
              <template v-if="item.children">
                <div
                  class="flex items-center rounded-xl transition-colors hover:bg-bg-light"
                >
                  <NuxtLink
                    :to="item.href"
                    class="flex-1 px-4 py-3 text-sm font-medium"
                    :class="
                      isActive(item.href) ? 'text-primary' : 'text-fg-muted'
                    "
                    @click="closeMenu"
                  >
                    {{ item.label }}
                  </NuxtLink>

                  <button
                    type="button"
                    class="flex size-11 items-center justify-center rounded-xl text-text-muted hover:text-primary"
                    :aria-expanded="mobileOpenSection === item.label"
                    :aria-controls="`mobile-submenu-${index}`"
                    :aria-label="`Развернуть: ${item.label}`"
                    @click="toggleMobileSection(item.label)"
                  >
                    <Icon
                      name="tabler:chevron-down"
                      class="nav-chevron size-5 transition-transform duration-200"
                      :class="
                        mobileOpenSection === item.label
                          ? 'rotate-180 text-primary'
                          : ''
                      "
                    />
                  </button>
                </div>

                <!-- Mobile submenu -->
                <AnimatePresence :initial="false">
                  <motion.div
                    v-if="mobileOpenSection === item.label"
                    :id="`mobile-submenu-${index}`"
                    :key="item.label"
                    :initial="{ height: 0, opacity: 0 }"
                    :animate="{ height: 'auto', opacity: 1 }"
                    :exit="{ height: 0, opacity: 0 }"
                    :transition="motionTransition.fast"
                    class="overflow-hidden"
                  >
                    <div class="ml-4 border-l border-primary pl-3">
                      <NuxtLink
                        v-for="child in item.children"
                        :key="child.href"
                        :to="child.href"
                        class="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-fg-muted transition-colors duration-200 hover:bg-bg-light hover:text-fg"
                        @click="closeMenu"
                      >
                        <Icon
                          :name="child.icon"
                          class="size-4 shrink-0 text-primary"
                        />

                        {{ child.label }}
                      </NuxtLink>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </template>

              <!-- Mobile simple link -->
              <NuxtLink
                v-else
                :to="item.href"
                class="block rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200 hover:bg-bg-light"
                :class="
                  isActive(item.href)
                    ? 'bg-bg-light text-primary'
                    : 'text-fg-muted'
                "
                @click="closeMenu"
              >
                {{ item.label }}
              </NuxtLink>
            </div>
          </div>

          <!-- Mobile CTA -->
          <NuxtLink
            to="/contacts"
            class="button mt-4 button-primary flex w-full justify-center"
            @click="closeMenu"
          >
            Записаться на консультацию

            <Icon name="tabler:arrow-up-right" class="size-4" />
          </NuxtLink>
        </motion.nav>
      </AnimatePresence>
    </div>
  </header>
</template>
