import { CollectionConfig } from 'payload'

const Contact: CollectionConfig = {
  slug: 'contacts',
  admin: {
    useAsTitle: 'id',
    group: 'COMMUNICATION',
  },
  access: {
    create: () => true,

    update: ({ req }) => {
      return (
        req.user?.role === 'admin'
      )
    },

    read: ({ req }) => {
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
      name: 'name',
      type: 'text',
      required: true,
      label: 'Name',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      label: 'Email',
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
      label: 'Phone Number',
    },
    {
      name: 'message',
      type: 'textarea',
      required: false,
      label: 'Message',
    },
    {
      name: 'agreement',
      type: 'checkbox',
      required: true,
      label: 'I agree to the terms and conditions',
      defaultValue: false,
    },
  ],
}

export default Contact
