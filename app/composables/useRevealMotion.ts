import { useReducedMotion } from "motion-v";
import { computed, onMounted, ref } from "vue";

type RevealTrigger = "mount" | "view";

export function useRevealMotion(trigger: RevealTrigger = "view") {
  const reduceMotion = useReducedMotion();
  const isMounted = ref(false);

  onMounted(() => {
    isMounted.value = true;
  });

  const shouldReduce = computed(() => isMounted.value && reduceMotion.value);

  const animate = computed(() => {
    // Hero
    if (trigger === "mount") {
      if (!isMounted.value) return "hidden";

      return shouldReduce.value ? "reduced" : "visible";
    }

    // Scroll-triggered sections
    return shouldReduce.value ? "reduced" : undefined;
  });

  const whileInView = computed(() => {
    if (trigger === "mount") return undefined;

    return shouldReduce.value ? "reduced" : "visible";
  });

  return {
    initial: "hidden" as const,
    animate,
    whileInView,
  };
}
