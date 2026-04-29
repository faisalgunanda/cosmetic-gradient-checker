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

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(video, 0, 0);

  image.value = canvas.toDataURL("image/png"); // hasil base64

  // Scan image with Tesseract
  const result = await scanImage(image.value);
  console.log("OCR Result:", result);
}

onMounted(startCamera);
onBeforeMount(stopCamera);
</script>

<template>
  <!-- CAMERA VIEW -->
  <div class="bg-white border rounded-xl p-4 space-y-4">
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

    <div class="flex gap-2">
      <button @click="captureCamera" class="w-full py-3 bg-blue-600 text-white rounded-lg">
        Capture
      </button>
      <button @click="switchCamera" class="w-full py-3 bg-gray-200 rounded-lg">Switch</button>
    </div>

	<!-- Result -->
    <div v-if="image">
      <p class="text-sm text-gray-500 mb-2">Captured Image:</p>
      <img :src="image" class="rounded-lg border" />
    </div>
  </div>
</template>
