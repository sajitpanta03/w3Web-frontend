<template>
  <footer class="bg-gray-900 text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
        <div class="col-span-2">
          <div class="flex items-center">
            <span
              class="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-300"
            >
              W3s
            </span>
          </div>
          <p class="mt-4 text-gray-400">
            Building the future of digital experiences with cutting-edge
            technology and design.
          </p>

          <div class="mt-6 flex space-x-6">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.href"
              class="text-gray-400 hover:text-white transition-colors"
            >
              <span class="sr-only">{{ social.name }}</span>
              <component
                :is="`icon-${social.icon}`"
                class="h-6 w-6"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div
          v-for="section in footerLinks"
          :key="section.title"
          class="mt-10 md:mt-0"
        >
          <h3
            class="text-sm font-semibold text-gray-300 tracking-wider uppercase"
          >
            {{ section.title }}
          </h3>
          <ul class="mt-4 space-y-3">
            <li v-for="link in section.links" :key="link.name">
              <a
                :href="link.href"
                class="text-base text-gray-400 hover:text-white transition-colors"
              >
                {{ link.name }}
              </a>
            </li>
          </ul>
        </div>

        <div class="col-span-2 md:col-span-1">
          <h3
            class="text-sm font-semibold text-gray-300 tracking-wider uppercase"
          >
            Newsletter
          </h3>
          <p class="mt-4 text-gray-400">
            Subscribe to our newsletter for the latest updates.
          </p>
          <form class="mt-4 sm:flex">
            <label for="email" class="sr-only">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              class="w-full px-4 py-2 rounded-md border border-gray-700 bg-gray-800 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
            <button
              type="submit"
              class="mt-3 sm:mt-0 sm:ml-3 px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t border-gray-800">
        <p class="text-base text-gray-400 text-center">
          &copy; {{ date }} W3s. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
interface FooterLink {
  title: string;
  links: {
    name: string;
    href: string;
  }[];
}

const date = new Date().getFullYear();

const footerLinks: FooterLink[] = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "#" },
      { name: "Pricing", href: "#" },
      { name: "API", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Contact", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy", href: "#" },
      { name: "Terms", href: "#" },
      { name: "Cookies", href: "#" },
    ],
  },
];

const socialLinks = [
  { name: "Twitter", href: "#", icon: "twitter" },
  { name: "GitHub", href: "#", icon: "github" },
  { name: "LinkedIn", href: "#", icon: "linkedin" },
];
</script>
