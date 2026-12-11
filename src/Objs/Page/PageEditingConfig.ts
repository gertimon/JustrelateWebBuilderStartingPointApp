import { provideEditingConfig } from 'scrivito'
import { Page } from './PageObjClass'
import {
  defaultPageEditingConfigAttributes,
  defaultPageInitialContent,
  defaultPageProperties,
  defaultPagePropertiesGroups,
  defaultPageValidations,
} from 'src/Objs/defaultPageEditingConfig'
import Thumbnail from './thumbnail.svg'
import { SectionWidget } from 'src/Widgets/SectionWidget/SectionWidgetClass'

provideEditingConfig(Page, {
  title: 'Page',
  thumbnail: Thumbnail,
  attributes: {
    ...defaultPageEditingConfigAttributes,
  },
  properties: [...defaultPageProperties],
  propertiesGroups: [...defaultPagePropertiesGroups],
  initialContent: { ...defaultPageInitialContent, body: [new SectionWidget()] },
  validations: defaultPageValidations,
})
