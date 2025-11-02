<script setup>
import { ref } from "vue";
import * as TablerIcons from "@tabler/icons-vue";
import { useRoute } from "#imports";
const route = useRoute();
const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  handleTitle: {
    type: Boolean,
    required: true,
  },
  handleSubTitle: {
    type: Boolean,
    required: false,
  },
  link: {
    type: String,
  },
  subLink: {
    type: String,
  },
  childHover: {
    type: Boolean,
    default: true,
  },
});
//for icon
const getIcon=(iconName)=>{
  return TablerIcons[iconName] || null
}
const subItem = ref(false);
const toggleSubItem = () => {
  subItem.value = !subItem.value;
};
</script> 
<template>
  <div class="">
    <NuxtLink :to="item.link" class="">
      <div
        @click="toggleSubItem"
        class="flex relative group cursor-pointer items-center gap-2 hover:bg-gray-800 hover:text-white px-2 ml-2 rounded-[10px] py-2"
        :class="
          route.path === item.link ? 'bg-gray-800 dark:bg-white text-white dark:text-gray-800 ' : 'text-gray-500 dark:text-white'
        "
      >
        <div class="">
          <component :is="getIcon(item.icon)" class="w-5 h-5" />
          <!--childHoverContent-->
          <div
            v-if="item.items && childHover"
            class="px-4 py-4 rounded-xl z-50  absolute top-0 left-9 bg-gray-50 border border-gray-200 hidden group-hover:block"
          >
            <div class="flex flex-col gap-2 w-full items-start">
              <div
                class="flex gap-2 w-full"
                v-for="item in item.items"
                :key="item.id"
              >
                <NuxtLink :to="item.subLink" class="w-full">
                  <div
                    class="flex items-center w-64 gap-2 hover:bg-gray-800 hover:text-white px-2 rounded-[10px] py-2"
                    :class="
                      route.path === item.subLink
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-500'
                    "
                  >
                    <component :is="getIcon(item.subIcon)" class="w-5 h-5" />
                    <span class="">{{ item.subItem }}</span>
                  </div>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="handleTitle"
          class="text-md flex w-full justify-between items-center"
        >
          <span>{{ item.title }}</span>
          <component
            :is="getIcon(item.icon_2)"
            class="w-5 h-5 transition-all duration-300"
            :class="subItem === true ? 'rotate-180' : 'rotate-0'"
          />
        </div>
      </div>
    </NuxtLink>
    <!--childItems-->
    <div v-if="subItem" class="flex flex-col gap-2 w-full items-start pt-2">
      <div
        v-if="handleSubTitle"
        class="flex gap-2 w-full"
        v-for="item in item.items"
        :key="item.id"
      >
        <NuxtLink  class="w-full">
          <div
            class="flex items-center w-full gap-2 hover:bg-gray-800 hover:text-white px-2 ml-2 rounded-[10px] py-2"
            :class="
              route.path === item.subLink
                ? 'bg-gray-800 text-white'
                : 'text-gray-500'
            "
          >
            <component :is="getIcon(item.subIcon)" class="w-5 h-5" />
            <span>{{ item.subItem }}</span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

