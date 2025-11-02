<script setup>
const props = defineProps({
  customClass: {
    type:String, Array, Object,
    default: "",
  },
  btnDanger:{
    type:Boolean,
    default:false
  },
  btnRegular:{
  type:Boolean,
  default:false
  }
});
const emits = defineEmits(["event"]);
</script>

<template>
  <div
  v-if="btnRegular"
    @click="emits('event')"
    :class="[
      'px-4 py-3 cursor-pointer rounded-[10px] transition-all duration-200',
      'bg-white text-grey-07 hover:text-white hover:bg-bg-black-01',
      customClass
    ]"
  >
    <slot />
  </div>
   <div
   v-if="btnDanger"
    @click="emits('event')"
    class="px-4 py-3 cursor-pointer rounded-[10px]  border border-red-600  text-gray-700 dark:text-white hover:bg-red-500 hover:text-white  "
  >
    <slot />
  </div>
</template>
