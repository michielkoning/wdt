<script lang="ts" setup>
import { CenterWrapper } from '@m11g/library'

const props = defineProps<{
  status?: number
}>()

setResponseStatus(props.status ?? 502)

const { t } = useI18n()
const title = computed(() => {
  if (props.status === 404) return t('detail.missing')
  if (props.status === 400) return t('detail.invalid')
  return t('detail.unavailable')
})

useSeoMeta({ title })
</script>

<template>
  <block-wrapper>
    <center-wrapper>
      <h1>{{ title }}</h1>
    </center-wrapper>
  </block-wrapper>
</template>
