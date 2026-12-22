<script lang="ts" setup>
import { AppForm, FormFieldset, TextField, TextareaField } from '@m11g/library'

import z from 'zod'

const props = defineProps<{
  id: number
}>()

const { t } = useI18n()

const { values, handleSubmit, errors } = useForm({
  name: 'add-comment',
  validationSchema: toTypedSchema(
    z.object({
      name: z.string().min(1, { error: t('requiredField') }).default(''),
      email: z.email({ error: t('invalidEmailAddress') }).default(''),
      comment: z.string().min(1, { error: t('requiredField') }).default(''),
    }),
  ),
})

const { start, finish } = useLoadingIndicator()

const { execute, status } = await useFetch('/api/comments/add', {
  method: 'POST',
  immediate: false,
  watch: false,
  onRequest: start,
  onResponse: finish,
  body: {
    ...values,
    id: props.id,
  },
})

const onSubmit = handleSubmit(async () => {
  await execute()
})
</script>

<template>
  <app-form
    :errors
    :success-text="$t('formSubmitted')"
    :button-title="$t('postComment')"
    toolname="add_show_comment"
    tooldescription="Post a comment on the show on this page. Enter your name, email address, and comment."
    method="POST"
    :status
    @submit-form="onSubmit"
  >
    <form-fieldset
      :title="$t('leaveAComment')"
      class="fieldset"
      :columns="2"
    >
      <div class="name">
        <text-field
          autocomplete="name"
          name="name"
          toolparamdescription="The name of the person posting the comment."
          :title="$t('name')"
        />
      </div>
      <div class="email">
        <text-field
          name="email"
          type="email"
          autocomplete="email"
          toolparamdescription="The email address of the person posting the comment."
          :title="$t('emailAddress')"
        />
      </div>
      <div class="comment">
        <textarea-field
          name="comment"
          type="comment"
          rows="4"
          toolparamdescription="The text of the comment about the show."
          :title="$t('comment')"
        />
      </div>
    </form-fieldset>
  </app-form>
</template>

<style lang="css" scoped>
.comment {
  grid-column: span 2;
}
</style>
