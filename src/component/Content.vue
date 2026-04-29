<script setup lang="ts">
import Camera from "@/component/mode/Camera.vue";
import Upload from "@/component/mode/Upload.vue";
import PasteText from "@/component/mode/PasteText.vue";
import { useModeStore } from "@/stores/modeStore";

const modeStore = useModeStore();
</script>
<template>
  <main class="max-w-5xl mx-auto px-4 py-8 space-y-10">
    <!-- Input Methods -->
    <section class="space-y-6">
      <!-- Tabs -->
      <div class="flex justify-center">
        <div class="bg-gray-100 p-1 rounded-xl flex gap-1 text-sm">
          <button
            class="px-4 py-2 rounded-lg text-gray-500"
            :class="{
              'bg-blue-600 text-white': modeStore.mode === 'camera',
            }"
            @click="modeStore.setMode('camera')"
          >
            📷 Camera
          </button>
          <button
            class="px-4 py-2 rounded-lg text-gray-500"
            :class="{
              'bg-blue-600 text-white': modeStore.mode === 'upload',
            }"
            @click="modeStore.setMode('upload')"
          >
            🖼 Upload
          </button>
          <button
            class="px-4 py-2 rounded-lg text-gray-500"
            :class="{
              'bg-blue-600 text-white': modeStore.mode === 'text',
            }"
            @click="modeStore.setMode('text')"
          >
            ✍️ Paste Text
          </button>
        </div>
      </div>

      <Camera v-show="modeStore.mode === 'camera'" />
      <Upload v-show="modeStore.mode === 'upload'" />
      <PasteText v-show="modeStore.mode === 'text'" />
    </section>
    <div class="bg-white border rounded-xl p-6 space-y-4" v-if="modeStore.ingredients.length > 0">
      <h2 class="text-lg font-semibold">Detected Danger Ingredients</h2>
	  <div></div>
	  <span class="text-sm text-red-500 mt-4" v-for="ingredient in modeStore.ingredients ">
		{{ ingredient.name.toUpperCase() }}
	  </span>
    </div>
    <div>
      <p class="text-sm text-gray-500 mt-4">
        Tip: For best results, take a clear photo of the ingredient list on the
        packaging.
      </p>
    </div>
  </main>
</template>
