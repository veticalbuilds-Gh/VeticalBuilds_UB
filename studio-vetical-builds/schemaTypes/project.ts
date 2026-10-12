import { defineField, defineType, defineArrayMember } from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fieldsets: [
    {
      name: 'cardBadges',
      title: '🏷️ Property Card Badges & Specifications (Website Display)',
      options: { collapsible: true, collapsed: false }
    }
  ],
  fields: [
    defineField({ name: 'name', title: 'Project Name', type: 'string' }),
    defineField({ 
      name: 'slug', 
      title: 'Slug', 
      type: 'slug', 
      options: { source: 'name' } 
    }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'type', title: 'Project Type', type: 'string' }),
    defineField({ 
      name: 'status', 
      title: 'Status Badge (Top-Left on Image)', 
      description: 'E.g. "Ready to move", "Nearing Completion", "Now Selling", "Under Construction", "Ready for Registration"',
      type: 'string',
      placeholder: 'e.g. Ready to move'
    }),
    defineField({ name: 'price', title: 'Starting Price', type: 'string', placeholder: 'e.g. ₹1.27 Cr Onwards' }),
    
    // Website Card Badges & Specs Fieldset
    defineField({ 
      name: 'approvals', 
      title: 'Approvals & Trust (Card Footer Left)', 
      description: 'Shown in the bottom-left pill badge on the card (e.g. "RERA · BDA Approved", "RERA · BMRDA Approved", "RERA Approved")',
      type: 'string',
      fieldset: 'cardBadges',
      placeholder: 'e.g. RERA · BDA Approved'
    }),
    defineField({ 
      name: 'possession', 
      title: 'Possession / Handover Timeline (Card Footer Right)', 
      description: 'Shown in the bottom-right pill badge on the card (e.g. "Ready to Move", "Handover Mid 2028", "Handover Dec 2027", "Immediate Registration")',
      type: 'string',
      fieldset: 'cardBadges',
      placeholder: 'e.g. Ready to Move'
    }),
    defineField({ 
      name: 'subTitle', 
      title: 'Editorial Subtitle / Eyebrow', 
      description: 'Shown above project title (e.g. "SIGNATURE RESIDENCES · NO. 01", "THE LUXURY COLLECTION · NO. 02")',
      type: 'string',
      fieldset: 'cardBadges',
      placeholder: 'e.g. SIGNATURE RESIDENCES · NO. 01'
    }),
    defineField({ 
      name: 'configuration', 
      title: 'Unit Configuration Pill (Image Bottom-Left)', 
      description: 'Floating pill on image (e.g. "2, 3 BHK & Duplex", "2 & 3 BHK Luxury", "4 & 5 BHK Villa", "Villa Plots")',
      type: 'string',
      fieldset: 'cardBadges',
      placeholder: 'e.g. 2, 3 BHK & Duplex'
    }),
    defineField({ 
      name: 'sqft', 
      title: 'Sq. Ft Area (Ribbon Item 1)', 
      description: 'Shown in the specs ribbon (e.g. "1,280 – 2,450 sqft", "2,850 – 3,920 sqft")',
      type: 'string',
      fieldset: 'cardBadges',
      placeholder: 'e.g. 1,280 – 2,450 sqft'
    }),
    defineField({ 
      name: 'highlightFeature', 
      title: 'Highlight Feature (Ribbon Item 3)', 
      description: 'Shown in the specs ribbon (e.g. "Lakefront · Clubhouse", "20,000 Sqft Clubhouse", "3 Acres · Private Gardens")',
      type: 'string',
      fieldset: 'cardBadges',
      placeholder: 'e.g. Lakefront · Clubhouse'
    }),
    defineField({ 
      name: 'eoiText', 
      title: 'EOI / Sub-Price Note', 
      description: 'Shown below the price (e.g. "Refundable EOI ₹50K", "Direct Builder Pricing")',
      type: 'string',
      fieldset: 'cardBadges',
      placeholder: 'e.g. Refundable EOI ₹50K'
    }),

    defineField({ name: 'description', title: 'Short Description', type: 'text' }),
    defineField({ name: 'metaDescription', title: 'SEO Meta Description', type: 'text' }),
    defineField({ name: 'projectSpecs', title: 'Project Specs', type: 'text' }),
    
    defineField({ name: 'coverImage', title: 'Cover Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'brochure', title: 'Brochure PDF', type: 'file' }),
    
    defineField({ 
      name: 'amenities', 
      title: 'Amenities', 
      type: 'array', 
      of: [defineArrayMember({ type: 'string' })] 
    }),
    
    defineField({ name: 'galleryOverview', title: 'Gallery Overview Text', type: 'text' }),
    
    defineField({ 
      name: 'floorPlans', 
      title: 'Floor Plans', 
      type: 'array', 
      of: [
        defineArrayMember({ 
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Name', type: 'string' }),
            defineField({ name: 'image', title: 'Image', type: 'image' })
          ]
        })
      ] 
    }),
    
    defineField({ 
      name: 'video', 
      title: 'Cinematic Walkthrough Video (Short Clip)', 
      type: 'file',
      options: { accept: 'video/*' }
    }),
    
    defineField({ 
      name: 'galleryImages', 
      title: 'Gallery Images', 
      type: 'array', 
      of: [defineArrayMember({ type: 'image', options: { hotspot: true } })] 
    })
  ]
})
