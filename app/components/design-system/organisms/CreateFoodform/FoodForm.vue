<script setup>
import { ref } from 'vue';
import Input from '../../atoms/InputComponent/Input.vue';
import SelectInput from '../../molecules/SelectInputComponent/SelectInput.vue';
import Button from '../../atoms/Button/Button.vue';
import { useFoodData } from '~/stores/FoodData/Food';
const emits=defineEmits(['cancelform'])
const store=useFoodData()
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
name:'',
category:'',
price:'',
price_2:'',
discount:'',
is_available:''
})
const handleSubmit=async()=>{
// converting string into number
const dataLoad={
name:form.value.name,
category:form.value.category,
price:Number(form.value.price),
price_2:Number(form.value.price_2),
discount:Number(form.value.discount),
is_available:form.value.is_available
};
  if (
    !dataLoad.name ||
    !dataLoad.category ||
    !dataLoad.price ||
    !dataLoad.price_2 ||
    !dataLoad.is_available
  ) {
    alert('All fields are required!');
    return; // stop function here
  }
try {
await store.createFoodData(dataLoad);
 alert('data successfuly created');
//for erasing inputValue
form.value={
name:'',
category:'',
price:'',
price_2:'',
discount:'',
is_available:''
}
} 
catch (error) {
alert('data is nt created', error)  
}
}
</script>
<template>
    <form  class="mt-12 w-[1200px]">
        <div class="pb-10 grid grid-cols-1 lg:grid-cols-3 gap-y-4 gap-x-6">
         <div class="w-full">
        <Input
        v-model="form.name"
        input-type="text"
        placeholder-text="Enter here"
        label-text="Enter  name"
        />
         </div>
        <div>
          <Input
          v-model="form.category"
          input-type="text"
          label-text="Enter Category"
          placeholder-text="Enter Category"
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
        v-model="form.price_2"
        input-type="text"
        min="0"
        placeholder-text="Enter here"
        label-text="Enter PriceOffer"
        />
         </div>
          <div class="w-full">
        <Input
        v-model="form.discount"
        input-type="text"
        min="0"
        placeholder-text="Enter Discount"
        label-text="Enter Discount"
        />
         </div>
          <div class="w-full">
        <Input
        v-model="form.is_available"
        input-type="text"
        min="0"
        placeholder-text="Enter here"
        label-text="Enter status"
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
          <div >
             <Button
              @event="handleSubmit"
              :btn-regular="true"
        >
        Submit
          </Button>
          </div>
         </div>
    </form>
</template>