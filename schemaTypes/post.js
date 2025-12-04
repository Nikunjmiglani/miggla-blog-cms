import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Post Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
    }),
    defineField({
      name: 'updatedAt',
      title: 'Last updated',
      type: 'datetime',
    }),
    defineField({
      name: 'excerpt',
      title: 'Short excerpt',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.max(220),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {hotspot: true},
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt text',
          validation: (Rule) => Rule.required(),
        },
      ],
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'category'}]}],
    }),
    defineField({
      name: 'readTime',
      title: 'Estimated read time (minutes)',
      type: 'number',
      validation: (Rule) => Rule.min(1).max(60),
    }),
    defineField({
      name: 'featured',
      title: 'Feature this post',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'showToc',
      title: 'Show Table of Contents on page',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'content',
      title: 'Post Content',
      type: 'blockContent',
    }),
    defineField({
      name: 'adSettings',
      title: 'AdSense Settings',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        {
          name: 'disableAds',
          title: 'Disable ads on this post',
          type: 'boolean',
          initialValue: false,
        },
        {
          name: 'showTopAd',
          title: 'Show ad near top',
          type: 'boolean',
          initialValue: true,
        },
        {
          name: 'showMiddleAd',
          title: 'Show ad in middle',
          type: 'boolean',
          initialValue: true,
        },
        {
          name: 'showBottomAd',
          title: 'Show ad near end',
          type: 'boolean',
          initialValue: true,
        },
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO & Open Graph',
      type: 'seoFields', // from sanity-plugin-seofields
      options: {collapsible: true, collapsed: false},
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'coverImage',
      subtitle: 'slug.current',
    },
  },
})
