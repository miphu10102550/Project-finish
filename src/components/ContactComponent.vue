<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>ติดต่อเรา</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <form @submit.prevent="submitContactForm">
        <ion-item>
          <ion-label position="floating">ชื่อ</ion-label>
          <ion-input v-model="name" required></ion-input>
        </ion-item>
        <ion-item>
          <ion-label position="floating">อีเมล</ion-label>
          <ion-input type="email" v-model="email" required></ion-input>
        </ion-item>
        <ion-item>
          <ion-label position="floating">ข้อความ</ion-label>
          <ion-textarea v-model="message" required></ion-textarea>
        </ion-item>
        <ion-button expand="full" type="submit">ส่งข้อความ</ion-button>
      </form>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  data() {
    return {
      name: '',
      email: '',
      message: ''
    };
  },
  methods: {
    submitContactForm() {
      // Handle form submission logic here
      console.log('Contact Form Submitted:', {
        name: this.name,
        email: this.email,
        message: this.message
      });
      // Reset form fields
      this.name = '';
      this.email = '';
      this.message = '';
    }
  }
});
</script>

<style scoped>
/* Add any specific styles for the ContactComponent here */
</style>