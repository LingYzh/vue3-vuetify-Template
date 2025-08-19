<template>
    <v-app>
        <v-app-bar :elevation="2">
            <template #prepend>
                <v-app-bar-nav-icon @click="drawerOpen = !drawerOpen"/>
            </template>

            <v-app-bar-title>Application Bar</v-app-bar-title>

            <template #append>
                <v-locale-provider></v-locale-provider>
                <v-switch
                    :model-value="true"
                    inset
                    color="primary"
                    label="on"
                    hide-details
                    @change="toggleTheme"
                >
                    <template #label>
                        <v-icon
                            v-if="!themeFlag"
                            icon="mdi-weather-night"
                        />

                        <v-icon
                            v-if="themeFlag"
                            icon="mdi-white-balance-sunny"
                        />
                    </template>
                </v-switch>
                <v-btn icon="mdi-dots-vertical" />
            </template>
        </v-app-bar>

        <v-navigation-drawer
            v-model="drawerOpen"
            :location="mobile ? 'bottom' : undefined"
            temporary
        >
            <v-list>
                <v-list-item v-for="item in items"
                             @click="listValue = item.value"
                             :title="item.title">
                </v-list-item>
            </v-list>
        </v-navigation-drawer>
        <routerView></routerView>
    </v-app>
</template>

<script setup>
import { useTheme, useDisplay } from "vuetify";
import { ref } from 'vue';
import { useAppStore } from "@/stores/app.js";
import { storeToRefs } from "pinia";

const appStore = useAppStore();
let { drawerOpen, listValue } = storeToRefs(appStore)

const theme = useTheme();
const { mobile } = useDisplay();
let themeFlag = ref(true);


const items = [
    {
        title: '小玩意',
        value: '1',
    },
    {
        title: '未定',
        value: '2',
    },
]

function toggleTheme() {
    theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
    themeFlag = !themeFlag
}

</script>
