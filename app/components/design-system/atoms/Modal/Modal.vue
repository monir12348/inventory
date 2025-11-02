<script setup>
import { IconX } from '@tabler/icons-vue';
const emits = defineEmits(['close']);
</script>

<template>
  <div 
    class="w-full h-full fixed top-0 left-0 bg-black/40 z-[9999] flex justify-center items-center backdrop-blur-sm animate-fade"
  >
    <div 
      class="px-6 py-6 scale-modal bg-body-light dark:bg-body-dark rounded-2xl relative shadow-2xl"
    >
      <slot />
      <IconX 
        @click="emits('close')" 
        class="text-gray-500 dark:text-white cursor-pointer absolute right-4 top-4 hover:scale-125 transition-transform duration-200"
      />
    </div>
  </div>
</template>

<style scoped>
/* মডালের স্কেল ও fade-in ইফেক্ট */
.scale-modal {
  animation: scaleUp 0.50s ease-in-out;
}

@keyframes scaleUp {
  0% {
    transform: scale(0.7);
    opacity: 0;
  }
  70% {
    transform: scale(1.05);
    opacity: 1;
  }
  100% {
    transform: scale(1);
  }
}

/* ব্যাকগ্রাউন্ড fade-in */
.animate-fade {
  animation: fadeIn 0.4s ease;
}

@keyframes fadeIn {
  0% {
    background-color: rgba(0, 0, 0, 0);
  }
  100% {
    background-color: rgba(0, 0, 0, 0.4);
  }
}
</style>
