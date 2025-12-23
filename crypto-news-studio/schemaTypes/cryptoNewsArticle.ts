import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'cryptoNewsArticle',
    title: 'Crypto News Article',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: (Rule) => Rule.required().max(80),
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
            name: 'author',
            title: 'Author',
            type: 'reference',
            to: [{ type: 'author' }],
        }),
        defineField({
            name: 'categories',
            title: 'Categories',
            type: 'array',
            of: [{ type: 'reference', to: { type: 'cryptoCategory' } }],
        }),
        defineField({
            name: 'cryptoTags',
            title: 'Crypto Tags',
            type: 'array',
            of: [{ type: 'string' }],
            options: {
                layout: 'tags',
            },
            description: 'Add tags like BTC, ETH, DeFi, NFT, etc.',
        }),
        defineField({
            name: 'relatedCoins',
            title: 'Related Cryptocurrencies',
            type: 'array',
            of: [{ type: 'string' }],
            description: 'e.g., BTC, ETH, SOL, AVAX',
        }),
        defineField({
            name: 'excerpt',
            title: 'Excerpt',
            type: 'text',
            rows: 4,
            validation: (Rule) => Rule.max(200),
        }),
        defineField({
            name: 'mainImage',
            title: 'Main Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            fields: [
                {
                    name: 'alt',
                    type: 'string',
                    title: 'Alt Text',
                },
            ],
        }),
        defineField({
            name: 'content',
            title: 'Content',
            type: 'array',
            of: [
                {
                    type: 'block',
                    styles: [
                        { title: 'Normal', value: 'normal' },
                        { title: 'H2', value: 'h2' },
                        { title: 'H3', value: 'h3' },
                        { title: 'H4', value: 'h4' },
                        { title: 'Quote', value: 'blockquote' },
                    ],
                    marks: {
                        decorators: [
                            { title: 'Strong', value: 'strong' },
                            { title: 'Emphasis', value: 'em' },
                            { title: 'Code', value: 'code' },
                        ],
                        annotations: [
                            {
                                title: 'URL',
                                name: 'link',
                                type: 'object',
                                fields: [
                                    {
                                        title: 'URL',
                                        name: 'href',
                                        type: 'url',
                                    },
                                ],
                            },
                        ],
                    },
                },
                {
                    type: 'image',
                    options: { hotspot: true },
                },
            ],
        }),
        defineField({
            name: 'isBreakingNews',
            title: 'Breaking News',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'newsType',
            title: 'News Type',
            type: 'string',
            options: {
                list: [
                    { title: 'Breaking', value: 'breaking' },
                    { title: 'Analysis', value: 'analysis' },
                    { title: 'Guide', value: 'guide' },
                    { title: 'Review', value: 'review' },
                ],
                layout: 'radio',
            },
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
                    validation: (Rule) => Rule.max(160),
                },
                { name: 'keywords', type: 'array', of: [{ type: 'string' }], title: 'Keywords' },
                { name: 'ogImage', type: 'image', title: 'Open Graph Image' },
                { name: 'noIndex', type: 'boolean', title: 'No Index' },
            ],
            options: {
                collapsible: true,
                collapsed: false,
            },
        }),
        defineField({
            name: 'publishedAt',
            title: 'Published At',
            type: 'datetime',
            initialValue: () => new Date().toISOString(),
        }),
        defineField({
            name: 'readTime',
            title: 'Read Time (minutes)',
            type: 'number',
            description: 'Estimated reading time in minutes',
        }),
    ],
    preview: {
        select: {
            title: 'title',
            author: 'author.name',
            media: 'mainImage',
            isBreaking: 'isBreakingNews',
        },
        prepare(selection) {
            const { title, author, media, isBreaking } = selection
            return {
                title: `${isBreaking ? '🔴 ' : ''}${title}`,
                subtitle: author ? `by ${author}` : 'No author',
                media,
            }
        },
    },
})
