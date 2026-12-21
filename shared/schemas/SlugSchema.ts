import { z } from 'zod'

export const SlugSchema = z.string().trim().min(1)
