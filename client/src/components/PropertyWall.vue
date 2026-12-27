<script setup>
import { describeHome, fullName, peso, splitAddress, STATUSES } from '../lib/format.js'

defineProps({ properties: { type: Array, required: true } })
defineEmits(['edit'])

// Longer numbers get smaller type so they always fit the plate
const numberSize = (number) => ({ fontSize: `${Math.min(56, 130 / number.length)}cqw` })
</script>

<template>
  <ul class="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4">
    <li v-for="property in properties" :key="property.id">
      <button type="button" class="group block w-full rounded-md text-left" @click="$emit('edit', property)">
        <span class="plate plate-screws aspect-[3/2]" :class="STATUSES[property.status].plate">
          <span v-if="splitAddress(property.address).number" :style="numberSize(splitAddress(property.address).number)">
            {{ splitAddress(property.address).number }}
          </span>
          <svg v-else viewBox="0 0 24 24" class="h-2/5" fill="currentColor" role="img" aria-label="No house number">
            <path d="M12 3 2 12h3v9h5v-6h4v6h5v-9h3z" />
          </svg>
        </span>
        <span class="mt-3 block text-lg font-semibold leading-snug group-hover:underline">
          {{ splitAddress(property.address).street }}
        </span>
        <span class="block text-slate">{{ splitAddress(property.address).city }}</span>
        <span class="mt-2 block font-semibold">{{ peso(property.rentAmount) }} a month</span>
        <span class="block text-slate">{{ describeHome(property) }}</span>
        <span class="block text-slate">{{ STATUSES[property.status].label }}, with {{ fullName(property.agent) }}</span>
      </button>
    </li>
  </ul>
</template>
