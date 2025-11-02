<script setup>
const props=defineProps({
  drawerWidth:{
    type:String,
    default:'h-[80vh]'
  }
})
const drawerContainer = ref();
const showDrawer = () => {
  drawerContainer.value.style.transform = "translateY(0%)";
};
const hideDrawer = () => {
  drawerContainer.value.style.transform = "translateY(280%)";
};
defineExpose({ showDrawer, hideDrawer });
</script>
<template>
  <div class="relative mx-auto">
    <div
      ref="drawerContainer"
      :class="['fixed bottom-0 transition-all duration-500 w-full  z-[99999] bg-body-light rounded-t-[30px] dark:bg-body-dark form-drawer box-shadow-2',drawerWidth]"
    >
      <slot />
    </div>
  </div>
</template>
<style scoped>
.box-shadow-2 {
  box-shadow: 4px 4px 200px 300px #3f3f3f;
}
.form-drawer {
  transform: translateY(280%);
}
</style>
