<script setup lang="ts">
interface Feature {
  title: string
  description: string
  icon: string
  color: string
}

const features: Feature[] = [
  {
    title: 'Blazing Fast',
    description: 'Optimized for maximum performance with minimal latency',
    icon: '⚡',
    color: 'text-yellow-400'
  },
  {
    title: 'Secure by Design',
    description: 'Enterprise-grade security with end-to-end encryption',
    icon: '🔒',
    color: 'text-green-400'
  },
  {
    title: 'Intuitive UI',
    description: 'Beautiful interfaces that your team will love using',
    icon: '🎨',
    color: 'text-blue-400'
  },
  {
    title: '24/7 Support',
    description: 'Dedicated support team ready to assist anytime',
    icon: '🛟',
    color: 'text-purple-400'
  }
]
</script>

<template>
  <section class="py-20 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Powerful Features
        </h2>
        <p class="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
          Everything you need to build amazing digital experiences
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div 
          v-for="feature in features" 
          :key="feature.title"
          class="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 hover:border-indigo-100"
        >
          <div class="flex items-center mb-6">
            <span 
              class="text-3xl"
              :class="feature.color"
            >
              {{ feature.icon }}
            </span>
            <h3 class="ml-4 text-lg font-semibold text-gray-900">
              {{ feature.title }}
            </h3>
          </div>
          <p class="text-gray-600">
            {{ feature.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>