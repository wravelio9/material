<script setup lang="ts">
import LinkCard from '../components/LinkCard.vue'
import { materials } from '../data/links'
</script>

<template>
    <h2 id="title">Materials</h2>

    <div style="margin: 50px 200px 0px;">
        <LinkCard
            v-for="group in materials"
            :key="group.title"
            :title="group.title"
            :links="group.links"
        />
    </div>
</template>
