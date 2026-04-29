<script setup lang="ts">
import { ref, watch } from "vue";
import { scanImage } from "@/helper/tessereact";
import { useModeStore } from "@/stores/modeStore";


const image = ref<File | null>(null);
const previewUrl = ref<string | null>(null);
const loading = ref(false);

async function handleFileChange(event: Event) {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    image.value = target.files[0];
  }
}

async function checkIngredientsFromImage() {
  if (image.value) {
    loading.value = true;
    const result = await scanImage(image.value);
    loading.value = false;
  }
}

watch(image, (newImage) => {
  if (newImage) {
    const file = newImage instanceof File ? newImage : null;
    if (file) {
      previewUrl.value = URL.createObjectURL(file);
    }
  } else {
    previewUrl.value = null;
	useModeStore().setIngredients([])
  }
});
</script>
<template>
  <div>
    <!-- UPLOAD VIEW -->
    <div class="bg-white border rounded-xl p-6 space-y-4" v-if="!previewUrl">
      <p class="text-sm text-gray-500 text-center">
        Upload a photo of ingredients
      </p>

      <label
        class="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 cursor-pointer hover:bg-gray-50"
      >
        <span class="text-gray-400">Click to upload image</span>
        <input
          type="file"
          accept="image/*"
          class="hidden"
          @change="handleFileChange"
        />
      </label>
    </div>

    <div
      v-if="previewUrl"
      class="mt-4 bg-white border rounded-xl p-6 space-y-4"
    >
      <p class="text-sm text-gray-500 mb-2">Preview:</p>
      <div class="relative">
        <div
          v-if="loading"
          class="absolute inset-0 bg-black opacity-50 flex items-center justify-center z-10 rounded-xl h-full"
        >
          <p class="text-lg font-semibold text-gray-700">Processing...</p>
        </div>
        <img
          :src="previewUrl"
          alt="Image Preview"
          class="w-full rounded-lg border"
        />
      </div>

      <div class="flex flex-row gap-4">
        <button
          @click="checkIngredientsFromImage"
          class="mt-4 w-full py-3 bg-blue-600 text-white rounded-lg"
        >
          Check Ingredients
        </button>
        <button
          @click="image = null"
          class="mt-4 w-full py-3 bg-red-600 text-white rounded-lg"
        >
          Remove Image
        </button>
      </div>
    </div>
  </div>
</template>
