export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'brandName', title: 'Brand Name', type: 'string' },
    { name: 'brandSubtext', title: 'Brand Subtext', type: 'string' },
    {
      name: 'navLinks',
      title: 'Navigation Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', title: 'Label', type: 'string' },
            { name: 'path', title: 'Path', type: 'string' },
          ],
        },
      ],
    },
    { name: 'navCtaText', title: 'Navbar CTA Text', type: 'string' },
    { name: 'whatsappUrl', title: 'WhatsApp URL', type: 'url' },
    { name: 'calBookingUrl', title: 'Cal.com Booking URL', type: 'url' },
    { name: 'clientPortalUrl', title: 'Client Portal URL', type: 'url' },
    {
      name: 'socialLinks',
      title: 'Social Links',
      type: 'object',
      fields: [
        { name: 'twitter', title: 'X (Twitter) URL', type: 'url' },
        { name: 'linkedin', title: 'LinkedIn URL', type: 'url' },
        { name: 'instagram', title: 'Instagram URL', type: 'url' },
        { name: 'instagramHandle', title: 'Instagram Handle', type: 'string' },
      ],
    },
    {
      name: 'contactInfo',
      title: 'Contact Info',
      type: 'object',
      fields: [
        { name: 'email', title: 'Email', type: 'string' },
        { name: 'phone', title: 'Phone (tel link)', type: 'string' },
        { name: 'phoneDisplay', title: 'Phone (Display)', type: 'string' },
        { name: 'address', title: 'Address', type: 'string' },
      ],
    },
    {
      name: 'footerLinks',
      title: 'Footer Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', title: 'Label', type: 'string' },
            { name: 'path', title: 'Path', type: 'string' },
          ],
        },
      ],
    },
  ],
};
