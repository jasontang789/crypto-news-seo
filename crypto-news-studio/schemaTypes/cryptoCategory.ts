import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'cryptoCategory',
    title: 'Crypto Category',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            description: 'e.g., Bitcoin News, DeFi, Altcoins, NFTs',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 3,
        }),
        defineField({
            name: 'icon',
            title: 'Icon/Image',
            type: 'image',
            description: 'Category icon or representative image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'color',
            title: 'Color',
            type: 'string',
            description: 'Hex color for category badge (e.g., #F7931A for Bitcoin)',
            validation: (Rule) =>
                Rule.regex(/^#[0-9A-Fa-f]{6}$/, {
                    name: 'hex color',
                    invert: false,
                }).error('Please enter a valid hex color (e.g., #F7931A)'),
        }),
        defineField({
            name: 'seo',
            title: 'SEO Settings',
            type: 'object',
            fields: [
                { name: 'metaTitle', type: 'string', title: 'Meta Title' },
                {
                    name: 'metaDescription',
                    type: 'text',
                    title: 'Meta Description',
                    rows: 3,
                },
            ],
            options: {
                collapsible: true,
                collapsed: true,
            },
        }),
    ],
    preview: {
        select: {
            title: 'title',
            media: 'icon',
        },
    },
})
