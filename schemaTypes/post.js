// schemaTypes/post.js
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',

  // ✅ NEW: SEO fieldset (collapsible group)
  fieldsets: [
    {
      name: 'seo',
      title: 'SEO & Schema Settings',
      options: {collapsible: true, collapsed: true},
    },
  ],

  fields: [
    // ------- EXISTING FIELDS -------
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: {type: 'author'},
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{type: 'reference', to: {type: 'category'}}],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'blockContent',
    }),

    // ------- NEW: SEO FIELDS -------
    defineField({
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      fieldset: 'seo',
      description: 'SEO-friendly page title (50–60 characters)',
      validation: (Rule) =>
        Rule.required()
          .max(60)
          .warning('Keep meta title under 60 characters'),
    }),

    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      fieldset: 'seo',
      description: 'SEO description (150–160 characters)',
      validation: (Rule) =>
        Rule.required()
          .max(160)
          .warning('Meta description should be under 160 characters'),
    }),

    defineField({
      name: 'schemaType',
      title: 'Schema Type',
      type: 'string',
      fieldset: 'seo',
      options: {
        list: [
          {title: 'None', value: 'none'},
          {title: 'Local Business (for Miggla)', value: 'localBusiness'},
          {title: 'Service Page', value: 'service'},
          {title: 'Article / Blog', value: 'article'},
          {title: 'FAQ Page', value: 'faq'},
        ],
        layout: 'dropdown',
      },
      initialValue: 'none',
    }),

    defineField({
      name: 'autoGenerateSchema',
      title: 'Auto-generate JSON-LD Schema',
      type: 'boolean',
      fieldset: 'seo',
      initialValue: true,
    }),

    defineField({
      name: 'schemaMarkup',
      title: 'Custom Schema Markup (JSON-LD override)',
      type: 'text',
      rows: 6,
      fieldset: 'seo',
      description:
        'Optional: paste full JSON-LD here to override auto-generated schema.',
    }),

    defineField({
      name: 'faqs',
      title: 'FAQ Items',
      type: 'array',
      fieldset: 'seo',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'question',
              title: 'Question',
              type: 'string',
            },
            {
              name: 'answer',
              title: 'Answer',
              type: 'text',
            },
          ],
        },
      ],
    }),
  ],

  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'mainImage',
    },
    prepare(selection) {
      const {author} = selection
      return {...selection, subtitle: author && `by ${author}`}
    },
  },
})
