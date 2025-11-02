<script setup>
import { ref } from 'vue';
import Input from '../../atoms/InputComponent/Input.vue';
import SelectInput from '../../molecules/SelectInputComponent/SelectInput.vue';
import Button from '../../atoms/Button/Button.vue';
const emits=defineEmits(['cancelform'])
//data for selectinput
const selectInputData=[
  {id:1,label:'Web & Software '},
  {id:2,label:'design & Creative '},
    {id:3,label:'Film & Multimedia '},
    {id:4,label:'3D Animation & visualition '},
    {id:5,label:'Cloud Computing '}
]
//for fata binding
const form=ref({
  courseName:'',
  price:'',
  category:'',
  discount:'',
  student:'',
  slug:'',
  project:'',
  duration:'',
  lesson:''
})
</script>
<template>
    <form class="mt-12 ">
        <div class="pb-10 grid grid-cols-1 lg:grid-cols-3 gap-y-4 gap-x-6">
         <div class="w-full">
        <Input
        v-model="form.courseName"
        input-type="text"
        placeholder-text="Enter here"
        label-text="Enter course name"
        />
         </div>
        <div>
          <SelectInput
          v-model="form.category"
          label-text="Select Course Category"
          placeholder-text="Select any Category"
          :Options="selectInputData"
          />
         </div>
          <div class="w-full">
        <Input
        v-model="form.price"
        input-type="text"
        placeholder-text="Enter here"
        label-text="Enter price"
        />
         </div>
          <div class="w-full">
        <Input
        v-model="form.discount"
        input-type="text"
        placeholder-text="Enter here"
        label-text="Enter discount"
        />
         </div>
          <div class="w-full">
        <Input
        v-model="form.slug"
        input-type="text"
        placeholder-text="Enter here"
        label-text="Enter slug"
        />
         </div>
          <div class="w-full">
        <Input
        v-model="form.student"
        input-type="text"
        placeholder-text="Enter here"
        label-text="Enter student"
        />
         </div>
           <div class="w-full">
        <Input
        v-model="form.project"
        input-type="text"
        placeholder-text="Enter here"
        label-text="Enter Project's"
        />
         </div>
           <div class="w-full">
        <Input
        v-model="form.duration"
        input-type="text"
        placeholder-text="Enter here"
        label-text="Enter Duration"
        />
         </div>
           <div class="w-full">
        <Input
        v-model="form.lesson"
        input-type="text"
        placeholder-text="Enter here"
        label-text="Enter lession"
        />
         </div>
        </div>
         <div class="flex gap-2 justify-end">
          <div>
          <Button
          @event="emits('cancelform')"
          :btn-danger="true"
          custom-class="bg-red-500">
            Cancel
          </Button>
          </div>
          <div>
              <Button
              :btn-regular="true"
        >
        Submit
          </Button>
          </div>
         </div>
    </form>
</template>