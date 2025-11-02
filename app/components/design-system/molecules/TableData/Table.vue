<script setup>
import { IconTrash,IconEdit } from '@tabler/icons-vue';
const props=defineProps({
    data:{
        type:Object,  
    },
})
const emits=defineEmits(['edit','delete'])
</script>
<template>
     <table class="w-full mt-4 ">
      <thead>
        <tr  class="w-full   text-gray-600 dark:text-gray-200 text-xl">
    <th class="py-2">
    No
    </th>
        <th class="">
    Project
    </th>
        <th class="">
    Start
    </th>
    <th class="">
    End
    </th>
           <th class="">
    Company
    </th>
           <th class="">
    Price
    </th>
        <th class="">
     Actions
    </th>
    </tr>
      </thead>
    <tbody class="w-full">
    <tr v-for="item in data" :key="item" class=" text-md text-center text-gray-500 dark:text-gray-400">
      <td class="pr-4 py-2 text-end">
      {{ item.id }}
      </td>
          <td class="">
      {{ item.project }}
      </td>
      <td class="">
      {{ item.start_date }}
      </td>
      <td class="">
      {{ item.end_date }}
      </td>
      <td class="">
      {{ item.company }}
      </td>
      <td>
      {{ item.price }}
      </td>
        <td class="text-center">
          <div class="flex gap-5 cursor-pointer items-center justify-center">  
        <IconEdit @click="emits('edit')" class="text-blue-500 dark:text-blue-400"/>  
        <IconTrash @click="emits('delete')" class="text-red-500 dark:text-red-400"/></div>
      </td>
    </tr>
    </tbody>
    </table>
</template>

