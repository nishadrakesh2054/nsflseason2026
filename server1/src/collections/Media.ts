import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  

  access: {
    create: ({ req }) => {
      return (
        req.user?.role === 'admin' || req.user?.role === '1or8' || req.user?.role === 'news' || req.user?.role === 'matchevents'
      )
    },
    read: () => true,
    update: ({ req }) => {
      return (
        req.user?.role === 'admin' || req.user?.role === '1or8' || req.user?.role === 'news' || req.user?.role === 'matchevents'
      )
    },
    delete: ({ req }) => {
      return (
        req.user?.role === 'admin' || req.user?.role === '1or8' || req.user?.role === 'news' || req.user?.role === 'matchevents'
      )
    },
  },


  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: true,
  admin: {
    useAsTitle: 'alt',
    group: 'SYSYTEM',
  },
}
