export default {
  name: 'settings',
  title: 'Settings',
  type: 'document',
  fields: [
    { name: 'companyName', title: 'Company name', type: 'string' },
    { name: 'phone', title: 'Phone', type: 'string' },
    { name: 'email', title: 'Email', type: 'string' },
    { name: 'address', title: 'Address', type: 'text', rows: 2 },
    { name: 'footerText', title: 'Footer text', type: 'text', rows: 3 },
    { name: 'globalCtaTitle', title: 'Global CTA title', type: 'string' },
    { name: 'globalCtaText', title: 'Global CTA text', type: 'text', rows: 2 },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
