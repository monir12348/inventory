<script setup>
import { ref } from 'vue';
const props=defineProps({
    data:{
        type:Object,
        required:true
    },
    activeId:{
        type:Number
    }
})
const emits=defineEmits(['active'])
</script>
<template>
    <div
    @click="emits('active',data.id)"
    :class="[
      'px-4 py-4 cursor-pointer  rounded-[10px] transition-all duration-200',
      ' text-grey-07 hover:text-white hover:bg-gray-800 hover:dark:bg-[#7970A3]',
      activeId===data.id?' bg-gray-800 dark:bg-[#7970A3]  text-white ':'bg-white text-gray-800'
    ]"
  >
    {{ data.data }}
  </div>
</template>