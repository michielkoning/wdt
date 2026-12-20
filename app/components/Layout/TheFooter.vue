<script lang="ts" setup>
import { CenterWrapper, AppButton } from '@m11g/library'

const { t } = useI18n()

const { email } = useAppConfig()
const subject = encodeURI(t('newsletterSignupSubject'))
const body = encodeURI(t('newsletterSignupBody'))
</script>

<template>
  <footer>
    <center-wrapper>
      <ol>
        <li>
          <h2>{{ $t('stayInformed') }}</h2>
          <div>
            <app-button
              :title="$t('subscribeToOurNewsletter')"
              theme="secondary"
              :href="`mailto:${email}?body=${body}&subject=${subject}`"
              :external="true"
              class="btn"
            />
          </div>
        </li>
        <li>
          <h2>{{ $t('performWithWdt') }}</h2>
          <div>
            <app-button
              :title="$t('learnMoreAboutWdt')"
              theme="secondary"
              to="/over-wdt"
              class="btn"
            />
          </div>
        </li>
        <li>
          <follow-us />
        </li>
        <li>
          {{ $t('contact') }}<br>
          <a
            :href="`mailto:${email}`"
            class="link"
          >{{ email }}</a>

          {{ $t('forMembers') }}<br>
          <a
            :href="`mailto:${email}`"
            class="link"
          >{{ $t('membersPage') }}</a>
        </li>
      </ol>
    </center-wrapper>
  </footer>
</template>

<style lang="css" scoped>
footer {
  padding-block: var(--spacing-8) var(--spacing-16);
  font-family: var(--font-family-heading);
  color: var(--color-white);
  background: var(--color-black);
}

.link {
  display: block;
  margin-block-end: var(--spacing-4);
  color: currentcolor;
}

.btn {
  inline-size: auto;
  margin-block-end: var(--spacing-3);
}

ol {
  @mixin list-reset;

  display: grid;
  gap: var(--spacing-8) var(--spacing-4);
  justify-content: space-between;
  margin: 0;

  @media (--md) {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
