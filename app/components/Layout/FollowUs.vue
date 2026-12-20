<script setup lang="ts">
const { social } = useAppConfig()
</script>

<template>
  <div class="follow-us">
    <div class="text">
      {{ $t('followUsOnSocialMedia') }}
    </div>
    <nuxt-link
      :to="social.instagram"
      external
      :aria-label="$t('wdtOnInstagram')"
    >
      <icon
        class="icon"
        name="streamline-logos:instagram-logo-1"
      />
    </nuxt-link>
    <nuxt-link
      :aria-label="$t('wdtOnFacebook')"
      :to="social.facebook"
      external
    >
      <icon
        class="icon"
        name="streamline-logos:facebook-logo-2"
      />
    </nuxt-link>
  </div>
</template>

<style lang="css" scoped>
.follow-us {
  display: flex;
  gap: var(--spacing-2);
}

a {
  color: var(--landmark-fg);
}

svg {
  inline-size: 1em;
  block-size: 1em;
  aspect-ratio: 1;
  margin-block-start: var(--spacing-1);
  font-size: 2em;
}

.text {
  order: 1;
  max-inline-size: 12em;
}
</style>
