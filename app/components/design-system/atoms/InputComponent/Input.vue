<script setup>
import { computed } from 'vue';
const props = defineProps({
  inputType: {
    type: String,
  },
  modelValue:{
  type:String
  },
  placeholderText: String,
  labelText: String,
  error:String,
  isRequired: {
    type: Boolean,
    default: true,
  },
});
//logic for modelValue transforming from parent into child
const emits=defineEmits(['update:modelValue'])
const model=computed({
get(){
    return props.modelValue
},
set(value){
 emits('update:modelValue',value)
}
})
</script>
<template>
  <div class="w-full">
    <p class="pb-1 text-gray-700 dark:text-white capitalize">
      {{ labelText }} <span v-if="isRequired" class="text-red-600 ml-1">*</span>
    </p>
    <input
      v-model="model"
      :type="inputType"
      :placeholder="placeholderText"
      :class="['w-full px-4 py-2 rounded-xl capitalize border border-gray-300 dark:border-white/50 text-gray-700 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-100 bg-body-light dark:bg-body-dark outline-none focus:outline-none focus:border-amber-400',
      error?'text-red-600':'text-gray-700 dark:text-white'
      ]"
    />
  </div>
</template>
