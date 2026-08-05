export default {
  name: 'mediaLibrary',
  title: 'Media Library',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'altText', title: 'Alt text', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'asset', title: 'Asset', type: 'image', options: { hotspot: true }, validation: (Rule) => Rule.required() },
    { name: 'category', title: 'Category', type: 'string', options: { list: ['Pool', 'Spa', 'Equipment', 'Water Feature', 'Pond', 'Team', 'Brand'] } },
    { name: 'caption', title: 'Caption', type: 'text', rows: 2 },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
