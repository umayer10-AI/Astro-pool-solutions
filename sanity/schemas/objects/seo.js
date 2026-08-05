export default {
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    { name: 'metaTitle', title: 'Meta title', type: 'string' },
    { name: 'metaDescription', title: 'Meta description', type: 'text', rows: 3 },
    { name: 'canonicalUrl', title: 'Canonical URL', type: 'url' },
    { name: 'ogImage', title: 'Open Graph image', type: 'image', options: { hotspot: true } },
    { name: 'noIndex', title: 'No index', type: 'boolean', initialValue: false },
  ],
};
