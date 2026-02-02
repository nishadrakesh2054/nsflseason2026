import { CollectionConfig } from 'payload'
import { extractVideoId } from '../services/YoutubeService'

const Watchlive: CollectionConfig = {
  slug: 'watchlive',
  admin: {
    useAsTitle: 'id',
    group: 'CONTENT',
  },
  access: {
    read: () => true,
    update: ({ req }) => req.user?.role === 'admin' || req.user?.role === '1or8',
    create: ({ req }) => req.user?.role === 'admin' || req.user?.role === '1or8',
    delete: ({ req }) => req.user?.role === 'admin' || req.user?.role === '1or8',
  },
  hooks: {
    beforeChange: [
      async ({ data }) => {
        if (data.platform === 'youtube' && data.videoUrl) {
          const videoId = extractVideoId(data.videoUrl)
          if (!videoId) throw new Error('Invalid YouTube URL')
          data.embedUrl = `https://www.youtube.com/embed/${videoId}`
        } else if (data.platform === 'twitch' && data.twitchChannel) {
          const parentDomain = 'nepalschoolfootballleague.com'
          data.embedUrl = `https://player.twitch.tv/?channel=${data.twitchChannel}&parent=${parentDomain}&autoplay=false`
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'platform',
      type: 'select',
      required: true,
      options: [
        { label: 'YouTube', value: 'youtube' },
        { label: 'Twitch', value: 'twitch' },
      ],
      defaultValue: 'youtube',
      admin: {
        description: 'Select the platform for live broadcast',
      },
    },
    {
      name: 'videoUrl',
      type: 'text',
      required: false,
      label: 'YouTube URL',
      admin: {
        condition: (_, siblingData: Record<string, any>) => siblingData.platform === 'youtube',
      },
      validate: (
        value: string | string[] | null | undefined,
        { siblingData }: { siblingData: Record<string, any> },
      ) => {
        if (siblingData.platform === 'youtube') {
          if (!value) return 'YouTube URL is required'
          // If value is array, take first element
          const url = Array.isArray(value) ? value[0] : value
          return extractVideoId(url) ? true : 'Please enter a valid YouTube URL'
        }
        return true
      },
    },
    {
      name: 'twitchChannel',
      type: 'text',
      required: false,
      label: 'Twitch Channel Name',
      admin: {
        condition: (_, siblingData: Record<string, any>) => siblingData.platform === 'twitch',
      },
      validate: (
        value: string | string[] | null | undefined,
        { siblingData }: { siblingData: Record<string, any> },
      ) => {
        if (siblingData.platform === 'twitch') {
          if (!value) return 'Twitch channel is required'
          const channel = Array.isArray(value) ? value[0] : value
          if (!/^[a-zA-Z0-9_]{4,25}$/.test(channel)) return 'Invalid Twitch channel name'
        }
        return true
      },
    },
    {
      name: 'embedUrl',
      type: 'text',
      admin: {
        readOnly: true,
      },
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

export default Watchlive
