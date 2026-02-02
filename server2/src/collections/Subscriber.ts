import { CollectionConfig } from 'payload'

const Subscriber: CollectionConfig = {
  slug: 'subscribers',
  admin: {
    useAsTitle: 'id',
    group: 'COMMUNICATION',
    components: {
      listMenuItems: ['/components/DownloadPDFButton#DownloadPDFButton'],
    },
  },
  access: {
    read: ({ req }) => req.user?.role === 'admin',
    create: () => true,
    update: ({ req }) => req.user?.role === 'admin',
    delete: ({ req }) => req.user?.role === 'admin',
  },
  fields: [{ name: 'email', type: 'email', required: true, label: 'Email' }],
}

export default Subscriber
