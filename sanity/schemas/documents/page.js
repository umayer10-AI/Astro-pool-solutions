export default {
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'pageType', title: 'Page type', type: 'string', options: { list: ['Homepage', 'About Page', 'Contact Page', 'Footer', 'Global CTA'] } },
    { name: 'heroImage', title: 'Hero image', type: 'image', options: { hotspot: true } },
    { name: 'content', title: 'Content', type: 'array', of: [{ type: 'block' }, { type: 'image', options: { hotspot: true } }] },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
