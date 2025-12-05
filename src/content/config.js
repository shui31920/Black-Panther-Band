import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({

    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),

        image: image().optional(),

    }),
});

export const collections = { 'blog': blogCollection };