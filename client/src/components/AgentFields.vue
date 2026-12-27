<script setup>
const agent = defineModel({ type: Object, required: true })
</script>

<template>
  <label class="block font-semibold">
    First name
    <input v-model="agent.firstName" class="field font-normal" required maxlength="50" autocomplete="off" />
  </label>
  <label class="block font-semibold">
    Last name
    <input v-model="agent.lastName" class="field font-normal" required maxlength="50" autocomplete="off" />
  </label>
  <label class="block font-semibold">
    Email
    <input v-model="agent.email" type="email" class="field font-normal" required maxlength="100" autocomplete="off" />
  </label>
  <label class="block font-semibold">
    Mobile number
    <input v-model="agent.mobileNumber" type="tel" class="field font-normal" required maxlength="20" autocomplete="off" aria-describedby="mobile-hint" />
    <span id="mobile-hint" class="mt-1 block font-normal text-slate">At least 10 digits, such as +63 917 555 0101</span>
  </label>
</template>
