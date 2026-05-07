<template>
  <div id="app">
    <StarBackground />
    <Hero />
    <Portfolio />
    <Footer />
  </div>
</template>

<script setup>
import StarBackground from './components/StarBackground.vue'
import Hero from './components/Hero.vue'
import Portfolio from './components/Portfolio.vue'
import Footer from './components/Footer.vue'
</script>

<style scoped>
#app {
  position: relative;
  min-height: 100vh;
}
</style>
