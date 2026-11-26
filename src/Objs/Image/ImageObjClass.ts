import { provideObjClass } from 'scrivito'

export const usesAiValues = ['no', 'modified', 'generated'] as const
export type UsesAi = (typeof usesAiValues)[number]

export const Image = provideObjClass('Image', {
  attributes: {
    alternativeText: 'string',
    blob: 'binary',
    tags: 'stringlist',
    usesAi: ['enum', { values: usesAiValues }],
  },
})

export type ImageInstance = InstanceType<typeof Image> & {
  objClass(): 'Image'
}

export function isImage(input: unknown): input is ImageInstance {
  return input instanceof Image
}
