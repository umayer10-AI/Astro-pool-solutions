export default {
  name: 'footer',
  title: 'Footer',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'description', title: 'Description', type: 'text', rows: 3 },
    { name: 'serviceLinks', title: 'Service links', type: 'array', of: [{ type: 'reference', to: [{ type: 'serviceCategory' }, { type: 'service' }] }] },
    { name: 'companyLinks', title: 'Company links', type: 'array', of: [{ type: 'object', fields: [{ name: 'label', type: 'string' }, { name: 'href', type: 'string' }] }] },
    { name: 'legalText', title: 'Legal text', type: 'string' },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
