import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    group: 'SYSYTEM',
  },
  auth: true,
  access: {
    read: ({ req }) => {
      return (
        req.user?.role === 'admin'
      )
    },

    update: ({ req }) => {
      return (
        req.user?.role === 'admin' 
      )
    },

    create: ({ req }) => {
      return (
        req.user?.role === 'admin' 
      )
    },

    delete: ({ req }) => {
      return req.user?.role === 'admin'
    },
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'MatchEvents',
      options: [
        {
          label: 'Admin',
          value: 'admin',
        },
        {
          label: 'MatchEvents',
          value: 'matchevents',
        },
        {
          label: 'News',
          value: 'news',
        },
        {
          label: '1 or 8',
          value: '1or8',
        },
      ],
    },
  ],
}
