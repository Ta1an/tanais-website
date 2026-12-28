<script setup lang="ts">
type Props = {
  name: string;
  size?: "h3" | "h4";
  variant?: "default" | "light";
  hover?: boolean;
  iconAnimation?: string;
};

const props = withDefaults(defineProps<Props>(), {
  size: "h3",
  variant: "default",
  hover: false,
});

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
  default: {
    base: "bg-primary/10 text-primary border-transparent",
    hover: "group-hover:bg-primary group-hover:text-white",
  },
  light: {
    base: "bg-white/8 border-white/10 text-white/80",
    hover: "group-hover:border-white/60 group-hover:bg-white/10",
  },
};
</script>

<template>
  <div
    class="inline-flex shrink-0 items-center justify-center rounded-full shadow-sm border"
    :class="[
      sizes[props.size].box,
      variants[props.variant].base,
      props.hover && [
        variants[props.variant].hover,
        'transition-colors duration-200',
      ],
    ]"
  >
    <Icon
      :name="name"
      :class="[
        sizes[props.size].icon,
        props.iconAnimation,
        {
          'transition duration-200': props.iconAnimation,
        },
      ]"
      aria-hidden="true"
    />
  </div>
</template>
