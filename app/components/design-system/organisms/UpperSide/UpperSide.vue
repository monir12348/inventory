<script setup>
import { ref, computed } from "vue";
import {
  IconGridDots,
  IconLayoutGrid,
  IconLayoutSidebar,
  IconPlus,
  IconSearch,
} from "@tabler/icons-vue";
import Theme from "../../templates/SwitchTheme/Theme.vue";
import Container from "../../templates/ContainerComponent/Container.vue";
import Modal from "../../atoms/Modal/Modal.vue";
import Drawer from "../../atoms/Drawer/Drawer.vue";
import Form from "../CreateProductForm/Form.vue";
import Search from "../SearchBarComponent/Search.vue";
import Dropdown from "../DropDown/Dropdown.vue";
const emits = defineEmits(["handleSidebar", "toggleParent"]);
const icon = ref(true);
const changeIcon = () => {
  icon.value = !icon.value;
};
//for searchModal
const modalSearch = ref(false);
const showModal = () => {
  modalSearch.value = true;
};
const hideModal = () => {
  modalSearch.value = false;
};
const hi = () => {
  alert("hi");
};
//array for searchdata
const suggestData = [
  { id: 1, point: "Home", link: "#" },
  { id: 2, point: "Product", link: "#" },
  { id: 3, point: "HRM", link: "#" },
  { id: 4, point: "Warehouse", link: "#" },
  { id: 5, point: "Profile", link: "#" },
  { id: 6, point: "Dashboard", link: "#" },
  { id: 7, point: "Inventory List", link: "#" },
  { id: 8, point: "Add New Product", link: "#" },
  { id: 9, point: "Product Categories", link: "#" },
  { id: 10, point: "Suppliers", link: "#" },
  { id: 11, point: "Add Supplier", link: "#" },
  { id: 12, point: "Purchase Order", link: "#" },
  { id: 13, point: "Add Purchase", link: "#" },
  { id: 14, point: "Sales Order", link: "#" },
  { id: 15, point: "Add Sale", link: "#" },
  { id: 16, point: "Customers", link: "#" },
  { id: 17, point: "Add Customer", link: "#" },
  { id: 18, point: "Stock Management", link: "#" },
  { id: 19, point: "Stock In", link: "#" },
  { id: 20, point: "Stock Out", link: "#" },
  { id: 21, point: "Return Items", link: "#" },
  { id: 22, point: "Damaged Goods", link: "#" },
  { id: 23, point: "Transfer Items", link: "#" },
  { id: 24, point: "Expense Management", link: "#" },
  { id: 25, point: "Reports", link: "#" },
  { id: 26, point: "Sales Report", link: "#" },
  { id: 27, point: "Purchase Report", link: "#" },
  { id: 28, point: "Inventory Report", link: "#" },
  { id: 29, point: "Profit & Loss", link: "#" },
  { id: 30, point: "User Management", link: "#" },
  { id: 31, point: "Roles & Permissions", link: "#" },
  { id: 32, point: "Notifications", link: "#" },
  { id: 33, point: "Settings", link: "#" },
  { id: 34, point: "Audit Logs", link: "#" },
  { id: 35, point: "Backup & Restore", link: "#" },
  { id: 36, point: "Help & Support", link: "#" },
];

const createNow = [
  { id: 1, point: "Home", link: "#", emit: "handleModal" },
  { id: 2, point: "Product", link: "#", emit: "createProduct" },
  { id: 3, point: "HRM", link: "#", emit: "" },
  { id: 4, point: "Warehouse", link: "#", emit: "" },
];
//filter logic
const inputValue = ref("");
const filteredData = computed(() => {
  return suggestData.filter((data) =>
    data.point.toLowerCase().includes(inputValue.value.toLowerCase())
  );
});
//drawerLogic
const formDrawer = ref();
const showformDrawer = () => {
  formDrawer.value.showDrawer();
};
const hideFormDrawer = () => {
  formDrawer.value.hideDrawer();
};
</script>
<template>
  <div
    class="flex gap-5 box-shadow items-center fixed top-0 z-[9999] justify-between bg-white dark:bg-[#242038] w-full py-2 px-4"
  >
    <div class="flex items-center">
      <IconGridDots
        v-if="icon"
        class="w-6 h-6 cursor-pointer text-gray-700 dark:text-white"
        @click="
          () => {
            emits('handleSidebar');
            changeIcon();
          }
        "
      />
      <IconLayoutSidebar
        v-else
        class="w-6 h-6 cursor-pointer text-gray-700 dark:text-white"
        @click="
          () => {
            emits('handleSidebar');
            changeIcon();
          }
        "
      />
      <div class="ml-4">
        <img src="../../../../assets/images/logomir.png" alt="" />
      </div>
    </div>
    <div class="flex items-center gap-2">
      <dropdown
        parentWidth="w-[132px]"
        childWidth="w-[200px]"
        @handleModal="showModal"
        @createProduct="showformDrawer"
        :icon="IconPlus"
        :dropdownData="createNow"
      />
      <div>
        <IconSearch
          @click="showModal"
          class="text-gray-800 dark:text-white cursor-pointer"
        />
      </div>
      <div>
        <IconLayoutGrid
          @click="emits('toggleParent')"
          class="text-gray-800 dark:text-white cursor-pointer"
        />
      </div>
      <Theme />
      <div class="flex items-center gap-2">
        <div class="w-[34px] h-[34px] rounded-full">
          <img
            src="../../../../assets/images/user.png"
            alt="user"
            class="w-full h-full object-cover"
          />
        </div>
        <div class="text-sm font-semibold text-gray-600 dark:text-white"></div>
      </div>
    </div>
  </div>
  <!--------------Modalsearch-->
  <div v-if="modalSearch">
    <Modal @close="hideModal">
      <Search v-model="inputValue" :searchData="filteredData" />
    </Modal>
  </div>
  <!-----------DrawerOverlay in product creation------>
  <div>
    <Drawer ref="formDrawer">
      <Container>
        <Form
        @cancelform="hideFormDrawer"
        />
      </Container>
    </Drawer>
  </div>
</template>
<style scoped>
.box-shadow {
  box-shadow: 0px 4px 4px -2px rgba(0, 0, 0, 0.25);
}
</style>
