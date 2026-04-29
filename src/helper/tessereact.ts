import { createWorker } from "tesseract.js";
import { useModeStore } from "@/stores/modeStore";
import { dangerIngredients } from "./dangerIngredients";
import type { Ingredient } from "@/model/ingredient";

export async function scanImage(image: string | File) {
  useModeStore().setIngredients([]); // reset ingredients sebelum mulai scan
  const worker = await createWorker("eng");
  const ret = await worker.recognize(image);
  await worker.terminate();

  const ingredients = ret.data.text
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean);

  const checkResult = checkIngredients(ingredients);

  return checkResult
}

export function checkIngredients(ingredients: string[]) {
  ingredients.forEach((raw) => {
    const formatted = formattingIngredient(raw);
    if (!formatted) return;

    dangerIngredients.forEach((danger) => {
      danger.aliases.forEach((alias) => {
        if (formatted.includes(alias.toLowerCase())) {
          useModeStore().addIngredient({
            name: raw,
			isDanger: true,
            dangerLevel: danger.danger_level,
          });
        }
      });
    });
  });
}

function formattingIngredient(ingredient: string | null): string | null {
  if (!ingredient) return null;

  return ingredient
	.toLowerCase()
    .replace(/[^a-z0-9\s]/g, "") // hapus simbol
    .replace(/\s+/g, " ") // rapikan spasi
    .trim();
}
