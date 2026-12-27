<script setup lang="ts">
type IconSize = "h3" | "h4";

type IconVariant = "default" | "light";

withDefaults(
  defineProps<{
    name: string;
    size?: IconSize;
    variant?: IconVariant;
    iconAnimation?: string;
    hover?: boolean;
  }>(),
  {
    size: "h3",
    variant: "default",
  },
);

const sizes = {
  h3: {
    box: "size-12 sm:size-14",
    icon: "size-6 sm:size-7",
  },

  h4: {
    box: "size-10 sm:size-12",
    icon: "size-5 sm:size-6",
  },
};

const variants = {
  default: "bg-primary/10 text-primary",
  light: "bg-white/8 border-white/10 text-white/80",
};
</script>

<template>
  <div
    class="inline-flex shrink-0 items-center justify-center rounded-full shadow-sm border"
    :class="[
      sizes[size].box,
      variants[variant],

      {
        'transition duration-200 group-hover:bg-primary group-hover:text-white':
          hover,
      },
    ]"
  >
    <Icon
      :name="name"
      :class="[
        sizes[size].icon,
        iconAnimation,
        {
          'transition duration-200': iconAnimation,
        },
      ]"
      aria-hidden="true"
    />
  </div>
</template>
