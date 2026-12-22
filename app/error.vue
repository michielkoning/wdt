<script setup lang="ts">
import { CenterWrapper } from '@m11g/library'
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const { t } = useI18n()

const title = computed(() => {
  const status = props.error.status ?? props.error.statusCode
  return status === 404 ? t('pageNotFound') : t('pageLoadError')
})

useSeoMeta({
  title,
  robots: 'noindex',
})
</script>

<template>
  <main>
    <block-wrapper>
      <center-wrapper>
        <h1>{{ title }}</h1>
        <a
          href="/"
          @click.prevent="clearError({ redirect: '/' })"
        >
          {{ $t('goToHomepage') }}
        </a>
        <dev-only>
          <pre>{{ error }}</pre>
        </dev-only>
      </center-wrapper>
    </block-wrapper>
  </main>
</template>
