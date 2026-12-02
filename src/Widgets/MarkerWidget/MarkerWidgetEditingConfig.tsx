import {
  canEdit,
  isComparisonActive,
  provideEditingConfig,
  Widget,
} from 'scrivito'
import { MarkerWidget } from './MarkerWidgetClass'
import { AddressToLocation } from './AddressToLocation'
import { ClassPicker } from 'src/Components/ScrivitoExtensions/ClassPicker/ClassPicker'
import { highlightColorPickerItems } from 'src/constants'

provideEditingConfig(MarkerWidget, {
  title: 'Marker',
  attributes: {
    address: { title: 'Address' },
    content: { title: 'Content' },
    color: { title: 'Color' },
  },
  properties: [
    'headline',
    'content',
    [
      'color',
      {
        component: ({ widget }: { widget: Widget }) => (
          <ClassPicker
            attributeValue={widget.get('color')}
            items={highlightColorPickerItems}
            readOnly={!canEdit(widget.obj()) || isComparisonActive()}
            options={{ text: 'Lorem', size: 'medium' }}
            updateAttributeValue={(color: string) => widget.update({ color })}
          />
        ),
      },
    ],
    'link',
  ],
  propertiesGroups: [
    {
      title: 'Marker',
      key: 'address-to-location',
      component: AddressToLocation,
    },
  ],
  initialContent: {
    address: '',
    color: 'primary',
  },
  validations: [
    [
      'address',
      (address) => {
        if (!address || (address as string).trim().length === 0) {
          return {
            message: 'Address is required.',
            severity: 'error',
          }
        }
        return null
      },
    ],
    [
      'lat',
      (lat) => {
        if (!Number.isFinite(lat as number)) {
          return {
            message:
              "Latitude is required. Enter a valid address and click 'Get Location' to fetch latitude and longitude.",
            severity: 'error',
          }
        }
        return null
      },
    ],
    [
      'lon',
      (lon) => {
        if (!Number.isFinite(lon as number)) {
          return {
            message:
              "Longitude is required. Enter a valid address and click 'Get Location' to fetch latitude and longitude.",
            severity: 'error',
          }
        }
        return null
      },
    ],
  ],
})
