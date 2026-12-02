<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
    <NavBar />
    <div id="main">
        <RouterView />
    </div>
    <AppFooter />
</template>
