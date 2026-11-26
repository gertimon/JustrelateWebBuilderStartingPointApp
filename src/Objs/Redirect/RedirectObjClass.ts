import { provideObjClass } from 'scrivito'

export const Redirect = provideObjClass('Redirect', {
  attributes: {
    title: 'string',
    destination: 'link',
    requireLogin: 'boolean',
  },
})

export type RedirectInstance = InstanceType<typeof Redirect> & {
  objClass(): 'Redirect'
}

export function isRedirect(input: unknown): input is RedirectInstance {
  return input instanceof Redirect
}
