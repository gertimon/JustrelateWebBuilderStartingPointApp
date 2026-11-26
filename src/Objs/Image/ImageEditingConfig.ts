import { provideEditingConfig } from 'scrivito'
import { Image } from './ImageObjClass'

provideEditingConfig(Image, {
  title: 'Image',
  attributes: {
    alternativeText: {
      title: 'Alternative text',
      description:
        'Text that helps visually impaired users understand the purpose or function of the image.' +
        ' Leave empty if only decorative.' +
        ' See https://www.w3.org/WAI/tutorials/images/decision-tree/',
    },
    tags: {
      title: 'Tags',
      description: 'Make it easier to find this image by adding some tags.',
    },
    usesAi: {
      title: 'Uses AI',
      description:
        'Indicates whether this image was generated or modified using AI,' +
        ' so the required EU AI label is shown automatically wherever the' +
        ' image is used.',
      values: [
        { value: 'no', title: 'No' },
        { value: 'modified', title: 'Modified using AI' },
        { value: 'generated', title: 'Generated using AI' },
      ],
    },
  },
  properties: ['alternativeText', 'tags', 'usesAi'],
})
