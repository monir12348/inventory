<script setup>
const props=defineProps({
    fontSize:{
        type:String,
        default:'text-lg  md:text-2xl'
    }
})
</script>
<template>
    <div>
        <h3 :class="['text-gray-800 capitalize dark:text-white font-semibold',fontSize]"><slot /></h3>
    </div>
</template>