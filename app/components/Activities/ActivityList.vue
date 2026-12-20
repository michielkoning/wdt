<script lang="ts" setup>
// const { data } = await useFetch('/api/activities')

import { CenterWrapper } from '@m11g/library'

const { t } = useI18n()

const data: Activity[] = [{
  date: '2026-11-12',
  title: t('activities.meeting'),
  id: 0,
  slug: '/',
  type: 'post',
}, {
  date: '2026-12-10',
  title: t('activities.presentation'),
  id: 2,
  slug: '/',
  type: 'show',
}, {
  date: '2026-12-10',
  title: t('activities.shortShow'),
  id: 4,
  slug: '/',
  type: 'show',
}, {
  date: '2026-12-11',
  title: t('activities.shortShow'),
  id: 5,
  slug: '/',
  type: 'show',
}]
</script>

<template>
  <block-wrapper
    v-if="data"
    class="wrapper"
  >
    <center-wrapper>
      <h1>{{ $t('activities.title') }}</h1>
      <ul v-if="data.length">
        <li
          v-for="item in data"
          :key="item.date"
        >
          <nuxt-time
            class="date"
            :datetime="new Date(item.date)"
            year="numeric"
            month="long"
            day="numeric"
          />
          <div class="title">
            {{ item.title }}
          </div>
          <div class="location">
            {{ $t('activities.location') }}
          </div>
          <div
            v-if="item.type === 'post'"
            class="members-only"
          >
            {{ $t('activities.membersOnly') }}
          </div>
        </li>
      </ul>
      <p v-else>
        {{ $t('activities.empty') }}
      </p>
    </center-wrapper>
  </block-wrapper>
</template>

<style lang="css" scoped>
ul {
  @mixin list-reset;

  border-block: 1px solid var(--color-black);
}

li {
  display: grid;
  padding: var(--spacing-2) var(--spacing-2);

  @media (--md) {
    grid-template-columns: 5fr 3fr 3fr;
    gap: var(--spacing-2);
  }

  @media (--lg) {
    grid-template-columns: 3fr 5fr 3fr 2fr;
  }

  &:nth-child(even) {
    background-color: var(--color-subtle);
  }

  &:nth-child(odd):last-child {
    border-block-end: 2px solid var(--color-subtle);
  }
}

.date {
  @media (--md) {
    grid-column: span 3;
  }

  @media (--lg) {
    grid-column: span 1;
  }
}
</style>
