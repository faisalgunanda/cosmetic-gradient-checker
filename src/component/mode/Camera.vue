<script setup lang="ts">
import { ref, onMounted, onBeforeMount } from "vue";
import { createWorker } from "tesseract.js";
import { scanImage } from "@/helper/tessereact";

const videoRef = ref<HTMLVideoElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);
const stream = ref<MediaStream | null>(null);
const image = ref<string | null>(null);
const facingMode = ref<"user" | "environment">("environment");
const ingredients = ref<string[]>([]);
const loading = ref(false);

const startCamera = async () => {
  try {
    stream.value = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: facingMode.value },
      audio: false,
    });
    if (videoRef.value) {
      videoRef.value.srcObject = stream.value;
    }
  } catch (error) {
    console.error("Error accessing camera:", error);
  }
};

const stopCamera = () => {
  if (stream.value) {
    stream.value.getTracks().forEach((track) => track.stop());
    stream.value = null;
  }
};

const switchCamera = async () => {
  facingMode.value = facingMode.value === "user" ? "environment" : "user";
  stopCamera();
  await startCamera();
};

const captureCamera = async () => {
  const video = videoRef.value!;
  const canvas = canvasRef.value!;

  // ⛔ wait until video metadata is ready
  if (video.readyState < 2) {
    await new Promise(resolve => {
      video.onloadedmetadata = () => resolve(true);
    });
  }

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  image.value = canvas.toDataURL("image/png");
};

async function checkIngredientsFromImage() {
  if (image.value) {
    loading.value = true;
    const result = await scanImage(image.value);
    loading.value = false;
  }
}
onMounted(startCamera);
onBeforeMount(stopCamera);
</script>

<template>
  <!-- CAMERA VIEW -->
  <div class="bg-white border rounded-xl p-4 space-y-4">
    <div v-show="!image">
      <p class="text-sm text-gray-500 text-center">
        Use your camera to scan ingredients
      </p>

      <!-- Camera Placeholder -->
      <video
        ref="videoRef"
        autoplay
        playsinline
        class="w-full rounded-lg border"
      ></video>

      <canvas ref="canvasRef" class="hidden"></canvas>


      <div class="flex gap-2 mt-4">
        <button
          @click="captureCamera"
          class="w-full py-3 bg-blue-600 text-white rounded-lg"
        >
          Capture
        </button>
        <button
          @click="switchCamera"
          class="w-full py-3 bg-gray-200 rounded-lg"
        >
          Switch
        </button>
      </div>
    </div>

    <!-- Result -->
    <div v-if="image">
      <p class="text-sm text-gray-500 mb-2">Captured Image:</p>
		<div class="relative">
        <div
          v-if="loading"
          class="absolute inset-0 bg-black opacity-50 flex items-center justify-center z-10 rounded-xl h-full"
        >
          <p class="text-lg font-semibold text-gray-700">Processing...</p>
        </div>
        <img
          :src="image"
          alt="Image Preview"
          class="w-full rounded-lg border"
        />
      </div>
      <!-- <img :src="image" class="rounded-lg border" /> -->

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
