<script setup>
import { computed, onMounted, ref } from 'vue'
import { DOCS_URL } from './api/client.js'
import AgentList from './components/AgentList.vue'
import EditPanel from './components/EditPanel.vue'
import PropertyWall from './components/PropertyWall.vue'
import { useDirectory } from './composables/useDirectory.js'

const { query, loading, loadError, agents, properties, allAgents, load, save, remove } = useDirectory()

const BLANK = {
  properties: { address: '', type: 'House', status: 'vacant', bedrooms: 1, bathrooms: 1, rentAmount: '', agentId: '' },
  agents: { firstName: '', lastName: '', email: '', mobileNumber: '' },
}

const tab = ref('properties')
const editing = ref(null)
const notice = ref('')
let noticeTimer

const tabs = computed(() => [
  { id: 'properties', label: 'Properties', count: properties.value.length },
  { id: 'agents', label: 'Agents', count: agents.value.length },
])
const shown = computed(() => (tab.value === 'agents' ? agents.value : properties.value))
const otherTab = computed(() => tabs.value.find(({ id }) => id !== tab.value))

const announce = (message) => {
  notice.value = message
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => (notice.value = ''), 4000)
}

onMounted(load)
</script>

<template>
  <div class="mx-auto max-w-6xl px-5 pb-24 pt-6 sm:px-8 sm:pt-10">
    <header class="flex items-center justify-between gap-4">
      <h1 class="plate-title">Property management</h1>
      <a :href="DOCS_URL" class="py-2 font-semibold underline underline-offset-4 hover:text-enamel">API docs</a>
    </header>

    <main class="mt-8 sm:mt-10">
      <div class="flex flex-col gap-3 sm:flex-row">
        <input
          v-model="query"
          type="search"
          aria-label="Search properties and agents"
          placeholder="Search address, agent or status"
          class="min-h-14 w-full rounded border-2 border-enamel bg-white px-4 text-lg placeholder:text-slate"
        />
        <button type="button" class="button-main min-h-14 shrink-0 text-lg" @click="editing = BLANK[tab]">
          {{ tab === 'agents' ? 'Add agent' : 'Add property' }}
        </button>
      </div>

      <nav class="mt-7 flex gap-7" aria-label="Lists">
        <button
          v-for="{ id, label, count } in tabs"
          :key="id"
          type="button"
          class="min-h-11 border-b-4 text-xl font-semibold"
          :class="tab === id ? 'border-enamel' : 'border-transparent text-slate hover:text-ink'"
          :aria-current="tab === id ? 'page' : undefined"
          @click="tab = id"
        >
          {{ label }} <span class="font-normal tabular-nums">{{ count }}</span>
        </button>
      </nav>

      <section class="mt-7" :aria-busy="loading">
        <p v-if="loading" class="text-lg text-slate">Loading…</p>

        <div v-else-if="loadError" role="alert">
          <p class="text-lg font-semibold">{{ loadError }}</p>
          <button type="button" class="button-quiet mt-4" @click="load">Try again</button>
        </div>

        <div v-else-if="shown.length === 0 && query.trim()">
          <p class="text-lg font-semibold">No {{ tab }} match “{{ query.trim() }}”.</p>
          <button v-if="otherTab.count" type="button" class="button-quiet mt-4 mr-3" @click="tab = otherTab.id">
            See {{ otherTab.count }} in {{ otherTab.label.toLowerCase() }}
          </button>
          <button type="button" class="button-quiet mt-4" @click="query = ''">Clear search</button>
        </div>

        <p v-else-if="shown.length === 0" class="text-lg">
          {{ tab === 'agents' ? 'No agents yet. Add the first one to get started.' : 'No properties yet. Add the first one to get started.' }}
        </p>

        <AgentList v-else-if="tab === 'agents'" :agents="agents" @edit="editing = $event" />
        <PropertyWall v-else :properties="properties" @edit="editing = $event" />
      </section>
    </main>

    <EditPanel
      v-if="editing"
      :kind="tab"
      :item="editing"
      :agents="allAgents"
      :save="save"
      :remove="remove"
      @done="announce"
      @close="editing = null"
    />

    <p role="status" class="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center">
      <span v-if="notice" class="rounded bg-ink px-5 py-3 font-semibold text-white">{{ notice }}</span>
    </p>
  </div>
</template>

<style scoped>
.plate-title {
  @apply rounded-md bg-enamel px-4 py-2.5 font-plate text-2xl font-semibold leading-none text-white sm:text-3xl;
  box-shadow: inset 0 0 0 3px theme('colors.enamel.DEFAULT'), inset 0 0 0 5px #fff, 0 2px 0 rgb(19 32 58 / 0.28);
}
</style>
