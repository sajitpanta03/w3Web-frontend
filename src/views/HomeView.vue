<script setup lang="ts">
import HeroSection from "@/components/sections/HeroSection.vue";
import FeatureCards from "@/components/sections/FeatureCards.vue";
import PricingSection from "@/components/sections/PricingSection.vue";
import AboutSection from "@/components/sections/AboutSection.vue";
</script>

<template>
  <div class="overflow-hidden">
    <HeroSection />

    <FeatureCards id="features" />

    <PricingSection id="pricing" />
  </div>
</template>
