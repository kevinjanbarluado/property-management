<script setup>
import { fullName, STATUSES } from '../lib/format.js'

defineProps({ agents: { type: Array, required: true } })
const property = defineModel({ type: Object, required: true })
const TYPES = ['House', 'Apartment', 'Condo', 'Townhouse']
</script>

<template>
  <label class="block font-semibold">
    Address
    <input v-model="property.address" class="field font-normal" required maxlength="120" autocomplete="off" aria-describedby="address-hint" />
    <span id="address-hint" class="mt-1 block font-normal text-slate">Start with the house number, such as 24 Mabini Street, Makati</span>
  </label>
  <div class="grid grid-cols-2 gap-4">
    <label class="block font-semibold">
      Type
      <select v-model="property.type" class="field font-normal">
        <option v-for="type in TYPES" :key="type">{{ type }}</option>
      </select>
    </label>
    <label class="block font-semibold">
      Status
      <select v-model="property.status" class="field font-normal">
        <option v-for="(status, value) in STATUSES" :key="value" :value="value">{{ status.label }}</option>
      </select>
    </label>
    <label class="block font-semibold">
      Bedrooms
      <input v-model.number="property.bedrooms" type="number" class="field font-normal" required min="0" max="50" />
    </label>
    <label class="block font-semibold">
      Bathrooms
      <input v-model.number="property.bathrooms" type="number" class="field font-normal" required min="0" max="50" step="0.5" />
    </label>
  </div>
  <label class="block font-semibold">
    Monthly rent in pesos
    <input v-model.number="property.rentAmount" type="number" class="field font-normal" required min="0" max="100000000" step="any" />
  </label>
  <label class="block font-semibold">
    Agent
    <select v-model="property.agentId" class="field font-normal" required>
      <option value="" disabled>Choose an agent</option>
      <option v-for="agent in agents" :key="agent.id" :value="agent.id">{{ fullName(agent) }}</option>
    </select>
    <span v-if="agents.length === 0" class="mt-1 block font-normal text-slate">Add an agent first, then come back to add this property.</span>
  </label>
</template>
