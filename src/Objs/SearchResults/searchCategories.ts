export type SearchCategory = {
  title: string
  objClasses: string[]
}

const PAGES: SearchCategory = {
  title: 'Pages',
  objClasses: ['Page', 'Homepage'],
}

export const IMAGES_AND_VIDEOS: SearchCategory = {
  title: 'Images & Videos',
  objClasses: ['Image', 'Video'],
}

const DOWNLOADS: SearchCategory = {
  title: 'Downloads',
  objClasses: ['Download'],
}

export const ALL_CATEGORY: SearchCategory = {
  title: 'All',
  objClasses: [
    ...PAGES.objClasses,
    ...IMAGES_AND_VIDEOS.objClasses,
    ...DOWNLOADS.objClasses,
  ],
}

// Configures which Obj classes show up in the search page's category tabs
// (and, combined as "All", in the Navigation quick search). Add a category
// here to make more Obj classes searchable.
export const SEARCH_CATEGORIES: SearchCategory[] = [
  ALL_CATEGORY,
  PAGES,
  IMAGES_AND_VIDEOS,
  DOWNLOADS,
]
