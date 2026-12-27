import { computed, ref } from 'vue'
import api, { explain } from '../api/client.js'
import { fullName, STATUSES } from '../lib/format.js'
import { matches } from '../lib/search.js'

/** All agents and properties, the search over them, and the calls that change them. */
export function useDirectory() {
  const lists = { agents: ref([]), properties: ref([]) }
  const query = ref('')
  const loading = ref(true)
  const loadError = ref('')

  const load = async () => {
    loading.value = true
    loadError.value = ''
    try {
      const [agents, properties] = await Promise.all([api.get('/agents'), api.get('/properties')])
      lists.agents.value = agents.data
      lists.properties.value = properties.data
    } catch (error) {
      loadError.value = explain(error)
    } finally {
      loading.value = false
    }
  }

  // Both return an error message, or an empty string when it worked
  const save = async (kind, { id, ...data }) => {
    const list = lists[kind]
    try {
      if (id) {
        const { data: saved } = await api.put(`/${kind}/${id}`, data)
        list.value = list.value.map((item) => (item.id === id ? saved : item))
      } else {
        const { data: saved } = await api.post(`/${kind}`, data)
        list.value = [saved, ...list.value]
      }
      return ''
    } catch (error) {
      return explain(error)
    }
  }

  const remove = async (kind, id) => {
    try {
      await api.delete(`/${kind}/${id}`)
      lists[kind].value = lists[kind].value.filter((item) => item.id !== id)
      return ''
    } catch (error) {
      return explain(error)
    }
  }

  const properties = computed(() => {
    const agentsById = new Map(lists.agents.value.map((agent) => [agent.id, agent]))
    return lists.properties.value
      .map((property) => ({ ...property, agent: agentsById.get(property.agentId) }))
      .filter((property) =>
        matches(query.value, [property.address, property.type, STATUSES[property.status].label, fullName(property.agent)]),
      )
  })

  const agents = computed(() =>
    lists.agents.value
      .map((agent) => ({
        ...agent,
        propertyCount: lists.properties.value.filter((property) => property.agentId === agent.id).length,
      }))
      .filter((agent) => matches(query.value, [fullName(agent), agent.email, agent.mobileNumber])),
  )

  return { query, loading, loadError, agents, properties, allAgents: lists.agents, load, save, remove }
}
