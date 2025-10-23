<template>
    <div class="container mt-5">
      <h2>Countdown Timer</h2>
  
      <!-- Timer Form -->
      <div class="card p-3 mb-4">
        <h4>Set Timer</h4>
        <form @submit.prevent="startTimer">
          <div class="form-row">
            <div class="col">
              <label for="hours">Hours</label>
              <input v-model="timer.hours" type="number" id="hours" class="form-control" placeholder="0" min="0" />
            </div>
            <div class="col">
              <label for="minutes">Minutes</label>
              <input v-model="timer.minutes" type="number" id="minutes" class="form-control" placeholder="0" min="0" />
            </div>
            <div class="col">
              <label for="seconds">Seconds</label>
              <input v-model="timer.seconds" type="number" id="seconds" class="form-control" placeholder="0" min="0" />
            </div>
          </div>
          <button type="submit" class="btn btn-primary mt-3">Start Timer</button>
        </form>
      </div>
  
      <!-- Timer Display -->
      <div v-if="isRunning" class="card p-3">
        <h4>Timer</h4>
        <div :class="timerClass">
          <span>{{ displayTime.hours }}:</span>
          <span>{{ displayTime.minutes }}:</span>
          <span>{{ displayTime.seconds }}</span>
        </div>
        <button @click="pauseTimer" class="btn btn-warning mt-3">Pause</button>
        <button @click="resetTimer" class="btn btn-danger mt-3">Reset</button>
      </div>
  
      <!-- CRUD Timer List -->
      <h4 class="mt-5">Saved Timers</h4>
      <ul>
        <li v-for="(item, index) in timers" :key="item.id">
          <router-link :to="'/timer/' + item.id">{{ item.name }}</router-link>
          <button @click="deleteTimer(item.id)" class="btn btn-danger btn-sm ml-2">Delete</button>
        </li>
      </ul>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  
  // Timer data
  const timer = ref({
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  
  const isRunning = ref(false)
  const timers = ref([])  // Store the list of timers
  
  let intervalId = null
  
  // Start Timer
  const startTimer = () => {
    if (intervalId) clearInterval(intervalId)
    isRunning.value = true
    intervalId = setInterval(updateTimer, 1000)
    saveTimerState()
  }
  
  // Update Timer every second
  const updateTimer = () => {
    if (timer.value.seconds > 0) {
      timer.value.seconds--
    } else if (timer.value.minutes > 0) {
      timer.value.minutes--
      timer.value.seconds = 59
    } else if (timer.value.hours > 0) {
      timer.value.hours--
      timer.value.minutes = 59
      timer.value.seconds = 59
    } else {
      clearInterval(intervalId)
      alert("Time's up!")
    }
  }
  
  // Pause Timer
  const pauseTimer = () => {
    clearInterval(intervalId)
    isRunning.value = false
  }
  
  // Reset Timer
  const resetTimer = () => {
    clearInterval(intervalId)
    isRunning.value = false
    timer.value = { hours: 0, minutes: 0, seconds: 0 }
  }
  
  // Display time formatting
  const displayTime = computed(() => {
    const h = timer.value.hours.toString().padStart(2, '0')
    const m = timer.value.minutes.toString().padStart(2, '0')
    const s = timer.value.seconds.toString().padStart(2, '0')
    return { hours: h, minutes: m, seconds: s }
  })
  
  // Class Binding for Timer
  const timerClass = computed(() => {
    return {
      'text-success': timer.value.hours === 0 && timer.value.minutes === 0 && timer.value.seconds === 0,
      'text-warning': timer.value.hours > 0 || timer.value.minutes > 0 || timer.value.seconds > 0
    }
  })
  
  // CRUD Operations: Save and Delete Timers
  const saveTimerState = () => {
    const newTimer = {
      id: Date.now(),
      name: `Timer ${timers.value.length + 1}`,
      hours: timer.value.hours,
      minutes: timer.value.minutes,
      seconds: timer.value.seconds
    }
    timers.value.push(newTimer)
    localStorage.setItem('timers', JSON.stringify(timers.value))
  }
  
  const deleteTimer = (id) => {
    timers.value = timers.value.filter(timer => timer.id !== id)
    localStorage.setItem('timers', JSON.stringify(timers.value))
  }
  
  // Load timers from localStorage
  onMounted(() => {
    const storedTimers = JSON.parse(localStorage.getItem('timers'))
    if (storedTimers) timers.value = storedTimers
  })
  </script>
  
  <style scoped>
  .timer-display {
    font-size: 3rem;
    font-weight: bold;
  }
  
  .card {
    background-color: #f9f9f9;
  }
  
  button {
    margin-right: 10px;
  }
  </style>
  