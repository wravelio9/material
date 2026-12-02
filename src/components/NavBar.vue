<script setup lang="ts">
interface NavLink {
    to: string
    label: string
}

const links: NavLink[] = [
    { to: '/', label: 'Home' },
    { to: '/material', label: 'Material' },
    { to: '/banksoal', label: 'Bank Soal' },
    { to: '/about', label: 'About' },
]
</script>

<template>
    <div id="navbar" style="text-align: center">
        <div id="navbar-content">
            <!-- <img src="" alt="Muka gw disini" > -->
            <h1>Gui's Notes</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit et similique nisi dolor facilis ut quod vero sed esse unde.</p>
        </div>

        <div>
            <RouterLink
                v-for="link in links"
                :key="link.to"
                :to="link.to"
                custom
                v-slot="{ navigate }"
            >
                <button class="button" @click="navigate">{{ link.label }}</button>
            </RouterLink>
        </div>
    </div>
</template>
