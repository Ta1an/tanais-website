<script setup lang="ts">
import { motion } from "motion-v";

import Eyebrow from "~/components/shared/eyebrow.vue";

import { fadeUp, stagger, motionViewport } from "~/utils/motion";

import { contacts, contactLinks } from "~/data/contacts";
import { useLeadTracking } from "~/composables/useLeadTracking";

const { trackLead } = useLeadTracking();

const methods = [
  {
    id: "whatsapp",
    icon: "tabler:brand-whatsapp",
    title: "WhatsApp",
    value: contacts.whatsapp,
    text: "Для первичного обращения, записи и обсуждения организационных вопросов.",
    href: contactLinks.whatsapp,
    external: true,
    action: "Написать",
    featured: true,
  },
  {
    id: "phone",
    icon: "tabler:phone",
    title: "Телефон",
    value: contacts.phone,
    text: "Для тех, кому удобнее обсудить вопросы в телефонном разговоре.",
    href: contactLinks.phone,
    external: false,
    action: "Позвонить",
    featured: false,
  },
  {
    id: "instagram",
    icon: "tabler:brand-instagram",
    title: "Instagram",
    value: contacts.instagram,
    text: "Новости центра, публикации и информация о работе специалистов.",
    href: contactLinks.instagram,
    external: true,
    action: "Перейти в Instagram",
    featured: false,
  },
] as const;

function trackContactMethod(id: string) {
  if (id === "whatsapp") {
    trackLead("whatsapp_click", "contact_card");
  }

  if (id === "phone") {
    trackLead("phone_click", "contact_card");
  }
}
</script>

<template>
  <section id="contact-methods">
    <!-- Heading -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid items-end gap-element lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div class="flex flex-col items-start gap-element">
        <motion.div :variants="fadeUp">
          <Eyebrow text="Способы связи" />
        </motion.div>

        <motion.h2 :variants="fadeUp">
          Как вам

          <span class="italic text-primary"> удобнее? </span>
        </motion.h2>
      </div>

      <motion.p :variants="fadeUp" class="max-w-lg lg:justify-self-end">
        Выберите комфортный для себя способ обращения. Можно написать нам или
        связаться по телефону.
      </motion.p>
    </motion.div>

    <!-- Contact methods -->
    <motion.div
      :variants="stagger(0.1)"
      initial="hidden"
      while-in-view="visible"
      :in-view-options="motionViewport.early"
      class="grid gap-card md:grid-cols-2 lg:grid-cols-3"
    >
      <motion.a
        v-for="method in methods"
        :key="method.id"
        :href="method.href"
        :target="method.external ? '_blank' : undefined"
        :rel="method.external ? 'noopener noreferrer' : undefined"
        :variants="fadeUp"
        class="group flex flex-col gap-element card transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        :class="
          method.featured
            ? 'bg-secondary text-white md:col-span-2 lg:col-span-1'
            : ''
        "
        @click="trackContactMethod(method.id)"
      >
        <!-- Icon and arrow -->
        <div class="flex items-center justify-between gap-4">
          <SharedIconBox
            :name="method.icon"
            :variant="method.featured ? 'light' : 'default'"
          />
          <SharedIconBox
            name="tabler:arrow-up-right"
            :variant="method.featured ? 'light' : 'default'"
            hover
          />
        </div>

        <!-- Content -->
        <div class="flex flex-col gap-element-sm">
          <span
            class="text-xs font-medium uppercase tracking-wider"
            :class="method.featured ? 'text-white/60' : 'text-primary'"
          >
            {{ method.title }}
          </span>

          <h4 :class="method.featured ? 'text-white' : ''">
            {{ method.value }}
          </h4>

          <p class="text-sm" :class="method.featured ? 'text-white/75' : ''">
            {{ method.text }}
          </p>
        </div>

        <!-- Action -->
        <div
          class="mt-auto flex items-center justify-between gap-3 border-t pt-5"
          :class="
            method.featured
              ? 'border-white/15 text-white'
              : 'border-border text-primary'
          "
        >
          <span class="text-sm font-medium">
            {{ method.action }}
          </span>

          <Icon
            name="tabler:arrow-right"
            class="size-5 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </motion.a>
    </motion.div>
  </section>
</template>
