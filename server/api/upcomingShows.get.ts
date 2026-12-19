export default defineEventHandler(async () => {
  return await $fetch('/api/shows', {
    query: {
      upcoming: true,
    },
  })
})
