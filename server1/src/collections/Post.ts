import { CollectionConfig } from 'payload'

const Post: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    group: 'CONTENT',
  },
  access: {
    read: () => true,

    update: ({ req }) => {
      return (
        req.user?.role === 'admin' || req.user?.role === '1or8'
      )
    },

    create: ({ req }) => {
      return (
        req.user?.role === 'admin' || req.user?.role === '1or8'
      )
    },

    delete: ({ req }) => {
      return req.user?.role === 'admin' || req.user?.role === '1or8'
    },  
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Post image',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: false,
      required: true,
      label: 'Active Status',
    },
  ],
}

export default Post
