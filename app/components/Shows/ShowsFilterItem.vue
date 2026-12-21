<script lang="ts" setup>
import { SelectField } from '@m11g/library'

const props = defineProps<{
  type: 'directors' | 'authors'
}>()

const { data } = await useFetch('/api/taxonomy/overview', {
  query: {
    type: toRef(props, 'type'),
  },
})

const baseOption = {
  title: '',
  value: 0,
}

const toolParamDescriptions = {
  directors: 'Select a director to show only productions they directed.',
  authors: 'Select an author to show only productions credited to them.',
}
</script>

<template>
  <select-field
    v-if="data"
    :title="$t(type)"
    :name="type"
    :toolparamdescription="toolParamDescriptions[type]"
    :options="[baseOption, ...data]"
  />
</template>
