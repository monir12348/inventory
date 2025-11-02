<script setup>
import { IconChevronDown } from "@tabler/icons-vue";
const props = defineProps({
  modelValue:String,
  error: String,
  labelText:String,
  placeholderText:String,
  isRequired:{
    type:Boolean,
    default:true
  },
  Options:{
    type:Array,
    required:true
  }
});
//logic for datavinding
const emits=defineEmits(['update:modelValue'])
const select=computed({
  get(){
    return props.modelValue
  },
  set(value){
    emits('update:modelValue',value)
  }
})
//logic for showing options
const rotateIcon=ref(false)
const optionContainer=ref(false)
const showContainer=()=>{
optionContainer.value = !optionContainer.value
rotateIcon.value= !rotateIcon.value
}
const closeContainer=(text)=>{
 select.value= text
  optionContainer.value=false
  rotateIcon.value= false
}
</script>
<template>
   <p class="pb-1 text-gray-700 dark:text-white capitalize">
      {{ labelText }} <span v-if="isRequired" class="text-red-600 ml-1">*</span>
    </p>
    <div class="relative">
  <div
  @click="showContainer"
    :class="[
      ' flex justify-between items-center bg-body-light dark:bg-body-dark w-full px-4   rounded-xl capitalize border  ',
      error ? 'text-red-600' : 'text-gray-700 dark:text-white',
      optionContainer===true?'border-amber-400':'border-gray-300 dark:border-white/50'
    ]"
  >
    <input
    v-model="select"
      type="text"
      :placeholder="placeholderText"
      :class="['bg-body-light dark:bg-body-dark w-full  py-2 outline-none text-gray-700 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-100']"
    />
    <IconChevronDown :class="['transition-all duration-300',
      rotateIcon===true?'rotate-180':'rotate-0'
    ]"/>
  </div>
  <div v-if="optionContainer" class="px-2 py-2 w-full border-b-2 bg-gray-100 dark:bg-[#242038] rounded-xl border-gray-800 dark:border-white/50 absolute top-11 z-50 drop-shadow-2xl">
  <div class="flex flex-col gap-y-2 w-full">
    <div v-for="option in Options" :key="option.id">
   <div 
   @click="closeContainer(option.label)"
   class="py-2 px-3 rounded bg-gray-200 border border-transparent dark:bg-transparent dark:border-white/50 hover:dark:border-transparent hover:dark:bg-body-dark hover:bg-gray-800 hover:text-white dark:text-white text-xs  capitalize cursor-pointer">
   {{option.label}}
   </div>
   </div>
   </div>
  </div>
  </div>
</template>
