<template>
  <section
    class="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white" id="hero"
  >
    <div class="absolute inset-0 opacity-20">
      <div
        class="absolute top-1/2 left-1/2 w-1/2 h-1/2 bg-indigo-500 rounded-full filter blur-3xl opacity-10 transform -translate-x-1/2 -translate-y-1/2"
      ></div>
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
      <div class="text-center">
        <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          <span class="block">Transform Your</span>
          <span
            class="block bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-300"
          >
            Digital Experience
          </span>
        </h1>

        <p class="mt-6 max-w-2xl mx-auto text-xl text-gray-300">
          Our platform delivers cutting-edge solutions to elevate your business
          to new heights with unparalleled performance.
        </p>

        <div class="mt-10 flex justify-center gap-4">
          <template v-for="button in ctaButtons" :key="button.text">
            <a
              :href="button.href"
              class="px-8 py-3 rounded-md font-medium transition-all duration-300"
              :class="{
                'bg-indigo-500 hover:bg-indigo-600 shadow-lg shadow-indigo-500/30':
                  button.variant === 'primary',
                'bg-transparent border-2 border-indigo-400 hover:bg-indigo-400/10':
                  button.variant === 'secondary',
              }"
            >
              {{ button.text }}
            </a>
          </template>
        </div>
      </div>

      <!-- Stats -->
      <div
        class="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
      >
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10"
        >
          <p class="text-4xl font-bold text-indigo-300">{{ stat.value }}</p>
          <p class="mt-2 text-gray-300">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface CTAButton {
  text: string;
  href: string;
  variant: "primary" | "secondary" | "ghost";
}

const ctaButtons: CTAButton[] = [
  { text: "Get Started", href: "#", variant: "primary" },
  { text: "Learn More", href: "#", variant: "secondary" },
];

const stats = ref([
  { value: "10K+", label: "Happy Customers" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9/5", label: "Rating" },
]);
</script>
