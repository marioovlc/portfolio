import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const partes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/partes' }),
  schema: z.object({
    numero: z.string(),
    titulo: z.string(),
    tipo: z.string(),
    estado: z.enum(['en-servicio', 'resuelto', 'en-curso', 'archivado']),
    destacado: z.boolean().default(false),
    linea: z.string(),
    stack_corto: z.string(),
    resumen: z.object({
      que_es: z.string(),
      mi_papel: z.string(),
      stack: z.string(),
      resultado: z.string(),
    }),
    apertura: z.coerce.date(),
    cierre: z.coerce.date().optional(),
    en_produccion: z.coerce.date().optional(),
    cliente: z.string(),
    rol: z.string(),
    cifras: z.array(z.object({ valor: z.string(), es: z.string(), en: z.string() })).default([]),
    capturas: z.array(z.object({ src: z.string(), alt: z.string(), pie: z.string().optional() })).default([]),
    enlaces: z.array(z.object({ texto: z.string(), url: z.string() })).default([]),
    material: z.array(z.object({ pieza: z.string(), para: z.string() })).default([]),
  }),
});

export const collections = { partes };
