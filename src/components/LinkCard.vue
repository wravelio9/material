<script setup lang="ts">
import type { LinkItem } from '../data/links'

defineProps<{
    title: string
    links: LinkItem[]
}>()
</script>

<template>
    <div class="materials">
        <h5 class="card-title"><b>{{ title }}</b></h5>
        <template v-for="link in links" :key="link.url">
            <a :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }}</a> <br>
        </template>
    </div>
</template>
