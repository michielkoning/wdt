<script lang="ts" setup>
defineProps<{
  acts: Act[]
}>()
</script>

<template>
  <div>
    <h2>{{ $t('shows.acts') }}</h2>
    <ul>
      <li
        v-for="act in acts"
        :key="act.title"
      >
        <h3>{{ act.title }}</h3>
        <p>{{ act.content }}</p>
      </li>
    </ul>
  </div>
</template>

<style lang="css" scoped>
ul {
  padding-inline-start: 0;
  margin-block-end: var(--spacing-4);
  list-style: none outside;
}
</style>
