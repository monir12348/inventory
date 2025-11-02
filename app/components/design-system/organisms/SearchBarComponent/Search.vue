<script setup>
import { computed } from "vue";
import { IconSearch, IconArrowUpRight } from "@tabler/icons-vue";
const props = defineProps({
  searchData: {
    type: Array,
    required: true,
  },
  modelValue: {
    type: String,
  },
});
const emits = defineEmits(["update:modelValue"]);
const inputData = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emits("update:modelValue", value);
  },
});
</script>
<template>
  <div>
    <div class="w-[500px] bg-body-light dark:bg-body-dark my-6">
      <div
        class="w-full flex items-center gap-2 border-b border-gray-200 dark:border-white/50"
      >
        <IconSearch :size="20" class="text-gray-500 dark:text-white" />
        <input
          v-model="inputData"
          type="text"
          placeholder="Search Here...."
          class="w-full outline-none bg-body-light dark:bg-body-dark py-2 text-gray-700 dark:text-white placeholder:text-gray-700 dark:placeholder:text-white"
        />
      </div>
      <!---------suggest section-->
      <div
        v-if="searchData.length > 0"
        class="flex flex-col mt-4 h-[200px] overflow-y-auto"
      >
        <div v-for="point in searchData" :key="point.id">
          <NuxtLink :to="point.link">
            <div
              class="w-full flex justify-between items-center border-b text-gray-700 dark:text-white border-gray-200 dark:border-white/50 py-3 px-2 cursor-pointer"
            >
              <span class="capitalize">{{ point.point }}</span>

              <IconArrowUpRight />
            </div>
          </NuxtLink>
        </div>
      </div>
      <div v-else class="mt-6 text-center">
        <span class="font-semibold text-gray-800 dark:text-white"
          >There is no Data related your search</span
        >
      </div>
    </div>
  </div>
</template>
