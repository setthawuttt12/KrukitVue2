<template>
    <v-container>
        <v-row justify="center" align="center">
            <v-col cols="12" md="12">
                <v-card class="pa-8" rounded="xl" elevation="3">
                    <div class="text-center text-title-large mb-4">สมัครสมาชิก</div>
                    <v-form>
                        <v-row>
                            <v-col cols="12" md="6">
                                <v-text-field variant="outlined" rounded="lg" label="ชื่อ"></v-text-field>
                            </v-col>
                            <v-col cols="12" md="6">
                                <v-text-field variant="outlined" rounded="lg" label="นามสกุล"></v-text-field>
                            </v-col>
                            <v-col cols="12" md="12">
                                <v-text-field variant="outlined" rounded="lg" label="ชื่อผู้ใช้" prepend-inner-icon="mdi-account-circle"></v-text-field>
                            </v-col>
                            <v-col cols="12" md="12">
                                <v-text-field variant="outlined" rounded="lg" label="รหัสผ่าน" prepend-inner-icon="mdi-lock" :append-inner-icon="show ? 'mdi-eye':'mdi-eye-off'" :type="show ? 'text':'password'" @click:append-inner="show = !show"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col cols="12" md="12">
                                <v-btn class="text-white" color="primary" block size="large">ลงทะเบียน</v-btn>
                            </v-col>
                        </v-row>
                    </v-form>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const show = ref(false)
</script>

<style scoped>
</style>