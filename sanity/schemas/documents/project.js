export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'category', title: 'Category', type: 'reference', to: [{ type: 'projectCategory' }] },
    { name: 'summary', title: 'Summary', type: 'text', rows: 3 },
    { name: 'beforeImage', title: 'Before image', type: 'image', options: { hotspot: true } },
    { name: 'afterImage', title: 'After image', type: 'image', options: { hotspot: true } },
    { name: 'gallery', title: 'Gallery', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
