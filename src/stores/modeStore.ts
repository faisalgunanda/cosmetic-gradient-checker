import { defineStore } from "pinia";
import type { Ingredient } from "@/model/ingredient";

export const useModeStore = defineStore("mode", {
  state: () => ({
    mode: "camera" as "camera" | "upload" | "text",
    ingredients: [] as Ingredient[],
  }),
  actions: {
    setMode(newMode: "camera" | "upload" | "text") {
      if (this.mode === newMode) return;

      this.mode = newMode;

      // reset ingredients SETIAP mode berubah
      this.ingredients = [];
    },
    setIngredients(ingredients: Ingredient[]) {
      this.ingredients = ingredients;
    },
    addIngredient(ingredient: Ingredient) {
      this.ingredients.push(ingredient);
    },
  },
});
