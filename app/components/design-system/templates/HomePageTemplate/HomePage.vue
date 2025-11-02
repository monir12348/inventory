<script setup>
import { ref } from "vue";
import { IconCurrencyDollar,IconX } from "@tabler/icons-vue";
import Container from "../ContainerComponent/Container.vue";
import Card from "../../molecules/TotalCardRevenue/Card.vue";
import Heading from "../../atoms/HeadingComponent/Heading.vue";
import Tab from "../../atoms/Tabs/Tab.vue";
import Table from "../../molecules/TableData/Table.vue";
import Modal from "../../atoms/Modal/Modal.vue";
const tableData = [
  {
    id: 1,
    project: "Finance",
    start_date: "25/05",
    end_date: "25/05",
    company: "ByteSync, Inc.",
    price: "20.000",
  },
  {
    id: 2,
    project: "Finance",
    start_date: "25/05",
    end_date: "25/05",
    company: "ByteSync, Inc.",
    price: "20.000",
  },
  {
    id: 3,
    project: "Finance",
    start_date: "25/05",
    end_date: "25/05",
    company: "ByteSync, Inc.",
    price: "20.000",
  },
  {
    id: 4,
    project: "Finance",
    start_date: "25/05",
    end_date: "25/05",
    company: "ByteSync, Inc.",
    price: "20.000",
  },
  {
    id: 4,
    project: "Finance",
    start_date: "25/05",
    end_date: "25/05",
    company: "ByteSync, Inc.",
    price: "20.000",
  },
];
const btnData = [
  { id: 1, data: "Today" },
  { id: 2, data: "Last Day" },
  { id: 3, data: "Week" },
  { id: 4, data: "Month" },
];
const activeBtn = ref(1);
const activeModal=ref(false)
const showModal=()=>{
  activeModal.value=true
}
const hideModal=()=>{
  activeModal.value=false
}
</script>
<template>
  <Container class="mb-[10px] ">
    <!---tab &pills-->
    <section class="mt-6">
      <div class="flex gap-4">
        <div v-for="data in btnData" :key="data.id">
          <Tab
            :activeId="activeBtn"
            @active="activeBtn = $event"
            :data="data"
          />
        </div>
      </div>
    </section>
    <div class="">

      <div
        class="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
      >
        <Card
          title="TotalPurchases"
          :icon="IconCurrencyDollar"
          :totalAmount="1200000"
          :compare="20"
        />
        <Card
          title="TotalSales"
          :icon="IconCurrencyDollar"
          :totalAmount="400000"
          :compare="23"
        />
        <Card
          title="TotalParchasesReturned"
          :icon="IconCurrencyDollar"
          :totalAmount="1200"
          :compare="10"
        />
        <Card
          title="TotalSlaesReturned"
          :icon="IconCurrencyDollar"
          :totalAmount="100"
          :compare="10"
        />
      </div>
    </div>
    <!------Table Section-->
    <div class="grid grid-cols-12 gap-6 mt-6 ">
      <div class="col-span-12 xl:col-span-6">
        <div class="w-full border border-transparent dark:border-white/50 bg-white dark:bg-[#242038] px-6 py-6 rounded-2xl">
          <Heading fontSize=" text-md md:text-xl"> Top Sales </Heading>
          <Table 
          @edit="showModal" 
          :data="tableData" />
        </div>
      </div>
    <div class="col-span-12 xl:col-span-6">
        <div class="w-full border border-transparent dark:border-white/50 bg-white dark:bg-[#242038] px-6 py-6 rounded-2xl">
          <Heading fontSize=" text-md md:text-xl"> Top Sales </Heading>
          <Table 
          @edit="showModal" 
          :data="tableData" />
        </div>
      </div>
    </div>
     <div class="grid grid-cols-12 gap-6 mt-6 ">
      <div class="col-span-12 xl:col-span-6">
        <div class="w-full border border-transparent dark:border-white/50 bg-white dark:bg-[#242038] px-6 py-6 rounded-2xl">
          <Heading fontSize=" text-md md:text-xl"> Top Sales </Heading>
          <Table 
          @edit="showModal" 
          :data="tableData" />
        </div>
      </div>
    <div class="col-span-12 xl:col-span-6">
        <div class="w-full border border-transparent dark:border-white/50 bg-white dark:bg-[#242038] px-6 py-6 rounded-2xl">
          <Heading fontSize=" text-md md:text-xl"> Top Sales </Heading>
          <Table 
          @edit="showModal" 
          :data="tableData" />
        </div>
      </div>
    </div>
     <div class="grid grid-cols-12 gap-6 mt-6 ">
      <div class="col-span-12 xl:col-span-6">
        <div class="w-full border border-transparent dark:border-white/50 bg-white dark:bg-[#242038] px-6 py-6 rounded-2xl">
          <Heading fontSize=" text-md md:text-xl"> Top Sales </Heading>
          <Table 
          @edit="showModal" 
          :data="tableData" />
        </div>
      </div>
    <div class="col-span-12 xl:col-span-6">
        <div class="w-full border border-transparent dark:border-white/50 bg-white dark:bg-[#242038] px-6 py-6 rounded-2xl">
          <Heading fontSize=" text-md md:text-xl"> Top Sales </Heading>
          <Table 
          @edit="showModal" 
          :data="tableData" />
        </div>
      </div>
    </div>
  </Container>
 <Modal v-if="activeModal" @close="hideModal"/>
</template>
