<template>
    <div class="container mt-5">
      <h2>Timer Details</h2>
      <div v-if="timer">
        <p><strong>Name:</strong> {{ timer.name }}</p>
        <p><strong>Time Left:</strong> {{ timer.hours }}:{{ timer.minutes }}:{{ timer.seconds }}</p>
        <router-link to="/" class="btn btn-primary mt-3">Back to Timers</router-link>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  
  const route = useRoute()
  const timer = ref(null)
  
  onMounted(() => {
    const timers = JSON.parse(localStorage.getItem('timers')) || []
    timer.value = timers.find(t => t.id === parseInt(route.params.id))
  })
  </script>
  