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
    description: `List all upcoming WDT Toneel shows in order of next performance, with future dates only.
${showFormat}`,
    annotations: { readOnlyHint: true },
    execute: (query, { signal }) => $fetch('/api/upcoming-shows', { query, signal }),
  }))

  useAgentTool(defineAgentTool({
    name: 'get_shows',
    description: `Browse or search all WDT Toneel shows, including past productions. Use page and totalPages for pagination.
${showFormat}`,
    annotations: { readOnlyHint: true },
    input: z.strictObject({
      page: z.int().positive().optional().describe('Page number, starting at 1.'),
      search: z.string().optional().describe('Search text for productions.'),
      directors: z.array(z.int().positive()).optional().describe('Director IDs to filter by.'),
      authors: z.array(z.int().positive()).optional().describe('Author IDs to filter by.'),
    }),
    execute: (query, { signal }) => $fetch('/api/shows', { query, signal }),
  }))
}
