<script setup lang="ts">
import { usePageSeo } from "~/composables/usePageSeo";

usePageSeo({
  title: "Контакты центра психологической помощи в Алматы | TANAIS",
  description:
    "Контакты центра психологической помощи TANAIS в Алматы. Запись на консультацию, обращение через WhatsApp, телефон, адрес и график работы центра.",
});
</script>

<template>
  <ContactsHeroSection />

  <ContactsMethodsSection />

  <ContactsRequestSection />
</template>
