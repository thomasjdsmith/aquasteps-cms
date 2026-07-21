import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'caseStudiesPage',
  title: 'Case Studies Page',
  type: 'document',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'Case Studies',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      description: 'Short line displayed beneath the heading',
      type: 'string',
      initialValue: "Don't guess, just listen.",
    }),
    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'string',
      initialValue: "Don't guess, just listen.",
    }),
    defineField({
      name: 'ctaButtonLabel',
      title: 'CTA Button Label',
      type: 'string',
      initialValue: 'Request Demo',
    }),
  ],

  preview: {
    select: {title: 'heading'},
  },
})
