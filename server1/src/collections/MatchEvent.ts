import { CollectionConfig } from 'payload'

const MatchEvent: CollectionConfig = {
  slug: 'match-events',
  admin: {
    useAsTitle: 'matchNo',
    group: 'MATCHES',
  },
  access: {
    read: () => true,

    update: ({ req }) => {
      return req.user?.role === 'admin' || req.user?.role === 'matchevents'
    },

    create: ({ req }) => {
      return req.user?.role === 'admin' || req.user?.role === 'matchevents'
    },

    delete: ({ req }) => {
      return req.user?.role === 'admin' || req.user?.role === 'matchevents'
    },
  },

  fields: [
    {
      name: 'matchNo',
      type: 'number',
      admin: {
        hidden: true, // 👈 Hides from admin panel
      },
      //   required: true,
    },
    {
      name: 'match',
      type: 'relationship',
      relationTo: 'matches',
      required: true,
      label: 'Match',
    },

    {
      name: 'eventType',
      type: 'select',
      required: true,
      label: 'Event Type',
      options: [
        { label: 'Goal', value: 'goal' },
        { label: 'Yellow Card', value: 'yellow_card' },
        { label: 'Red Card', value: 'red_card' },
        // { label: 'Substitution In', value: 'sub_in' },
        // { label: 'Substitution Out', value: 'sub_out' },
        { label: 'Substitution', value: 'substitution' },

        { label: 'Own Goal', value: 'own_goal' },
      ],
    },
    {
      name: 'player',
      type: 'relationship',
      relationTo: 'players',
      required: true,
      label: 'Player',

      admin: {
        condition: (data) =>
          Boolean(data.match && data.teamSelection && data.eventType !== 'substitution'),
      },

      filterOptions: async ({ data, req }) => {
        if (!data?.teamSelection || !data?.match) return false

        try {
          const match = await req.payload.findByID({
            collection: 'matches',
            id: data.match,
            depth: 0,
          })

          if (!match) return false

          // Helpers
          const getId = (val: unknown): string | undefined => {
            if (typeof val === 'string') return val
            if (val && typeof val === 'object' && 'id' in val) {
              return (val as { id?: string }).id
            }
            return undefined
          }

          const toIds = (arr: unknown): string[] =>
            Array.isArray(arr) ? arr.map(getId).filter((v): v is string => Boolean(v)) : []

          const selectedTeamId = getId(data.teamSelection)

          const homeTeamId = getId(match.homeTeam)
          const awayTeamId = getId(match.awayTeam)

          const startersHome = toIds(match.homePlayers)
          const subsHome = toIds(match.homePlayersSubstitutes)
          const startersAway = toIds(match.awayPlayers)
          const subsAway = toIds(match.awayPlayersSubstitutes)

          const homeCaptainId = getId(match.homeCaptain)
          const awayCaptainId = getId(match.awayCaptain)

          let selectedPlayerIds: string[] = []

          if (selectedTeamId && selectedTeamId === homeTeamId) {
            selectedPlayerIds = [
              ...startersHome,
              ...subsHome,
              ...(homeCaptainId ? [homeCaptainId] : []),
            ]
          } else if (selectedTeamId && selectedTeamId === awayTeamId) {
            selectedPlayerIds = [
              ...startersAway,
              ...subsAway,
              ...(awayCaptainId ? [awayCaptainId] : []),
            ]
          }

          // Dedupe
          selectedPlayerIds = Array.from(new Set(selectedPlayerIds))

          return selectedPlayerIds.length ? { id: { in: selectedPlayerIds } } : false
        } catch (err) {
          console.error('Error filtering players:', err)
          return false
        }
      },
    },

    {
      name: 'playerOut',
      label: 'Player Out',
      type: 'relationship',
      relationTo: 'players',
      required: true,
      admin: {
        condition: (data) => data.eventType === 'substitution',
      },

      filterOptions: async ({ data, req }) => {
        if (!data?.teamSelection || !data?.match) return false

        try {
          const match = await req.payload.findByID({
            collection: 'matches',
            id: data.match,
            depth: 0,
          })
          if (!match) return false

          const getId = (val: unknown): string | undefined => {
            if (typeof val === 'string') return val
            if (val && typeof val === 'object' && 'id' in val) {
              return (val as { id?: string }).id
            }
            return undefined
          }

          const toIds = (arr: unknown): string[] =>
            Array.isArray(arr) ? arr.map(getId).filter((v): v is string => Boolean(v)) : []

          const selectedTeamId = getId(data.teamSelection)
          const homeTeamId = getId(match.homeTeam)
          const awayTeamId = getId(match.awayTeam)

          const startersHome = toIds(match.homePlayers)
          const subsHome = toIds(match.homePlayersSubstitutes)
          const startersAway = toIds(match.awayPlayers)
          const subsAway = toIds(match.awayPlayersSubstitutes)

          const homeCaptainId = getId(match.homeCaptain)
          const awayCaptainId = getId(match.awayCaptain)

          let selectedPlayerIds: string[] = []

          if (selectedTeamId && selectedTeamId === homeTeamId) {
            selectedPlayerIds = [
              ...startersHome,
              ...subsHome,
              ...(homeCaptainId ? [homeCaptainId] : []),
            ]
          } else if (selectedTeamId && selectedTeamId === awayTeamId) {
            selectedPlayerIds = [
              ...startersAway,
              ...subsAway,
              ...(awayCaptainId ? [awayCaptainId] : []),
            ]
          }

          selectedPlayerIds = Array.from(new Set(selectedPlayerIds))
          return selectedPlayerIds.length ? { id: { in: selectedPlayerIds } } : false
        } catch (error) {
          console.error('Error filtering players:', error)
          return false
        }
      },
    },
    {
      name: 'playerIn',
      label: 'Player In',
      type: 'relationship',
      relationTo: 'players',
      required: true,
      admin: {
        condition: (data) => data.eventType === 'substitution',
      },

      filterOptions: async ({ data, req }) => {
        if (!data?.teamSelection || !data?.match) return false

        try {
          const match = await req.payload.findByID({
            collection: 'matches',
            id: data.match,
            depth: 0,
          })
          if (!match) return false

          const getId = (val: unknown): string | undefined => {
            if (typeof val === 'string') return val
            if (val && typeof val === 'object' && 'id' in val) {
              return (val as { id?: string }).id
            }
            return undefined
          }

          const toIds = (arr: unknown): string[] =>
            Array.isArray(arr) ? arr.map(getId).filter((v): v is string => Boolean(v)) : []

          const selectedTeamId = getId(data.teamSelection)
          const homeTeamId = getId(match.homeTeam)
          const awayTeamId = getId(match.awayTeam)

          const startersHome = toIds(match.homePlayers)
          const subsHome = toIds(match.homePlayersSubstitutes)
          const startersAway = toIds(match.awayPlayers)
          const subsAway = toIds(match.awayPlayersSubstitutes)

          const homeCaptainId = getId(match.homeCaptain)
          const awayCaptainId = getId(match.awayCaptain)

          let selectedPlayerIds: string[] = []

          if (selectedTeamId && selectedTeamId === homeTeamId) {
            selectedPlayerIds = [
              ...startersHome,
              ...subsHome,
              ...(homeCaptainId ? [homeCaptainId] : []),
            ]
          } else if (selectedTeamId && selectedTeamId === awayTeamId) {
            selectedPlayerIds = [
              ...startersAway,
              ...subsAway,
              ...(awayCaptainId ? [awayCaptainId] : []),
            ]
          }

          selectedPlayerIds = Array.from(new Set(selectedPlayerIds))
          return selectedPlayerIds.length ? { id: { in: selectedPlayerIds } } : false
        } catch (error) {
          console.error('Error filtering players:', error)
          return false
        }
      },
    },

    {
      name: 'minute',
      type: 'text',
      label: 'Minute',
      required: true,
    },

    {
      name: 'teamSelection',
      type: 'relationship',
      relationTo: 'teams',
      required: true,
      admin: {
        position: 'sidebar',
        condition: (data) => Boolean(data.match),
      },
      filterOptions: async ({ data, req }) => {
        if (!data?.match) return false

        try {
          // Get the match to find home and away teams
          const match = await req.payload.findByID({
            collection: 'matches',
            id: data.match,
          })

          if (!match) return false

          // Return only the home and away teams for this match
          const homeTeamId =
            typeof match.homeTeam === 'string' ? match.homeTeam : match.homeTeam?.id
          const awayTeamId =
            typeof match.awayTeam === 'string' ? match.awayTeam : match.awayTeam?.id

          return {
            id: {
              in: [homeTeamId, awayTeamId].filter(Boolean),
            },
          }
        } catch (error) {
          console.error('Error filtering teams:', error)
          return false
        }
      },
    },
  ],
}

export default MatchEvent
