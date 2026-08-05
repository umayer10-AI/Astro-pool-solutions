export default {
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'heroEyebrow', title: 'Hero eyebrow', type: 'string' },
    { name: 'heroTitle', title: 'Hero title', type: 'string' },
    { name: 'heroText', title: 'Hero text', type: 'text', rows: 3 },
    { name: 'heroImage', title: 'Hero image', type: 'image', options: { hotspot: true } },
    { name: 'trustBadges', title: 'Trust badges', type: 'array', of: [{ type: 'string' }] },
    { name: 'featuredServices', title: 'Featured services', type: 'array', of: [{ type: 'reference', to: [{ type: 'service' }, { type: 'serviceCategory' }] }] },
    { name: 'featuredProjects', title: 'Featured projects', type: 'array', of: [{ type: 'reference', to: [{ type: 'project' }] }] },
    { name: 'testimonials', title: 'Testimonials', type: 'array', of: [{ type: 'reference', to: [{ type: 'testimonial' }] }] },
    { name: 'faqs', title: 'FAQs', type: 'array', of: [{ type: 'reference', to: [{ type: 'faq' }] }] },
    { name: 'latestBlogsTitle', title: 'Latest blogs title', type: 'string' },
    { name: 'seo', title: 'SEO', type: 'seo' },
  ],
};
