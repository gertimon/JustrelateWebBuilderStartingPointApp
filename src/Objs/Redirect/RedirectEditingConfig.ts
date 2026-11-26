import { provideEditingConfig } from 'scrivito'
import redirectObjIcon from './thumbnail.svg'
import { Redirect } from './RedirectObjClass'

provideEditingConfig(Redirect, {
  title: 'Redirect',
  thumbnail: redirectObjIcon,
  hideInSelectionDialogs: true,
  attributes: {
    title: {
      title: 'Title',
      description: 'Limit to 55 characters.',
    },
    destination: {
      title: 'Link',
    },
    requireLogin: {
      title: 'Require user login?',
      description:
        'If checked, the user must be logged in to see the target page.',
    },
  },
  properties: ['title', 'destination', 'requireLogin'],
  validations: [
    [
      'destination',
      (destination) => {
        if (!destination) {
          return {
            message: 'The target must be set.',
            severity: 'error',
          }
        }
      },
    ],
  ],
})
