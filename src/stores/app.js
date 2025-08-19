// Utilities
import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
    state: () => ({
        drawerOpen: false,
        listValue: '1',
    }),
    getters: {},
    actions: {}
})
