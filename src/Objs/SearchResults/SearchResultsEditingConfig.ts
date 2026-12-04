import { provideEditingConfig } from 'scrivito'
import { SearchResults } from './SearchResultsObjClass'
import {
  defaultPageEditingConfigAttributes,
  defaultPageInitialContent,
  defaultPageProperties,
  defaultPagePropertiesGroups,
  defaultPageValidations,
} from 'src/Objs/defaultPageEditingConfig'
import { SectionWidget } from 'src/Widgets/SectionWidget/SectionWidgetClass'

provideEditingConfig(SearchResults, {
  title: 'Search results',
  descriptionForContent: () =>
    'Add this page once per site, e.g. under "/search". The navigation search links to it and appends the search term as a "q" URL parameter.',
  attributes: defaultPageEditingConfigAttributes,
  properties: defaultPageProperties,
  propertiesGroups: defaultPagePropertiesGroups,
  initialContent: { ...defaultPageInitialContent, body: [new SectionWidget()] },
  validations: defaultPageValidations,
})
