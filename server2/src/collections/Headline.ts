import { CollectionConfig } from 'payload'

const Headline: CollectionConfig = {
  slug: 'headlines',
  admin: {
    useAsTitle: 'text',
    group: 'CONTENT',
  },
  access: {
    read: () => true,
    update: ({ req }) => req.user?.role === 'admin' || req.user?.role === '1or8',
    create: ({ req }) => req.user?.role === 'admin' || req.user?.role === '1or8',
    delete: ({ req }) => req.user?.role === 'admin' || req.user?.role === '1or8',
  },
  fields: [
    {
      name: 'text',
      type: 'text',
      required: true,
      label: 'Headline Text',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      label: 'Active',
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      label: 'Display Order',
      admin: {
        description: 'Lower numbers appear first',
      },
    },
  ],
}

export default Headline
