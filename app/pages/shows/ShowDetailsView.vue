<script lang="ts" setup>
import { AppButton, AppDialog, CenterWrapper } from '@m11g/library'
import { SlugSchema } from '~~/shared/schemas/SlugSchema'

definePageMeta({
  name: 'show',
  validate: route => SlugSchema.safeParse(route.params.slug).success,
  i18n: {
    paths: {
      nl: '/voorstellingen/[slug]',
    },
  },
})

const route = useRoute()

const { data, error } = await useFetch('/api/shows/details', {
  query: {
    slug: route.params.slug,
  },
})

usePageFetchError(error)

const directors = computed(() => {
  if (!data.value) {
    return []
  }
  return data.value.directors.map(item => item.title)
})

const authors = computed(() => {
  if (!data.value) {
    return []
  }
  return data.value.authors.map(item => item.title)
})

useSeoMeta({
  title: () => data.value?.title,
  ogTitle: () => data.value?.title,
})

const imageViewTransitioName = computed(() => {
  if (data.value?.image) {
    return `image-${data.value.image.id}`
  }
  return 'none'
})

useSeo({
  title: data.value?.title,
  description: data.value?.excerpt,
  image: data.value?.image,
  publishedAt: data.value?.publishedAt,
  modifiedAt: data.value?.modifiedAt,
})
</script>

<template>
  <div v-if="data">
    <block-wrapper>
      <center-wrapper>
        <h1>{{ data.title }}</h1>
        <div
          class="show"
        >
          <div
            v-if="data.image"
          >
            <image-card
              v-if="data.image"
              class="image"
              :image="data.image"
              :banner="data.banner"
              sizes="(min-width: 768px) min(365px, calc(33vw - 15px)), calc(100vw - 35px)"
            />
          </div>
          <div
            class="meta"
          >
            <p>
              {{ data.excerpt }}
            </p>
            <dl>
              <template v-if="directors.length">
                <dt>{{ $t('directors', directors.length) }}</dt>
                <dd>{{ directors.join(', ') }}</dd>
              </template>

              <template v-if="authors.length">
                <dt>{{ $t('authors', authors.length) }}</dt>
                <dd>{{ authors.join(', ') }}</dd>
              </template>
            </dl>

            <show-dates
              v-if="data.dates.length"
              :dates="data.dates"
            />
            <app-button
              v-if="data.ticketsUrl"
              :title="$t('buyTickets')"
              class="btn"
              commandfor="tickets"
              command="show-modal"
            />
          </div>
        </div>

        <div
          class="text"
          v-html="data.content"
        />

        <acts-list
          v-if="data.acts.length"
          :acts="data.acts"
        />
      </center-wrapper>
    </block-wrapper>
    <div class="secondary">
      <div class="block-gallery">
        <div class="block-gallery-content">
          <center-wrapper>
            <app-gallery
              v-if="data.gallery.length"
              class="gallery"
              :title="data.title"
              :images="data.gallery"
            />
          </center-wrapper>
        </div>
      </div>
      <center-wrapper>
        <comments-list
          :id="data.id"
          :title="data.title"
          :comments="data.comments"
        />
      </center-wrapper>
      <app-dialog
        v-if="data.ticketsUrl"
        id="tickets"
        :title="$t('ticketsForShow', { title: data.title })"
      >
        <iframe
          :title="$t('ticketShopName')"
          :src="data.ticketsUrl"
          width="100%"
          height="1400"
          loading="lazy"
          frameborder="0"
        />
      </app-dialog>
    </div>
  </div>
</template>

<style lang="css" scoped>
.show {
  display: grid;
  gap: var(--spacing-4);
  margin-block-end: var(--spacing-8);

  @media (--md) {
    grid-template-columns: 1fr 2fr;
  }

  @media (--lg) {
    margin-block-end: var(--spacing-8);
  }
}

h1 {
  view-transition-name: title;
}

.meta {
  view-transition-name: meta;
}

.text {
  view-transition-name: text;
}

.secondary {
  view-transition-name: secondary;
}

.btn {
  margin-block-start: auto;
}

.block-gallery {
  background-color: var(--color-black);
}

.block-gallery-content {
  animation: gallery-in-view linear forwards;
  animation-timeline: view();
  animation-range: 0 36%;
}

@keyframes gallery-in-view {
  from {
    opacity: 0;
    scale: 0.9;
  }
}

dt {
  font-family: var(--font-family-heading);
}

.image {
  view-transition-name: v-bind(imageViewTransitioName);
  view-transition-class: image;
}
</style>
