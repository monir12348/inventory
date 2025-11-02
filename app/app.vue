<template>
 <div class="font  bg-body-light dark:bg-body-dark bg">
  <NuxtLayout>
    <NuxtPage class=" "/>
  </NuxtLayout>
 </div>
 
</template>
<style>
.font{
 font-family: Roboto,sans-serif;
}
::-webkit-scrollbar{
  width: 8px;
}
::-webkit-scrollbar-thumb{
  background-color: #212121;
}
::-webkit-scrollbar-track{
  background-color: #F2F0F5;
}
.bg {
  background-image: url('../app/assets/images/bg.png');
  background-size: cover;
}
</style>