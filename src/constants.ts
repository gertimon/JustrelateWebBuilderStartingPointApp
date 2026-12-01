import type { ClassPickerItem } from 'src/Components/ScrivitoExtensions/ClassPicker/ClassPicker'

export const backgroundColors = [
  'primary',
  'secondary',
  'white',
  'light-grey',
  'middle-grey',
  'dark-grey',
  'transparent',
  'success',
  'info',
  'warning',
  'danger',
] as const

const backgroundColorTitles: Record<(typeof backgroundColors)[number], string> =
  {
    primary: 'Primary color',
    secondary: 'Secondary color',
    white: 'White',
    'light-grey': 'Light grey',
    'middle-grey': 'Grey',
    'dark-grey': 'Dark grey',
    transparent: 'Transparent',
    success: 'Success',
    info: 'Info',
    warning: 'Warning',
    danger: 'Danger',
  }

export const backgroundColorPickerItems: ClassPickerItem[] =
  backgroundColors.map((key) => ({
    key,
    cssClass: `bg-${key}`,
    title: backgroundColorTitles[key],
  }))

export const highlightColors = [
  'primary',
  'secondary',
  'success',
  'info',
  'warning',
  'danger',
] as const

const highlightColorTitles: Record<(typeof highlightColors)[number], string> = {
  primary: 'Primary color',
  secondary: 'Secondary color',
  success: 'Success',
  info: 'Info',
  warning: 'Warning',
  danger: 'Danger',
}

export const highlightColorPickerItems: ClassPickerItem[] = highlightColors.map(
  (key) => ({
    key,
    cssClass: `bg-${key}`,
    title: highlightColorTitles[key],
  }),
)
