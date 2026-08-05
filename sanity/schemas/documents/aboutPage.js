export default {
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'heroText', title: 'Hero text', type: 'text', rows: 3 },
    { name: 'heroImage', title: 'Hero image', type: 'image', options: { hotspot: true } },
    { name: 'story', title: 'Story', type: 'array', of: [{ type: 'block' }, { type: 'image', options: { hotspot: true } }] },
    { name: 'stats', title: 'Stats', type: 'array', of: [{ type: 'object', fields: [{ name: 'value', type: 'string' }, { name: 'label', type: 'string' }] }] },
    { name: 'teamMembers', title: 'Team members', type: 'array', of: [{ type: 'reference', to: [{ type: 'teamMember' }] }] },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
