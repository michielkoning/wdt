import type { NuxtError } from '#app'

export const usePageFetchError = (error: Ref<NuxtError | undefined>) => {
  if (error.value) {
    throw createError({
      status: error.value.status ?? 500,
      fatal: true,
    })
  }
}
