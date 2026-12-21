<script lang="ts" setup>
import { AppButton, ClickableWrapper } from '@m11g/library'

const { data } = await useFetch('/api/shows/overview', {
  query: { upcoming: true, pageSize: 1 },
})

const show = computed(() => data.value?.items[0])
</script>

<template>
  <center-wrapper v-if="show">
    <block-wrapper>
      <h1>{{ $t('nextShow') }}</h1>
      <clickable-wrapper
        tag="div"
        :to="$localePath({
          name: 'show',
          params: {
            slug: show.slug,
          },
        })"
      >
        <div class="upcoming-show">
          <image-card
            v-if="show.image"
            :image="show.image"
            :banner="show.banner"
            sizes="(min-width: 768px) min(365px, calc(33vw - 15px)), calc(100vw - 35px)"
          />

          <div>
            <h2>
              <nuxt-link-locale
                :to="{
                  name: 'show',
                  params: {
                    slug: show.slug,
                  },
                }"
              >
                {{ show.title }}
              </nuxt-link-locale>
            </h2>
            <p>
              {{ show.excerpt }}
            </p>
            <app-button
              :to="$localeRoute({
                name: 'show',
                params: {
                  slug: show.slug,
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
