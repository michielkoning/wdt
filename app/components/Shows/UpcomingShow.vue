<script lang="ts" setup>
import { AppButton, ClickableWrapper } from '@m11g/library'

const { data } = await useFetch('/api/upcomingShow')
</script>

<template>
  <center-wrapper v-if="data">
    <block-wrapper>
      <h1>{{ $t('shows.upcoming') }}</h1>
      <clickable-wrapper
        tag="div"
        :to="$localePath({
          name: 'show',
          params: {
            slug: data.slug,
          },
        })"
      >
        <div class="upcoming-show">
          <image-card
            v-if="data.image"
            :image="data.image"
            :banner="data.banner"
            sizes="(min-width: 768px) min(365px, calc(33vw - 15px)), calc(100vw - 35px)"
          />

          <div>
            <h2>
              <nuxt-link-locale
                :to="{
                  name: 'show',
                  params: {
                    slug: data.slug,
                  },
                }"
              >
                {{ data.title }}
              </nuxt-link-locale>
            </h2>
            <div v-html="data.excerpt" />
            <app-button
              :to="$localeRoute({
                name: 'show',
                params: {
                  slug: data.slug,
                },
              })"
              :title="$t('readMore')"
            />
          </div>
        </div>
      </clickable-wrapper>
    </block-wrapper>
  </center-wrapper>
</template>

<style lang="css" scoped>
.upcoming-show {
  display: grid;
  gap: var(--spacing-4);

  @media (--md) {
    grid-template-columns: 1fr 2fr;
  }
}

a {
  text-decoration: none;
}
</style>
