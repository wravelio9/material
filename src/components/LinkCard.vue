<script setup>
defineProps({
    title: { type: String, required: true },
    links: { type: Array, required: true }, // [{ label, url }]
})
</script>

<template>
    <div class="materials">
        <h5 class="card-title"><b>{{ title }}</b></h5>
        <template v-for="link in links" :key="link.url">
            <a :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }}</a> <br>
        </template>
    </div>
</template>
