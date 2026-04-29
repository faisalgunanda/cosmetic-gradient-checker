<script setup lang="ts">
import { ref, watch } from "vue";
import { checkIngredients } from "@/helper/tessereact";

const valueIngredient = ref("");

function handleCheckIngredients() {
	const ingredients = valueIngredient.value
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean);

  const checkResult = checkIngredients(ingredients);
}

</script>
<template>
  <!-- TEXT VIEW -->
  <div class="bg-white border rounded-xl p-6 space-y-4">
    <p class="text-sm text-gray-500 text-center">
      Paste ingredient list manually
    </p>

    <textarea
      rows="4"
      placeholder="e.g. Water, Glycerin, Niacinamide..."
      class="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-200"
      v-model="valueIngredient"
    ></textarea>

    <div class="flex flex-row gap-4">
      <button class="mt-4 w-full py-3 bg-blue-600 text-white rounded-lg" @click="handleCheckIngredients">
        Check Ingredients
      </button>
    </div>
  </div>
</template>
