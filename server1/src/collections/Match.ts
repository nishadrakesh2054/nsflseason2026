import { CollectionConfig } from 'payload'

const Match: CollectionConfig = {
  slug: 'matches',
  admin: {
    useAsTitle: 'matchNo',
    defaultColumns: ['match_date', 'homeTeam', 'awayTeam', 'status', 'scoreHome', 'scoreAway'],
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
      required: true,
    },
    {
      name: 'match_date',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
          displayFormat: 'yyyy-MM-dd HH:mm',
        },
      },
    },

    {
      name: 'homeTeam',
      label: 'Home Team ',
      type: 'relationship',
      relationTo: 'teams',
      required: true,
      hasMany: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'homePlayers',
      label: 'Home Team Starting XI',
      type: 'relationship',
      relationTo: 'players',
      hasMany: true,
      admin: {
        position: 'sidebar',
        condition: (data) => Boolean(data.homeTeam),
      },
      filterOptions: ({ siblingData }) => {
        // Type-safe access to homeTeam
        if (siblingData && typeof siblingData === 'object' && 'homeTeam' in siblingData) {
          const teamId = (siblingData as { homeTeam?: string }).homeTeam
          if (teamId) return { team: { equals: teamId } }
        }
        return false
      },
    },

    {
      name: 'homePlayersSubstitutes',
      label: 'Home Team Substitutes',
      type: 'relationship',
      relationTo: 'players',
      hasMany: true,
      admin: {
        position: 'sidebar',
        condition: (data) => Boolean(data.homeTeam),
      },
      filterOptions: ({ siblingData }) => {
        // Type-safe access to homeTeam
        if (siblingData && typeof siblingData === 'object' && 'homeTeam' in siblingData) {
          const teamId = (siblingData as { homeTeam?: string }).homeTeam
          if (teamId) return { team: { equals: teamId } }
        }
        return false
      },
    },

    {
      name: 'homeCaptain',
      label: 'Home Team Captain',
      type: 'relationship',
      relationTo: 'players',
      required: false,
      admin: {
        condition: (data) => Boolean(data.homePlayers?.length),
        position: 'sidebar',
      },
      filterOptions: ({ siblingData }) => {
        // Type-safe access to homeTeam
        if (siblingData && typeof siblingData === 'object' && 'homeTeam' in siblingData) {
          const teamId = (siblingData as { homeTeam?: string }).homeTeam
          if (teamId) return { team: { equals: teamId } }
        }
        return false
      },
    },

    {
      name: 'awayTeam',
      label: 'away Team ',
      type: 'relationship',
      relationTo: 'teams',
      required: true,
      hasMany: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'awayPlayers',
      label: 'Away Team Starting XI',
      type: 'relationship',
      relationTo: 'players',
      hasMany: true,
      admin: {
        position: 'sidebar',
        condition: (data) => Boolean(data.awayTeam),
      },
      filterOptions: ({ siblingData }) => {
        // Type-safe access to awayTeam
        if (siblingData && typeof siblingData === 'object' && 'awayTeam' in siblingData) {
          const teamId = (siblingData as { awayTeam?: string }).awayTeam
          if (teamId) return { team: { equals: teamId } }
        }
        return false
      },
    },

    {
      name: 'awayPlayersSubstitutes',
      label: 'Away Team Substitutes',
      type: 'relationship',
      relationTo: 'players',
      hasMany: true,
      admin: {
        position: 'sidebar',
        condition: (data) => Boolean(data.awayTeam),
      },
      filterOptions: ({ siblingData }) => {
        // Type-safe access to awayTeam
        if (siblingData && typeof siblingData === 'object' && 'awayTeam' in siblingData) {
          const teamId = (siblingData as { awayTeam?: string }).awayTeam
          if (teamId) return { team: { equals: teamId } }
        }
        return false
      },
    },

    {
      name: 'awayCaptain',
      label: 'Away Team Captain',
      type: 'relationship',
      relationTo: 'players',
      required: false,
      admin: {
        condition: (data) => Boolean(data.awayPlayers?.length),
        position: 'sidebar',
      },
      filterOptions: ({ siblingData }) => {
        // Type-safe access to awayTeam
        if (siblingData && typeof siblingData === 'object' && 'awayTeam' in siblingData) {
          const teamId = (siblingData as { awayTeam?: string }).awayTeam
          if (teamId) return { team: { equals: teamId } }
        }
        return false
      },
    },
    {
      name: 'venue',
      type: 'text',
      required: true,
    },
    {
      name: 'week',
      type: 'number',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        {
          label: 'Upcoming',
          value: 'upcoming',
        },
        {
          label: 'Running',
          value: 'running',
        },
        {
          label: 'Completed',
          value: 'completed',
        },
      ],
      defaultValue: 'upcoming',
      required: true,
    },
    {
      name: 'scoreHome',
      label: 'Home Team Score',
      type: 'number',
      required: false,
    },
    {
      name: 'scoreAway',
      label: 'Away Team Score',
      type: 'number',
      required: false,
    },
    {
      name: 'referee',
      type: 'text',
      required: false,
    },
    {
      name: 'assistantReferee1',
      type: 'text',
      required: false,
    },
    {
      name: 'assistantReferee2',
      type: 'text',
      required: false,
    },
    {
      name: 'fourthOfficial',
      type: 'text',
      required: false,
    },
  ],
  timestamps: true,
}

export default Match

//new code embedded for match events
// {
//   name: 'events',
//   type: 'array',
//   label: 'Match Events',
//   access: {
//     read: () => true,
//   },
//   fields: [
//     {
//       name: 'eventType',
//       type: 'select',
//       required: true,
//       options: [
//         { label: 'Goal', value: 'goal' },
//         { label: 'Yellow Card', value: 'yellow_card' },
//         { label: 'Red Card', value: 'red_card' },
//         { label: 'Substitution In', value: 'sub_in' },
//         { label: 'Substitution Out', value: 'sub_out' },
//       ],
//     },
//     {
//       name: 'team',
//       type: 'relationship',
//       relationTo: 'teams',
//       required: true,
//       filterOptions: ({ data: match }) => {
//         const homeID = match?.homeTeam?.id || match?.homeTeam
//         const awayID = match?.awayTeam?.id || match?.awayTeam

//         return homeID && awayID ? { id: { in: [homeID, awayID] } } : false
//       },
//     },

//     {
//       name: 'player',
//       type: 'relationship',
//       relationTo: 'players',
//       required: true,
//       filterOptions: ({ data: match, siblingData }) => {
//         if (!siblingData || typeof siblingData !== 'object' || !('team' in siblingData)) {
//           return false
//         }

//         const teamID =
//           typeof siblingData.team === 'object' && siblingData.team !== null
//             ? (siblingData.team as { id: string }).id
//             : siblingData.team
//         if (!teamID || !match) return false

//         const isHomeTeam = teamID === (match.homeTeam?.id || match.homeTeam)

//         const players = isHomeTeam ? match.homePlayers || [] : match.awayPlayers || []

//         const playerIDs = players
//           .map((p: { id?: string } | string) => (typeof p === 'string' ? p : p?.id))
//           .filter(Boolean)

//         return playerIDs.length ? { id: { in: playerIDs } } : false
//       },
//     },

//     {
//       name: 'minute',
//       type: 'number',
//       required: true,
//       min: 1,
//       max: 120,
//     },
//   ],

// },
