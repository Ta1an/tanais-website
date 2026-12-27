<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

type Props = {
  variant?:
    | "primary"
    | "outline"
    | "light"
    | "outline-light"
    | "text"
    | "link"
    | "link-light";
  size?: "sm" | "md" | "lg" | "rounded";
  icon?: string;
  iconPosition?: "left" | "right";
  iconClass?: string;
  to?: RouteLocationRaw;
  href?: string;
  type?: "button" | "submit" | "reset";
};

const props = withDefaults(defineProps<Props>(), {
  variant: "primary",
  size: "lg",
  iconPosition: "right",
  type: "button",
});

const buttonClasses = computed(() => {
  if (props.variant === "link") {
    return ["button-link"];
  }

  if (props.variant === "link-light") {
    return ["button-link", "button-link-light"];
  }

  return ["button", `button-${props.variant}`, `button-${props.size}`];
});

const NuxtLink = resolveComponent("NuxtLink");

const tag = computed(() => {
  if (props.to !== undefined) return NuxtLink;
  if (props.href !== undefined) return "a";

  return "button";
});

const attributes = computed(() => {
  if (props.to !== undefined) return { to: props.to };
  if (props.href !== undefined) return { href: props.href };

  return { type: props.type };
});
</script>

<template>
  <component :is="tag" v-bind="attributes" class="group" :class="buttonClasses">
    <slot />

    <Icon
      v-if="icon"
      :name="icon"
      :class="[
        'size-5 shrink-0 transition duration-300',
        'motion-reduce:transition-none',
        { 'order-first': iconPosition === 'left' },
        iconClass,
      ]"
      aria-hidden="true"
    />
  </component>
</template>
