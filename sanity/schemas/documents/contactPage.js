export default {
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'intro', title: 'Intro', type: 'text', rows: 3 },
    { name: 'formIntro', title: 'Form intro', type: 'text', rows: 3 },
    { name: 'serviceOptions', title: 'Service options', type: 'array', of: [{ type: 'reference', to: [{ type: 'serviceCategory' }] }] },
    { name: 'mapEmbedUrl', title: 'Map embed URL', type: 'url' },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
