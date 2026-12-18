<script lang="ts" setup>
import { AppPagination, CenterWrapper } from '@m11g/library'

import z from 'zod'

definePageMeta({
  name: 'shows',
  i18n: {
    paths: {
      nl: '/voorstellingen',
    },
  },
})

const { defineField } = useForm({
  name: 'filters',
  validationSchema: toTypedSchema(z.object({
    search: z.string(),
    directors: z.number(),
    authors: z.number(),
  })),
  initialValues: {
    search: '',
    directors: 0,
    authors: 0,
  },
})

const [search] = defineField('search')
const [directors] = defineField('directors')
const [authors] = defineField('authors')

const route = useRoute()

const title = useTemplateRef('title')

const page = computed(() => route.query.page ? Number(route.query.page) : 1)

useSeoMeta({
  title: () => 'Voorstellingen',
  ogTitle: () => 'Voorstellingen',
})
const { start, finish } = useLoadingIndicator()

const keyword = ref(search.value)

watch(search, (value, _, onCleanup) => {
  const timer = setTimeout(() => {
    keyword.value = value
  }, 300)
  onCleanup(() => clearTimeout(timer))
})

const filters = computed(() => ({
  search: keyword.value,
  directors: directors.value,
  authors: authors.value,
}))

// Apply the new filters and the page reset in a single request.
const query = shallowRef({ page: page.value, ...filters.value })
const { data, status } = await useFetch('/api/shows', { query })

watch([page, filters], async ([currentPage, currentFilters], [previousPage, previousFilters]) => {
  if (currentFilters !== previousFilters && currentPage > 1) {
    await navigateTo({ query: { ...route.query, page: 1 } }, { replace: true })
    return
  }

  query.value = { page: currentPage, ...currentFilters }
  if (currentPage !== previousPage) {
    title.value?.scrollIntoView({ behavior: 'smooth' })
  }
})

watch(status, (value) => {
  if (value === 'pending') start()
  else finish()
})
</script>

<template>
  <center-wrapper>
    <block-wrapper>
      <header>
        <h1 ref="title">
          Voorstellingen
        </h1>
        <shows-filter />
      </header>
      <div v-if="data">
        <show-list
          v-if="data.items.length"
          :shows="data.items"
        />
        <app-pagination :total-pages="data.totalPages" />
      </div>
    </block-wrapper>
  </center-wrapper>
</template>

<style lang="css" scoped>
header {
  view-transition-name: header;
}
</style>
