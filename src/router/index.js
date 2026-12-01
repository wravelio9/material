import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MaterialView from '../views/MaterialView.vue'
import BankSoalView from '../views/BankSoalView.vue'
import AboutView from '../views/AboutView.vue'

export default createRouter({
    // Hash history works on any static host without server rewrite rules
    history: createWebHashHistory(),
    routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/material', name: 'material', component: MaterialView },
        { path: '/banksoal', name: 'banksoal', component: BankSoalView },
        { path: '/about', name: 'about', component: AboutView },
        { path: '/:pathMatch(.*)*', redirect: '/' },
    ],
})
