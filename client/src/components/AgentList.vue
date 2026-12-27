<script setup>
import { fullName, initials } from '../lib/format.js'

defineProps({ agents: { type: Array, required: true } })
defineEmits(['edit'])
</script>

<template>
  <ul class="divide-y divide-line border-y border-line">
    <li
      v-for="agent in agents"
      :key="agent.id"
      class="grid grid-cols-[4.5rem_1fr_auto] items-center gap-x-5 py-5 lg:grid-cols-[4.5rem_1.2fr_1.6fr_1.2fr_auto]"
    >
      <span class="plate aspect-[3/2] bg-enamel text-2xl" aria-hidden="true">{{ initials(agent) }}</span>
      <div>
        <p class="text-lg font-semibold leading-snug">{{ fullName(agent) }}</p>
        <p class="text-slate">{{ agent.propertyCount }} {{ agent.propertyCount === 1 ? 'property' : 'properties' }}</p>
      </div>
      <div class="col-span-2 col-start-2 row-start-2 min-w-0 lg:col-start-3 lg:row-start-1 lg:grid lg:grid-cols-[1.6fr_1.2fr] lg:gap-x-5">
        <a :href="`mailto:${agent.email}`" class="block break-words py-1 hover:underline">{{ agent.email }}</a>
        <a :href="`tel:${agent.mobileNumber.replace(/[^+\d]/g, '')}`" class="block py-1 hover:underline">{{ agent.mobileNumber }}</a>
      </div>
      <button
        type="button"
        class="button-quiet col-start-3 row-start-1 lg:col-start-5"
        :aria-label="`Edit ${fullName(agent)}`"
        @click="$emit('edit', agent)"
      >
        Edit
      </button>
    </li>
  </ul>
</template>
