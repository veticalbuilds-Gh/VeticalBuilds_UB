import { defineType, defineField } from 'sanity';

export const lead = defineType({
  name: 'lead',
  title: 'Lead / Enquiry',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'project',
      title: 'Project of Interest',
      type: 'string',
    }),
    defineField({
      name: 'source',
      title: 'Source',
      type: 'string',
      description: 'e.g., Brochure Download, Contact Form',
    }),
    defineField({
      name: 'message',
      title: 'Message / Notes',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'submittedAt',
      title: 'Submitted At',
      type: 'datetime',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'project',
      description: 'phone',
    },
    prepare({ title, subtitle, description }) {
      return {
        title: title || 'Unknown',
        subtitle: `${subtitle || 'General'} — ${description || ''}`,
      };
    },
  },
  orderings: [
    {
      title: 'Newest First',
      name: 'submittedAtDesc',
      by: [{ field: 'submittedAt', direction: 'desc' }],
    },
  ],
});
