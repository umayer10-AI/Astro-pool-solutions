export default {
  name: 'projectCategory',
  title: 'Project Category',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
