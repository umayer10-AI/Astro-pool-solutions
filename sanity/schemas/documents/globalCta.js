export default {
  name: 'globalCta',
  title: 'Global CTA',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'text', title: 'Text', type: 'text', rows: 3 },
    { name: 'primaryLabel', title: 'Primary button label', type: 'string' },
    { name: 'primaryHref', title: 'Primary button URL', type: 'string' },
    { name: 'secondaryLabel', title: 'Secondary button label', type: 'string' },
    { name: 'secondaryHref', title: 'Secondary button URL', type: 'string' },
    { name: 'backgroundImage', title: 'Background image', type: 'image', options: { hotspot: true } },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
