import { z } from 'zod'

const showFormat = `Format each item in Markdown using its actual values. Prefer banner over image and omit the image line if neither exists.

### [title](link)

![banner.alt](banner.src)

Plain-text excerpt without HTML

📅 Formatted performance dates and times

When using the featured image, use ![image.alt](image.src). Use the title if the alt text is empty.`

export default () => {
  useAgentTool(defineAgentTool({
    name: 'get_upcoming_shows',
    description: `List all upcoming WDT Toneel productions, ordered by their next performance. Use this tool when someone asks what's playing, what's coming up or when they can attend a show. Display future performance dates only.
${showFormat}`,
    annotations: { readOnlyHint: true },
    execute: (query, { signal }) => $fetch('/api/shows/overview', {
      query: {
        ...query,
        upcoming: true,
      },
      signal,
    }),
  }))

  useAgentTool(defineAgentTool({
    name: 'get_shows',
    description: `Browse and search the complete WDT Toneel production archive, including past and upcoming shows. Filter by director or author. Use page and totalPages for pagination. Use get_upcoming_shows for upcoming performances only.
${showFormat}`,
    annotations: { readOnlyHint: true },
    input: z.strictObject({
      page: z.int().positive().optional().describe('Page number, starting at 1.'),
      search: z.string().optional().describe('Search text for productions.'),
      directors: z.array(z.int().positive()).optional().describe('Director IDs from get_directors.'),
      authors: z.array(z.int().positive()).optional().describe('Author IDs from get_authors.'),
    }),
    execute: (query, { signal }) => $fetch('/api/shows/overview', { query, signal }),
  }))

  useAgentTool(defineAgentTool({
    name: 'get_directors',
    description: 'List WDT Toneel directors. Match a director by name (title) and pass their ID (value) in the directors array of get_shows.',
    annotations: { readOnlyHint: true },
    execute: (_, { signal }) => $fetch('/api/taxonomy/overview', { query: { type: 'directors' }, signal }),
  }))

  useAgentTool(defineAgentTool({
    name: 'get_authors',
    description: 'List authors of WDT Toneel productions. Match an author by name (title) and pass their ID (value) in the authors array of get_shows.',
    annotations: { readOnlyHint: true },
    execute: (_, { signal }) => $fetch('/api/taxonomy/overview', { query: { type: 'authors' }, signal }),
  }))
}
