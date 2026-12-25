<script lang="ts" setup>
defineProps<{
  shows: ShowListItem[]
}>()
</script>

<template>
  <ul v-if="shows.length">
    <show-list-item
      v-for="show in shows"
      :key="show.id"
      v-bind="show"
    />
  </ul>
</template>

<style lang="css" scoped>
ul {
  padding-inline-start: 0;
  margin-block-end: var(--spacing-4);
  list-style: none outside;
}
</style>
