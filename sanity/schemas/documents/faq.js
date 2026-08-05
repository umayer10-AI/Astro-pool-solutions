export default {
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    { name: 'question', title: 'Question', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'answer', title: 'Answer', type: 'text', rows: 4, validation: (Rule) => Rule.required() },
    { name: 'category', title: 'Category', type: 'string' },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
