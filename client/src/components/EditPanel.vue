<script setup>
import { onMounted, reactive, ref } from 'vue'
import AgentFields from './AgentFields.vue'
import PropertyFields from './PropertyFields.vue'

const props = defineProps({
  kind: { type: String, required: true },
  item: { type: Object, required: true },
  agents: { type: Array, required: true },
  save: { type: Function, required: true },
  remove: { type: Function, required: true },
})
const emit = defineEmits(['close', 'done'])

const noun = props.kind === 'agents' ? 'agent' : 'property'
const title = noun[0].toUpperCase() + noun.slice(1)
const form = reactive({ ...props.item })
const dialog = ref(null)
const busy = ref(false)
const confirming = ref(false)
const error = ref('')

onMounted(() => dialog.value.showModal())

const run = async (action, message) => {
  busy.value = true
  error.value = await action()
  busy.value = false
  if (error.value) return
  emit('done', message)
  dialog.value.close()
}

const submit = () => run(() => props.save(props.kind, form), `${title} ${form.id ? 'saved' : 'added'}`)
const confirmDelete = () => run(() => props.remove(props.kind, form.id), `${title} deleted`)
</script>

<template>
  <dialog ref="dialog" class="panel" aria-labelledby="panel-title" @close="emit('close')" @mousedown.self="dialog.close()">
    <form class="flex min-h-full flex-col p-6 sm:p-8" @submit.prevent="submit">
      <div class="flex items-center justify-between gap-4">
        <h2 id="panel-title" class="text-2xl font-semibold">{{ form.id ? 'Edit' : 'Add' }} {{ noun }}</h2>
        <button type="button" class="button-quiet" @click="dialog.close()">Close</button>
      </div>

      <div class="mt-6 space-y-5">
        <AgentFields v-if="kind === 'agents'" v-model="form" />
        <PropertyFields v-else v-model="form" :agents="agents" />
      </div>

      <p v-if="error" role="alert" class="mt-6 rounded border-2 border-repair px-4 py-3 font-semibold text-repair">{{ error }}</p>

      <div class="mt-8 flex flex-wrap items-center gap-3">
        <template v-if="confirming">
          <p class="w-full font-semibold">Delete this {{ noun }}? This can't be undone.</p>
          <button type="button" class="button bg-repair text-white" :disabled="busy" @click="confirmDelete">Delete {{ noun }}</button>
          <button type="button" class="button-quiet" @click="confirming = false">Keep {{ noun }}</button>
        </template>
        <template v-else>
          <button type="submit" class="button-main" :disabled="busy">{{ form.id ? 'Save changes' : `Add ${noun}` }}</button>
          <button v-if="form.id" type="button" class="button text-repair hover:underline" @click="confirming = true">
            Delete {{ noun }}
          </button>
        </template>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
.panel {
  @apply m-0 ml-auto h-dvh max-h-none w-full max-w-md overflow-y-auto bg-white p-0 text-ink;
}

.panel::backdrop {
  background: rgb(19 32 58 / 0.5);
}

@media (prefers-reduced-motion: no-preference) {
  .panel[open] {
    animation: slide-in 200ms ease-out;
  }
}

@keyframes slide-in {
  from {
    transform: translateX(100%);
  }
}
</style>
