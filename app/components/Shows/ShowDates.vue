<script lang="ts" setup>
defineProps<{
  dates: string[]
}>()
</script>

<template>
  <div v-if="dates.length">
    <div class="title">
      {{ $t('performanceDates') }}
    </div>
    <ul>
      <li
        v-for="date in dates"
        :key="date"
      >
        <icon
          name="solar:check-circle-linear"
          class="icon"
        />
        <nuxt-time
          class="date"
          :datetime="new Date(date)"
          year="numeric"
          month="long"
          day="numeric"
          hour="2-digit"
          minute="2-digit"
        />
      </li>
    </ul>
  </div>
</template>

<style lang="css" scoped>
ul {
  @mixin list-reset;

  margin-block-end: var(--spacing-4);
}

li {
  display: flex;
  gap: var(--spacing-1);
  align-items: start;
}

.icon {
  inline-size: 1em;
  translate: 0 0.25rem;
}

.title {
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-bold);
}
</style>
