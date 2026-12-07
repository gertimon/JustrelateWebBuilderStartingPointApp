import { configureContentBrowser, Obj } from 'scrivito'

export function configureScrivitoContentBrowser() {
  configureContentBrowser({
    filters: ({ _validObjClasses }) => {
      if (_validObjClasses?.[1]) return filtersForObjClasses(_validObjClasses)
      if (_validObjClasses?.[0]) return filterForObjClass(_validObjClasses[0])
      return defaultFilters()
    },
  })
}

interface FilterOption {
  field: string
  icon: string
  title: string
  value: string
}

function filterForObjClass(objClass: string) {
  return {
    _objClass: {
      options: {
        [objClass]: {
          ...filterOptionForObjClass(objClass),
          selected: true,
        },
      },
    },
  }
}

function filtersForObjClasses(objClasses: string[]) {
  return {
    _objClass: {
      options: {
        All: {
          title: 'All',
          icon: 'folder',
          field: '_objClass',
          value: objClasses,
          selected: true,
        },
        ...objClasses.reduce(
          (result, value) => {
            result[value] = filterOptionForObjClass(value)
            return result
          },
          {} as { [key: string]: FilterOption },
        ),
      },
    },
  }
}

function defaultFilters() {
  return {
    _objClass: {
      options: {
        All: {
          title: 'All',
          icon: 'folder',
          query: Obj.all(),
          selected: true,
        },
        Pages: groupFilter('Pages', 'sheet', PAGES),
        Binaries: groupFilter('Binaries', 'image', BINARIES),
        SpecialTypes: groupFilter('Special types', 'flag', SPECIAL_TYPES),
      },
    },
    _modification: {
      title: 'Changed',
      type: 'checkbox' as const,
      expanded: true,
      field: '_modification',
      options: {
        New: {
          value: 'new',
        },
        Edited: {
          value: 'edited',
        },
      },
    },
  }
}

function groupFilter(title: string, icon: string, objClasses: string[]) {
  return {
    title,
    icon,
    field: '_objClass',
    value: objClasses,
    options: objClasses.reduce(
      (result, value) => {
        result[value] = filterOptionForObjClass(value)
        return result
      },
      {} as { [key: string]: FilterOption },
    ),
  }
}

function filterOptionForObjClass(
  objClass: keyof typeof FILTER_PRESENTATIONS | string,
): FilterOption {
  const filterPresentation = isFilterPresentationsKey(objClass)
    ? FILTER_PRESENTATIONS[objClass]
    : {
        title: objClass,
        icon: 'question',
      }

  return { field: '_objClass', value: objClass, ...filterPresentation }
}

function isFilterPresentationsKey(
  objClass: string,
): objClass is keyof typeof FILTER_PRESENTATIONS {
  return Object.keys(FILTER_PRESENTATIONS).includes(objClass)
}

// Icons are listed at https://www.scrivito.com/js-sdk/configureContentBrowser#filter-definition
const FILTER_PRESENTATIONS = {
  AbTestGroup: { title: 'A/B test groups', icon: 'relation' },
  Campaign: { title: 'Campaigns', icon: 'flag' },
  Download: { title: 'Downloads', icon: 'pdf' },
  Homepage: { title: 'Homepage', icon: 'inbox' },
  Image: { title: 'Images', icon: 'image' },
  Page: { title: 'Standard pages', icon: 'sheet' },
  Redirect: { title: 'Redirects', icon: 'link' },
  Video: { title: 'Videos', icon: 'video' },
  SearchResults: { title: 'Search results', icon: 'search' },
}

const PAGES = ['Page', 'Homepage', 'Redirect']
const BINARIES = ['Image', 'Video', 'Download']
const SPECIAL_TYPES = ['Campaign', 'AbTestGroup', 'SearchResults']
