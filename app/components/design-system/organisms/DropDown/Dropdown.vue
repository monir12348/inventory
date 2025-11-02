<script setup>
import { ref } from "vue";
import { IconPlus } from "@tabler/icons-vue";
const props = defineProps({
  dropdownData: {
    type: Array,
  },
  icon: {
    type: Object,
  },
  parentWidth: {
    type: String,
    default: "w-full",
  },
  childWidth: {
    type: String,
    default: "w-full",
  },
  showIcon: {
    type: Boolean,
    default: true,
  },
});
const dropDown = ref(false);
const emits = defineEmits([]);
const handleEvents = (eventName) => {
  dropDown.value = false;
  emits(eventName);
};
</script>
<template>
  <div :class="[' relative', parentWidth]">
    <div
      @click="dropDown = !dropDown"
      class="w-full flex justify-between font-semibold items-center text-center text-gray-600 dark:text-white text-md cursor-pointer bg-gray-100 dark:bg-[#7970A3] rounded-2xl py-2 px-4"
    >
      <component v-if="showIcon" :is="icon" :size="20" />
      <span>Creat Now</span>
    </div>
    <!--------childitems-->
    <div
      v-if="dropDown"
      :class="[
        ' px-2 py-2 border-b-2 bg-gray-100 dark:bg-[#242038] rounded-xl border-gray-800 dark:border-white/50 absolute top-11 z-50 drop-shadow-2xl',
        childWidth,
      ]"
    >
      <div
        class="flex flex-col gap-y-2 text-gray-700 dark:text-white py-2 px-2"
      >
        <div v-for="point in dropdownData" :key="point.id">
          <div
            @click="handleEvents(point.emit)"
            class="py-2 px-3 rounded bg-gray-200 border border-transparent dark:bg-transparent dark:border-white/50 hover:dark:border-transparent hover:dark:bg-body-dark hover:bg-gray-800 hover:text-white font-medium cursor-pointer"
          >
            {{ point.point }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
