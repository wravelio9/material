<script setup lang="ts">
import LinkCard from '../components/LinkCard.vue'
import { bankSoal } from '../data/links'
</script>

<template>
    <h2 id="title">Bank Soal</h2>

    <div style="margin: 50px 200px 0px;">
        <LinkCard
            v-for="group in bankSoal"
            :key="group.title"
            :title="group.title"
            :links="group.links"
        />
    </div>
</template>
