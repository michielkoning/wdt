export default defineCachedEventHandler(async () => {
  // const upcomingActivitiesResponse = async () => await $fetch('/api/upcomingActivities')
  // const upcomingShowsResponse = async () => await $fetch('/api/upcomingShows')

  // const [upcomingShows, upcomingActivities] = await Promise.all([upcomingActivitiesResponse(), upcomingShowsResponse()])
  // // const activities = [...upcomingShows, ...upcomingActivities]
  // const activities = async () => await $fetch('/api/upcomingShows')
  // return activities.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  return []
}, {
  maxAge: 60 * 60,
  staleMaxAge: 60 * 60 * 24,
})
