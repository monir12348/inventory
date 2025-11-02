<script setup lang="ts">
import {  IconMoon, IconSun } from "@tabler/icons-vue";
import { useColorMode } from "#imports";
const iconMoon=ref(true)
const iconSun=ref(false)
const changeMoon=()=>{
  iconMoon.value=false
  iconSun.value=true
}
const changeSun=()=>{
  iconSun.value=false
  iconMoon.value=true
}
//for swiching theme
const colorMode=useColorMode();
const isDark=computed({
get(){
return colorMode.value === 'dark'
},
set(_isDark?){
    colorMode.preference =_isDark?'dark':'light'
}
})
</script>
<template>
       <div @click="isDark=!isDark" class="cursor-pointer">
      <IconMoon :size="20"  class="text-gray-700 block dark:hidden"/>
     <IconSun  :size="20" class="text-white hidden dark:block"/>
    </div>
</template>

