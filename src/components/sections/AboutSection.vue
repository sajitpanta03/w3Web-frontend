<template>
  <section id="about" class="relative py-20 overflow-hidden">
    <div
      class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4"
    >
      <div
        class="bg-gradient-to-r from-indigo-200 to-purple-200 w-[800px] h-[800px] rounded-full opacity-20 blur-3xl"
      ></div>
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          <span class="block">Our Story</span>
          <span
            class="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600"
          >
            Who We Are
          </span>
        </h2>
        <p class="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
          We're a passionate team dedicated to building innovative solutions
          that make a difference.
        </p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
        <div v-for="stat in stats" :key="stat.label" class="text-center">
          <p class="text-4xl font-bold text-indigo-600">{{ stat.value }}</p>
          <p class="mt-2 text-lg text-gray-600">{{ stat.label }}</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-20">
        <div class="md:flex items-center">
          <div class="md:w-1/2 mb-8 md:mb-0 md:pr-8">
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p class="text-lg text-gray-600 mb-6">
              To empower businesses through cutting-edge technology and
              exceptional user experiences.
            </p>
            <button
              class="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Learn More
            </button>
          </div>
          <div class="md:w-1/2">
            <img
              src="https://dai323vbo0kfx.cloudfront.net/wp-content/uploads/2023/05/10-Best-Practices-for-Effective-Team-Collaboration-Using-Private-Message-Chat-software.jpg"
              alt="Team collaboration"
              class="rounded-lg shadow-md w-full h-auto"
            />
          </div>
        </div>
      </div>

      <div class="text-center mb-12" id="team">
        <h3 class="text-2xl font-bold text-gray-900">Meet Our Team</h3>
        <p class="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">
          The talented individuals behind our success
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="member in teamMembers"
          :key="member.name"
          class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
        >
          <img
            :src="member.image"
            :alt="`${member.name} portrait`"
            class="w-full h-64 object-cover"
          />
          <div class="p-6">
            <h4 class="text-xl font-bold text-gray-900">{{ member.name }}</h4>
            <p class="text-indigo-600 mb-2">{{ member.role }}</p>
            <p class="text-gray-600 mb-4">{{ member.bio }}</p>
            <div class="flex space-x-4">
              <a
                v-for="(url, platform) in member.social"
                :key="platform"
                :href="url"
                class="text-gray-400 hover:text-indigo-600"
              >
                <span class="sr-only">{{ platform }}</span>
                <i :class="`fab fa-${platform} text-lg`"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  href?: string;
  social: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

const teamMembers: TeamMember[] = [
  {
    name: "Alex Johnson",
    role: "Founder & CEO",
    bio: "Visionary leader with 10+ years in tech innovation",
    image:
      "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/cbc7fcfd-a82b-4d1c-96e2-612ead1699b0/dfonnt8-e7ea61d3-304d-45ec-a231-b5eefaef4700.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcL2NiYzdmY2ZkLWE4MmItNGQxYy05NmUyLTYxMmVhZDE2OTliMFwvZGZvbm50OC1lN2VhNjFkMy0zMDRkLTQ1ZWMtYTIzMS1iNWVlZmFlZjQ3MDAucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.pgwiNBjS5VEwtre77DoizxYqkLTSvXz_4tGDa-rgPK8",
    social: {
      twitter: "#",
      linkedin: "#",
    },
  },
  {
    name: "Sam Wilson",
    role: "CTO",
    bio: "Tech architect specializing in scalable systems",
    image:
      "data:image/jpeg;base64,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",
    social: {
      github: "#",
      linkedin: "#",
    },
  },
  {
    name: "Taylor Smith",
    role: "Design Lead",
    bio: "Award-winning UX/UI designer",
    image:
      "https://static.vecteezy.com/system/resources/previews/040/475/010/large_2x/ai-generated-a-portrait-capturing-the-smile-of-a-charming-ceo-with-large-copyspace-area-offcenter-composition-free-photo.jpg",
    social: {
      twitter: "#",
    },
  },
];

const stats = [
  { value: "2018", label: "Founded in" },
  { value: "50+", label: "Team members" },
  { value: "10K", label: "Happy clients" },
  { value: "5", label: "Countries served" },
];
</script>

<style scoped>
.team-card:hover img {
  transform: scale(1.05);
  transition: transform 0.3s ease;
}
</style>
