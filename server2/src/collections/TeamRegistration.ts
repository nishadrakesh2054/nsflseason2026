import { CollectionConfig } from 'payload'

const TeamRegistration: CollectionConfig = {
  slug: 'registrations',
  admin: {
    useAsTitle: 'schoolName',
    group: 'REGISTRATION',
  },
  access: {
    create: () => true,
    read: ({ req }) => {
      return req.user?.role === 'admin'
    },
    update: ({ req }) => {
      return req.user?.role === 'admin'
    },
    delete: ({ req }) => {
      return req.user?.role === 'admin'
    },
  },
  fields: [
    { name: "schoolName", type: "text", required: true },
    { name: "clubName", type: "text", required: false },
    { name: "schoolAddress", type: "text", required: true },
    { name: "cityDistrict", type: "text", required: true },
    { name: "contactFullName", type: "text", required: true },
    { name: "contactDesignation", type: "text", required: true },
    { name: "contactPrimaryNumber", type: "text", required: true },
    { name: "contactAlternateNumber", type: "text", required: false },
    { name: "contactEmail", type: "email", required: true },
    { name: "agreeToRules", type: "checkbox", required: true },
    {
      name: "schoolLogo",
      type: "upload",
      relationTo: "media",
      required: true,
      label: "School Logo",
    },
    {
      name: "proofOfSchoolId",
      type: "upload",
      relationTo: "media",
      required: true,
      label: "Proof of School ID / Letter",
    },
  ]
}

export default TeamRegistration
