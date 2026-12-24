<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <v-app>
    <v-app-bar class="app-bar" elevation="2">
      <v-container fluid class="d-flex align-center">
        <v-app-bar-title class="flex-0-0 mr-8">My Application</v-app-bar-title>
        <div class="d-flex align-center ga-5">
          <router-link to="/">หน้าหลัก</router-link>
          <router-link to="/about">เกี่ยวกับ</router-link>
          <router-link to="/contact">ติดต่อเรา</router-link>
        </div>
        <div class="d-flex align-center ga-3 ml-auto">
          <v-btn to="/login" variant="text">เข้าสู่ระบบ</v-btn>
          <v-btn to="/signUp" variant="text">ลงทะเบียน</v-btn>
        </div>
      </v-container>
    </v-app-bar>
    <v-main class="mt-6">
      <v-container>
        <router-view></router-view>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
a{
  text-decoration: none;
  color: rgb(102, 102, 102);
}

a:hover{
  color: rgb(0, 0, 0);
}

.router-link-active{
  color: rgb(0, 0, 0);
  font-weight: bold;
}

.app-bar{
  background: linear-gradient(90deg,rgb(255, 194, 255),pink,rgb(255, 227, 175));
}
</style>
