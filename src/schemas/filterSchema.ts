import { z } from 'zod';

export const filterSchema = z.object({
  search: z
    .string()
    .trim()
    .max(30, 'La búsqueda no puede superar los 30 caracteres.')
    .regex(
      /^[a-zA-Z0-9\s]*$/,
      'Ingresa solamente letras, números o espacios.'
    ),
  category: z.enum([
    'all',
    'bitcoin',
    'ethereum',
    'solana',
    'favorites',
  ]),
});

export type FilterValues = z.infer<typeof filterSchema>;