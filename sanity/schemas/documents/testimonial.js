export default {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'role', title: 'Role', type: 'string' },
    { name: 'quote', title: 'Quote', type: 'text', rows: 4, validation: (Rule) => Rule.required() },
    { name: 'rating', title: 'Rating', type: 'number', initialValue: 5 },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
