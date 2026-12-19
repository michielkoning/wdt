export default defineEventHandler(async (event) => {
  const data = await $fetch('/api/shows', {
    query: {
      upcoming: true,
      pageSize: 1,
    },
  })
  if (!data.items.length) {
    setResponseStatus(event, 204)
  }
  return data.items[0]
})
