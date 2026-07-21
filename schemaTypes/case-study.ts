import {defineType, defineField, defineArrayMember} from 'sanity'


const INDUSTRY_OPTIONS = [
  {title: 'Legal Tech', value: 'Legal Tech'},
  {title: 'Logistics', value: 'Logistics'},
  {title: 'FinTech', value: 'FinTech'},
  {title: 'Enterprise SaaS', value: 'Enterprise SaaS'},
  {title: 'Logistics & Global Supply Chain', value: 'Logistics & Global Supply Chain'},
  {title: 'B2B SaaS', value: 'B2B SaaS'},
]

export default defineType({
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  groups: [
    {name: 'overview', title: 'Overview', default: true},
    {name: 'configurations', title: 'Configurations'},
    {name: 'content', title: 'Content'},
    {name: 'metrics', title: 'Metrics'},
    {name: 'client', title: 'Client'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'overview',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'overview',
      options: {source: 'title', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'client',
      title: 'Client',
      type: 'reference',
      group: 'overview',
      to: [{type: 'client'}],
      description: 'Mirrors Framer Metadata > Client (name, logo, author, designation, avatar).',
    }),
    defineField({
      name: 'thumbnail',
      title: 'Thumbnail',
      type: 'image',
      group: 'overview',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'industry',
      title: 'Industry',
      type: 'string',
      group: 'overview',
      options: {list: INDUSTRY_OPTIONS, layout: 'dropdown'},
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published',
      type: 'datetime',
      group: 'overview',
    }),
    defineField({
      name: 'shortOverview',
      title: 'Short Overview',
      type: 'text',
      rows: 3,
      group: 'overview',
    }),

    // --- Configurations ---
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      group: 'configurations',
      initialValue: false,
    }),

    // --- Content ---
    defineField({
      name: 'primaryMetricHeadline',
      title: 'Primary Metric Headline',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'operationalFriction',
      title: 'The Operational Friction',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({type: 'block'}),
        defineArrayMember({type: 'image', options: {hotspot: true}}),
      ],
    }),
    defineField({
      name: 'architectureBlueprint',
      title: 'The Architecture Blueprint',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({type: 'block'}),
        defineArrayMember({type: 'image', options: {hotspot: true}}),
      ],
    }),
    defineField({
      name: 'techStack',
      title: 'Tech Stack',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'reference', to: [{type: 'techStack'}]})],
      description: 'Mirrors Framer Metadata > Tech Stack (name + icon).',
    }),

    // --- Metrics ---
    defineField({
      name: 'metrics',
      title: 'Metrics',
      type: 'array',
      group: 'metrics',
      description: 'Up to three metrics. Maps to Framer Metric 1/2/3 (Label, Value, Icon).',
      validation: (Rule) => Rule.max(3),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'metric',
          title: 'Metric',
          fields: [
            defineField({name: 'label', title: 'Label', type: 'string'}),
            defineField({name: 'value', title: 'Value', type: 'string'}),
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              description: 'Icon name/identifier (maps to Framer Metric Icon).',
            }),
          ],
          preview: {
            select: {title: 'value', subtitle: 'label'},
          },
        }),
      ],
    }),

    // --- Client ---
    defineField({
      name: 'clientTestimonial',
      title: 'Client Testimonial',
      type: 'text',
      rows: 4,
      group: 'client',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      industry: 'industry',
      media: 'thumbnail',
    },
    prepare({title, industry, media}) {
      const match = INDUSTRY_OPTIONS.find((option) => option.value === industry)
      return {
        title: title || 'Untitled case study',
        subtitle: match?.title,
        media,
      }
    },
  },
})
