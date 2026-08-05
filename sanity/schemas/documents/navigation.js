export default {
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'items', title: 'Items', type: 'array', of: [{ type: 'object', fields: [{ name: 'label', type: 'string' }, { name: 'href', type: 'string' }] }] },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
