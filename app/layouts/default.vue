<script setup>
import { ref, computed } from "vue";
import SideBar from "~/components/design-system/organisms/SideBarNavigation/SideBar.vue";
import UpperSide from "~/components/design-system/organisms/UpperSide/UpperSide.vue";
import * as TablerIcons from "@tabler/icons-vue";
import { useRoute } from "#imports";
const route = useRoute();
const sideBarData = [
  { id: 1, icon: "IconHome", title: "Home", category: "home", link: "/" },
  {
    id: 2,
    icon: "IconShoppingCart",
    category: "product",
    icon_2: "IconChevronDown",
    title: "Products",
    items: [
      {
        id: 1,
        subItem: "Product",
        subIcon: "IconBasket",
        subLink: "/Products/Product",
      },
      { id: 2, subItem: "Category", subIcon: "IconCategoryPlus" },
      { id: 3, subItem: "Brand", subIcon: "IconCategory" },
      { id: 4, subItem: "Print Barcode", subIcon: "IconCategory" },
    ],
    link: "/Products/Product",
  },
  {
    id: 3,
    icon: "IconUsers",
    category: "hrm",
    icon_2: "IconChevronDown",
    title: "HRM",
    items: [
      {
        id: 1,
        subItem: "Product",
        subIcon: "IconBasket",
        subLink: "/Products/Product",
      },
      { id: 2, subItem: "Category", subIcon: "IconCategoryPlus" },
      { id: 3, subItem: "Brand", subIcon: "IconCategory" },
      { id: 4, subItem: "Print Barcode", subIcon: "IconCategory" },
    ],
    link: "/hrm",
  },
  {
    id: 4,
    icon: "IconHome2",
    category: "home",
    icon_2: "IconChevronDown",
    title: "Home2",
    items: [
      {
        id: 1,
        subItem: "Product",
        subIcon: "IconBasket",
        subLink: "/Products/Product",
      },
      { id: 2, subItem: "Category", subIcon: "IconCategoryPlus" },
      { id: 3, subItem: "Brand", subIcon: "IconCategory" },
      { id: 4, subItem: "Print Barcode", subIcon: "IconCategory" },
    ],
    link: "/home",
  },
];
//for icon
const getIcon = (iconName) => {
  return TablerIcons[iconName] || null;
};
//for parent
const parentCategory = [
  {
    id: 1,
    icon: "IconHome",
    category: "home",
    link: "/",
  },
  {
    id: 2,
    icon: "IconShoppingBag",
    category: "product",
    link: "/Products/Product",
  },
  {
    id: 3,
    icon: "IconUsers",
    category: "hrm",
    link: "/hrm",
  },
  {
    id: 4,
    icon: "IconHome",
    category: "home",
    link: "",
  },
  {
    id: 5,
    icon: "IconShoppingBag",
    category: "product",
    link: "",
  },
  {
    id: 6,
    icon: "IconUsers",
    category: "hrm",
    link: "",
  },
];
//filterLogic
const selectedCategory = ref("home");
const filteredData = computed(() => {
  return sideBarData.filter((item) =>
    item.category.toLowerCase().includes(selectedCategory.value.toLowerCase())
  );
});
const filteredChild = (data) => {
  selectedCategory.value = data.category;
};
const SideBarContent = ref(false);
const childSidebar = ref();
const childOnHover = ref(true);
const parentMenu = ref(null);
const showSideBar = () => {
  SideBarContent.value = !SideBarContent.value;
  childSidebar.value = !childSidebar.value;
  if (childOnHover.value === true) {
    return (childOnHover.value = false);
  } else {
    childOnHover.value = true;
  }
};
const changeParentPosition = () => {
  if (parentMenu.value.style.transform === "translateX(120%)") {
    return (parentMenu.value.style.transform = "translateX(0%)");
  } else {
    parentMenu.value.style.transform = "translateX(120%)";
  }
};
</script>

<template>
  <div class="overflow-x-hidden h-full">
    <UpperSide
      @handle-sidebar="showSideBar"
      @toggleParent="changeParentPosition"
      class="box-shadow fixed top-0 z-50 border-r border-[#d3d3d3]"
    />
    <div class="flex  h-full ">
      <aside
        class="hidden md:block z-60 fixed top-15 h-[calc(120vh-15px)] transition-all duration-500 bg-white dark:bg-[#242038] box-shadow-2 pt-[80px] pr-4"
        :class="SideBarContent ? 'w-64' : 'w-17'"
      >
        <div class="flex flex-col gap-1">
          <div v-for="item in filteredData" :key="item.id">
            <SideBar
              :item="item"
              :handle-title="SideBarContent"
              :handle-sub-title="childSidebar"
              :child-hover="childOnHover"
            />
          </div>
        </div>
      </aside>
      <main :class="['w-full pt-[58px]   overflow-y-auto transition-all duration-300',
        SideBarContent?'ml-64':' ml-17 2xl:ml-0'
      ]">
        <slot />
    </main>
      <!-----------Parentcategory-->
      <div class=" ">
        <div
          ref="parentMenu"
          class="flex flex-col z-[9998] gap-3 transition-all duration-500 bg-white dark:bg-[#242038] border border-transparent dark:border-white/20 px-1 py-4 rounded-2xl fixed top-1/4 parent-category right-0"
        >
          <div v-for="data in parentCategory" :key="data.id">
            <NuxtLink :to="data.link">
              <div
                @click="() => filteredChild(data)"
                :class="[
                  'h-[40px] w-[40px] flex justify-center items-center rounded-md cursor-pointer mx-2',
                  route.path === data.link
                    ? 'bg-gray-800 dark:bg-white text-white dark:text-gray-800'
                    : 'text-gray-800 dark:text-white',
                ]"
              >
                <component :is="getIcon(data.icon)" class="w-5 h-5" />
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.box-shadow {
  box-shadow: 0px 4px 4px -2px rgba(0, 0, 0, 0.25);
}
.box-shadow-2 {
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
}
.parent-category {
  transform: translateX(0%);
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
}
</style>
