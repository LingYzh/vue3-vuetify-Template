<template>
    <div v-if="listValue == 1">
        <AlittleThings></AlittleThings>
        <newM></newM>
    </div>

</template>

<script setup>
import { useAppStore } from "@/stores/app.js";
import { storeToRefs } from "pinia";

const appStore = useAppStore();
const { listValue } = storeToRefs(appStore)


</script>
