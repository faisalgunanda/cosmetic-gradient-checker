<script setup lang="ts">
import { ref, watch } from "vue";
import Header from "./component/Header.vue";
import Content from "./component/Content.vue";
import { useModeStore } from "./stores/modeStore";


const modeStore = useModeStore();

</script>

<template>
  <body class="bg-[#F5F5F5] mx-auto">
    <div class="flex flex-col h-auto min-h-screen w-full">
      <Header />
	  <Content />
    </div>
  </body>
</template>

<style scoped></style>
