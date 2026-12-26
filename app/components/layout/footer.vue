<script setup lang="ts">
import { navigation, directionLinks } from "~/data/navigation";
import { contacts } from "~/data/contacts";

const currentYear = new Date().getFullYear();

const linkGroups = [
  {
    title: "Навигация",
    links: navigation,
  },
  {
    title: "Направления",
    links: directionLinks,
  },
];
</script>

<template>
  <footer
    class="relative overflow-hidden border-t border-primary/10 bg-neutral"
  >
    <!-- Main content -->
    <div
      class="grid grid-cols-1 gap-section py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.75fr_0.9fr_1.2fr]"
    >
      <!-- Brand -->
      <div class="flex min-w-0 flex-col gap-6">
        <NuxtLink
          to="/"
          aria-label="TANAIS — Главная"
          class="flex w-fit items-center gap-3"
        >
          <img
            src="/img/logo.png"
            alt=""
            width="56"
            height="56"
            class="size-14 shrink-0 object-contain"
          />

          <div class="flex flex-col gap-1">
            <span
              class="font-heading text-xl font-semibold leading-tight tracking-[0.12em] text-foreground"
            >
              TANAIS
            </span>

            <span class="text-xs leading-relaxed text-muted">
              Центр психологической помощи
            </span>
          </div>
        </NuxtLink>

        <p class="max-w-xs text-sm leading-relaxed text-muted">
          Помогаем разобраться в сложных жизненных ситуациях и найти свой путь к
          изменениям.
        </p>

        <!-- Social links -->
        <div class="flex flex-wrap items-center gap-2">
          <a
            v-if="contacts.instagramUrl"
            :href="contacts.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram TANAIS"
            class="flex size-11 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
          >
            <Icon name="tabler:brand-instagram" class="size-5" />
          </a>

          <a
            v-if="contacts.whatsappRaw"
            :href="`https://wa.me/${contacts.whatsappRaw}`"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написать в WhatsApp"
            class="flex size-11 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
          >
            <Icon name="tabler:brand-whatsapp" class="size-5" />
          </a>

          <a
            v-if="contacts.phoneRaw"
            :href="`tel:${contacts.phoneRaw}`"
            aria-label="Позвонить в TANAIS"
            class="flex size-11 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
          >
            <Icon name="tabler:phone" class="size-5" />
          </a>
        </div>
      </div>

      <!-- Navigation groups -->
      <div
        v-for="(section, index) in linkGroups"
        :key="section.title"
        class="flex min-w-0 flex-col gap-6"
      >
        <div class="flex items-center gap-2">
          <span class="text-xs tabular-nums text-primary">
            {{ String(index + 1).padStart(2, "0") }} /
          </span>

          <span class="text-xs font-medium uppercase tracking-wider text-muted">
            {{ section.title }}
          </span>
        </div>

        <nav :aria-label="section.title" class="flex flex-col gap-3">
          <NuxtLink
            v-for="link in section.links"
            :key="link.href"
            :to="link.href"
            class="group flex w-fit items-center gap-2 text-sm text-foreground transition-colors duration-300 hover:text-primary"
          >
            {{ link.label }}

            <Icon
              name="tabler:arrow-up-right"
              class="size-3.5 shrink-0 -translate-x-1 translate-y-1 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
            />
          </NuxtLink>
        </nav>
      </div>

      <!-- Contacts -->
      <div class="flex min-w-0 flex-col gap-6">
        <div class="flex items-center gap-2">
          <span class="text-xs tabular-nums text-primary"> 03 / </span>

          <span class="text-xs font-medium uppercase tracking-wider text-muted">
            Контакты
          </span>
        </div>

        <div class="flex flex-col gap-4">
          <!-- Phone -->
          <div class="flex flex-col gap-1.5">
            <span class="text-xs text-muted"> Телефон </span>

            <a
              :href="contacts.phoneRaw ? `tel:${contacts.phoneRaw}` : undefined"
              class="w-fit font-heading text-xl font-medium text-foreground transition-colors duration-300 hover:text-primary"
            >
              {{ contacts.phone }}
            </a>
          </div>

          <!-- Address -->
          <div class="flex flex-col gap-1.5">
            <span class="text-xs text-muted"> Наш адрес </span>

            <NuxtLink
              to="/contacts"
              class="group flex w-fit items-start gap-2 text-sm leading-relaxed text-foreground transition-colors hover:text-primary"
            >
              <Icon
                name="tabler:map-pin"
                class="mt-0.5 size-4 shrink-0 text-primary"
              />

              {{ contacts.address }}
            </NuxtLink>
          </div>
        </div>

        <!-- CTA -->
        <NuxtLink
          to="/contacts"
          class="button button-primary group w-fit max-w-full"
        >
          Записаться на консультацию

          <Icon
            name="tabler:arrow-up-right"
            class="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </NuxtLink>
      </div>
    </div>

    <!-- Bottom -->
    <div
      class="flex flex-col justify-between gap-4 border-t border-primary/10 py-6 sm:flex-row sm:items-center"
    >
      <span class="text-xs leading-relaxed text-muted">
        © {{ currentYear }} TANAIS. Все права защищены.
      </span>

      <span class="max-w-md text-xs leading-relaxed text-muted sm:text-end">
        Материалы сайта не заменяют индивидуальную консультацию специалиста.
      </span>
    </div>
  </footer>
</template>
