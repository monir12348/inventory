<script setup>
import { ref, onMounted, computed } from "vue";
import { IconTrash, IconEdit } from "@tabler/icons-vue";
import Button from "~/components/design-system/atoms/Button/Button.vue";
import Input from "~/components/design-system/atoms/InputComponent/Input.vue";
import FoodForm from "~/components/design-system/organisms/CreateFoodform/FoodForm.vue";
import Editform  from "~/components/design-system/organisms/EditFoodForm/Editform.vue";
import Modal from "~/components/design-system/atoms/Modal/Modal.vue";
import Container from "~/components/design-system/templates/ContainerComponent/Container.vue";
import Heading from "~/components/design-system/atoms/HeadingComponent/Heading.vue";
import { useFoodData } from "~/stores/FoodData/Food";
const store = useFoodData();
onMounted(() => {
  store.getFoodData();
});
//modallogic
//changing modalVlaue
const modalContent = ref("createFood");
const modalContainer = ref(false);
const showModal = () => {
  modalContainer.value = true;
  modalContent.value = "edit";
};
//modal for creating food data
const showCreateFoodModal = () => {
  modalContainer.value = true;
  modalContent.value = "createFood";
};
const hideModal = () => {
  modalContainer.value = false;
};
const filterText = ref("");
const filteredData = computed(() => {
  return store.foodData.filter((data) =>
    data.name.toLowerCase().includes(filterText.value.toLowerCase())
  );
});
//logic for deleting data
const deletedId=ref(null)
const handledelete = (id) => {
  deletedId.value=id
  modalContainer.value = true;
  modalContent.value = "deleteData";
};
//logic for passing id for deleting data
const confirmDelete=async()=>{
  if(!deletedId.value)
  return;
  try {
   await store.deleteFoodData(deletedId.value) ;
   modalContainer.value=false;
  } catch (error) {
    alert('data is not deleted')
  }
}
</script>
<template>
  <Container class="h-[100vh] pt-10">
    <Heading> Today's report </Heading>
    <div class="flex mt-10 justify-between items-center w-full">
      <div class="w-[300px]">
        <Input
          v-model="filterText"
          input-type="text"
          placeholder-text="Search by food name"
          :is-required="false"
        />
      </div>
      <div @click="showCreateFoodModal">mi rmoniregi</div>
    </div>

    <!-------Table-------->
    <section v-if="filteredData.length > 0" class="mt-5">
      <table class="w-full overflow-x-scroll">
        <thead class="w-full bg-gray-200">
          <tr
            class="w-full text-gray-600 dark:text-gray-200 text-lg capitalize"
          >
            <th class="py-2">SL</th>
            <th class="text-start">food name</th>
            <th class="">category</th>
            <th class="">price</th>
            <th class="">discount</th>
            <th class="">Created At</th>
            <th class="">updated at</th>
            <th class="">status</th>
            <th class="">actions</th>
          </tr>
        </thead>
        <tbody class="w-full">
          <tr
            v-for="(data, index) in filteredData"
            :key="index"
            :class="[
              'w-full text-md text-center capitalize text-gray-500 dark:text-gray-400',
              index % 2 === 0 ? 'bg-gray-100' : 'bg-white',
            ]"
          >
            <td class="py-4">
              {{ index + 1 }}
            </td>
            <td class="py-2 text-start">
              {{ data.name }}
            </td>
            <td class="py-2">
              {{ data.category }}
            </td>
            <td class="py-2">
              <span
                >{{ data.price }}
                <span class="ml-2 line-through text-sm">{{
                  data.price_2
                }}</span></span
              >
            </td>
            <td class="py-2">
              {{ data.discount }}
            </td>
            <td class="py-2">
              {{ new Date(data.createdAt).toLocaleString() }}
            </td>
            <td class="py-2">
              {{ new Date(data.updatedAt).toLocaleString() }}
            </td>
            <td class="py-2">
              {{ data.is_available }}
            </td>
            <td class="text-center">
              <div
                class="flex gap-5 cursor-pointer items-center justify-center"
              >
                <IconEdit
                  @click="showModal(data._id)"
                  class="text-blue-500 dark:text-blue-400"
                />
                <IconTrash
                  @click="handledelete(data._id)"
                  class="text-red-500 dark:text-red-400"
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
    <section v-else>
      <div>Item is not matched</div>
    </section>
  </Container>
  <Modal @close="hideModal" v-if="modalContainer">
    <div v-if="modalContent === 'edit'">
    <Editform/>
  </div>
    <div v-if="modalContent === 'createFood'">
      <FoodForm @cancelform="hideModal" />
    </div>
    <div v-if="modalContent === 'deleteData'">
      <div class="w-[600px] flex flex-col gap-y-3 justify-center items-center">
        <IconTrash :size="64" class="text-red-500" />
        <span class="text-2xl text-gray-600 font-semibold capitalize"
          >Are You sure to delete?</span
        >
        <div class="flex gap-2 justify-end mt-5">
          <div>
            <Button
              @event="hideModal"
              :btn-danger="true"
              custom-class="bg-red-500"
            >
              Cancel
            </Button>
          </div>
          <div>
            <Button 
            @event="confirmDelete"
            :btn-regular="true"
            >
              Submit
            </Button>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>
