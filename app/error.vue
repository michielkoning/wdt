<script setup lang="ts">
import { CenterWrapper } from '@m11g/library'
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const { t } = useI18n()

const status = computed(() => props.error.status ?? props.error.statusCode ?? 500)
const title = computed(() => status.value === 404 ? t('pageNotFound') : t('pageLoadError'))

useSeoMeta({
  title,
  robots: 'noindex',
})
</script>

<template>
  <main>
    <block-wrapper>
      <center-wrapper>
        <h1>{{ status }} – {{ title }}</h1>
        <a
          href="/"
          @click.prevent="clearError({ redirect: '/' })"
        >
          {{ $t('goToHomepage') }}
        </a>
      </center-wrapper>
    </block-wrapper>
  </main>
</template>
