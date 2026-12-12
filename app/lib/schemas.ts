
import { z } from 'zod';

export const CustomerSchema = z.object({
  name: z.string().trim().min(1, {
    message: 'Please enter a customer name.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  image_url: z.enum([
    '/customers/amy-burns.png',
    '/customers/balazs-orban.png',
    '/customers/delba-de-oliveira.png',
    '/customers/evil-rabbit.png',
    '/customers/lee-robinson.png',
    '/customers/michael-novotny.png',
  ]),
});
