export default {
  name: 'serviceCategory',
  title: 'Service Category',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (Rule) => Rule.required() },
    { name: 'description', title: 'Description', type: 'text', rows: 3 },
    { name: 'icon', title: 'Icon name', type: 'string' },
    { name: 'image', title: 'Featured image', type: 'image', options: { hotspot: true } },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
