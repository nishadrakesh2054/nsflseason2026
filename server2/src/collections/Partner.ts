import { CollectionConfig } from 'payload'

const SponsorApplication: CollectionConfig = {
  slug: 'sponsor-applications',
  admin: {
    useAsTitle: 'companyName',
    group: 'REGISTRATION',
  },
  access: {
    create:  ({ req }) => {
        return (
          req.user?.role === 'admin' 
        )
      },
    update: ({ req }) => {
      return (
        req.user?.role === 'admin' 
      )
    },
    read: () => true,
    delete: ({ req }) => {
      return req.user?.role === 'admin'
    },
  },
  fields: [
    {
      name: 'companyName',
      type: 'text',
      required: true,
      label: 'Company Name',
    },
    {
      name: 'contactPerson',
      type: 'text',
      required: true,
      label: 'Contact Person',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      label: 'Email Address',
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
      label: 'Phone Number',
    },
    {
      name: 'address',
      type: 'text',
      required: false,
      label: 'Company Address',
    },
    {
      name: 'website',
      type: 'text',
      required: false,
      label: 'Website',
    },
    {
      name: 'message',
      type: 'textarea',
      required: false,
      label: 'Message',
    },
    {
      name: 'agreeToTerms',
      type: 'checkbox',
      required: true,
      label: 'Agreed to Terms',
    },
  ],
}

export default SponsorApplication
