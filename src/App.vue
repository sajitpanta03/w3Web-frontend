<template>
  <div class="overflow-hidden">
    <AppHeader />
    <HeroSection />

    <FeatureCards id="features" />

    <AboutSection />

    <PricingSection id="pricing" />

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import HeroSection from "@/components/sections/HeroSection.vue";
import FeatureCards from "@/components/sections/FeatureCards.vue";
import PricingSection from "@/components/sections/PricingSection.vue";
import AboutSection from "@/components/sections/AboutSection.vue";
import AppHeader from "./components/layouts/AppHeader.vue";
import AppFooter from "./components/layouts/AppFooter.vue";
</script>
