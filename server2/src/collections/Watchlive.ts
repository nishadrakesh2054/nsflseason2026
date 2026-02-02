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
                if (data.videoUrl) {
                    const videoId = extractVideoId(data.videoUrl)
                    if (!videoId) throw new Error('Invalid YouTube URL')
                    data.embedUrl = `https://www.youtube.com/embed/${videoId}`
                }
                return data
            },
        ],
    },
    fields: [
        {
            name: 'videoUrl',
            type: 'text',
            required: true,
            label: 'YouTube URL',
            admin: {
                description: 'Enter a valid YouTube video URL',
            },
            validate: (value: string | string[] | null | undefined) => {
                if (!value) return 'YouTube URL is required'
                const url = Array.isArray(value) ? value[0] : value
                return extractVideoId(url) ? true : 'Please enter a valid YouTube URL'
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
