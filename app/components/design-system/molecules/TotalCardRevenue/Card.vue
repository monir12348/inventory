<script setup>
const props=defineProps({
    icon:{
        type:Object,
    },
    title:{
     type:String
    },
    totalAmount:{
        type:Number,
    },
    compare:{
        type:Number
    }
})
</script>
<template>
    <div>
<div class="px-6 py-6 rounded-xl border-b-4 border-gray-700 dark:border-white/50 h-40 bg-white dark:bg-[#242038]">
  <div class="w-full flex justify-between items-center">
  <span class="text-lg text-gray-700 dark:text-white">{{ title }}</span>
  <div class="h-[40px] w-[40px] bg-gray-800 dark:bg-white rounded-[10px] flex justify-center items-center">
  <component :is="icon" class="text-white dark:text-gray-800"/>
  </div>
  </div>
  <div class="flex flex-col">
    <span class="font-semibold text-2xl mt-4 text-gray-700 dark:text-white">${{ totalAmount || 0 }}</span>
    <span class="text-md text-gray-500 dark:text-gray-100 mt-1">+ {{ compare || 0 }}% From Last Day</span>
  </div>
  </div>
    </div>
</template>