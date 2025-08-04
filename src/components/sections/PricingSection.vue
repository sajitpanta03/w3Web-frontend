<script setup lang="ts">
import { ref } from "vue";

interface Plan {
  name: string;
  price: {
    monthly: string;
    annually: string;
  };
  description: string;
  features: string[];
  featured?: boolean;
}

const billingCycle = ref<"monthly" | "annually">("monthly");

const plans: Plan[] = [
  {
    name: "Starter",
    price: {
      monthly: "$19",
      annually: "$190",
    },
    description: "Perfect for small teams getting started",
    features: [
      "Up to 10 users",
      "Basic analytics",
      "Email support",
      "Community access",
    ],
  },
  {
    name: "Professional",
    price: {
      monthly: "$49",
      annually: "$490",
    },
    description: "For growing businesses with more needs",
    features: [
      "Up to 50 users",
      "Advanced analytics",
      "Priority email support",
      "API access",
      "Custom branding",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    price: {
      monthly: "$99",
      annually: "$990",
    },
    description: "For large scale business operations",
    features: [
      "Unlimited users",
      "Advanced analytics +",
      "24/7 phone support",
      "API access",
      "Custom branding",
      "Dedicated account manager",
    ],
  },
];
</script>

<template>
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Flexible Pricing
        </h2>
        <p class="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
          Choose the perfect plan for your business needs
        </p>

        <!-- Billing toggle -->
        <div class="mt-8 flex items-center justify-center">
          <span class="mr-4 text-sm font-medium text-gray-700">Monthly</span>
          <button
            @click="
              billingCycle = billingCycle === 'monthly' ? 'annually' : 'monthly'
            "
            type="button"
            class="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-indigo-600 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            role="switch"
            :aria-checked="billingCycle === 'annually'"
          >
            <span class="sr-only">Toggle billing</span>
            <span
              aria-hidden="true"
              class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
              :class="{
                'translate-x-5': billingCycle === 'annually',
                'translate-x-0': billingCycle === 'monthly',
              }"
            />
          </button>
          <span class="ml-4 text-sm font-medium text-gray-700"
            >Annually (20% off)</span
          >
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div
          v-for="plan in plans"
          :key="plan.name"
          class="relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
          :class="{ 'border-2 border-indigo-500 shadow-md': plan.featured }"
        >
          <div
            v-if="plan.featured"
            class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          >
            <span
              class="inline-flex items-center px-4 py-1 rounded-full bg-indigo-100 text-xs font-semibold text-indigo-800"
            >
              Most Popular
            </span>
          </div>

          <h3 class="text-lg font-semibold text-gray-900">{{ plan.name }}</h3>
          <p class="mt-2 text-gray-600">{{ plan.description }}</p>

          <div class="mt-6">
            <p class="text-4xl font-bold text-gray-900">
              {{
                billingCycle === "monthly"
                  ? plan.price.monthly
                  : plan.price.annually
              }}
              <span class="text-base font-normal text-gray-500"
                >/{{ billingCycle === "monthly" ? "mo" : "yr" }}</span
              >
            </p>
          </div>

          <ul class="mt-8 space-y-3">
            <li
              v-for="feature in plan.features"
              :key="feature"
              class="flex items-start"
            >
              <svg
                class="h-5 w-5 flex-shrink-0 text-indigo-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clip-rule="evenodd"
                />
              </svg>
              <span class="ml-3 text-gray-700">{{ feature }}</span>
            </li>
          </ul>

          <a
            href="#"
            class="mt-8 block w-full rounded-md border border-transparent px-6 py-3 text-center font-medium"
            :class="{
              'bg-indigo-600 text-white hover:bg-indigo-700': plan.featured,
              'bg-indigo-50 text-indigo-700 hover:bg-indigo-100':
                !plan.featured,
            }"
          >
            Get started
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
