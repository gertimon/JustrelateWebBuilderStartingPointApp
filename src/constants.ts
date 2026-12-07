import type { ClassPickerItem } from 'src/Components/ScrivitoExtensions/ClassPicker/ClassPicker'

// keys must match a color/background defined in colors.scss (utils/colors.scss)
const backgroundColorTitles = {
  transparent: 'Transparent',
  primary: 'Primary color',
  secondary: 'Secondary color',
  white: 'White',
  'light-grey': 'Light grey',
  'middle-grey': 'Grey',
  'dark-grey': 'Dark grey',
  success: 'Success',
  info: 'Info',
  warning: 'Warning',
  danger: 'Danger',
} as const

export const backgroundColors = Object.keys(
  backgroundColorTitles,
) as (keyof typeof backgroundColorTitles)[]

export const backgroundColorPickerItems: ClassPickerItem[] =
  backgroundColors.map((key) => ({
    key,
    cssClass: `bg-${key}`,
    title: backgroundColorTitles[key],
  }))

export const highlightColorTitles = {
  primary: 'Primary color',
  secondary: 'Secondary color',
  success: 'Success',
  info: 'Info',
  warning: 'Warning',
  danger: 'Danger',
} as const

export const highlightColors = Object.keys(
  highlightColorTitles,
) as (keyof typeof highlightColorTitles)[]

export const highlightColorPickerItems: ClassPickerItem[] = highlightColors.map(
  (key) => ({
    key,
    cssClass: `bg-${key}`,
    title: highlightColorTitles[key],
  }),
)
