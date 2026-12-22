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

const { t } = useI18n()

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

useSeo({
  title: t('shows'),
})

const { start, finish } = useLoadingIndicator()

const { data, error, execute } = await useFetch('/api/shows/overview', {
  query: {
    page,
    search,
    directors,
    authors,
  },
})

usePageFetchError(error)

watch([search, directors, authors], async () => {
  if (page.value > 1) {
    await navigateTo({
      query: {
        page: 1,
      },

    }, {
      replace: true,
    })
  }
  start()
  await execute()
  finish()
})

watch(page, async () => {
  start()
  await execute()
  if (import.meta.client && title.value) {
    title.value.scrollIntoView({
      behavior: 'smooth',
    })
  }
  finish()
})
</script>

<template>
  <center-wrapper>
    <block-wrapper>
      <header>
        <h1 ref="title">
          {{ $t('shows') }}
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
