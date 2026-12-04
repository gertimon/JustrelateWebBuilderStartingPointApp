import { Obj } from 'scrivito'

const RESULTS_LIMIT = 20
const SUGGESTION_LIMIT = 8

// Obj classes that can opt out of this search feature via their own
// `excludeFromSearch` attribute. Classes not listed here (e.g. Homepage,
// Image, Video) don't have that attribute, so instances of those classes are
// always included.
const EXCLUDE_FROM_SEARCH_OBJ_CLASSES = ['Page', 'Download']

function searchableObjsForClass(objClass: string) {
  const search = Obj.where('_objClass', 'equals', objClass)
  return EXCLUDE_FROM_SEARCH_OBJ_CLASSES.includes(objClass)
    ? search.andNot('excludeFromSearch', 'equals', true)
    : search
}

// Each Obj class in `objClasses` is queried separately, since the classes
// configured in src/Objs/SearchResults/searchCategories.ts don't all share
// the same attributes (e.g. Image/Video have neither `title` nor
// `excludeFromSearch`), and Scrivito's strictSearchOperators rejects
// filtering on an attribute a queried class doesn't define.
export function searchResultsFor(query: string, objClasses: string[]): Obj[] {
  return objClasses
    .flatMap((objClass) =>
      searchableObjsForClass(objClass)
        .andFullTextOf('*', 'contains', query)
        .take(RESULTS_LIMIT),
    )
    .slice(0, RESULTS_LIMIT)
}

export function suggestFor(prefix: string, objClasses: string[]): string[] {
  return Obj.where('_objClass', 'equals', objClasses).suggest(prefix, {
    limit: SUGGESTION_LIMIT,
  })
}

export function findSearchResultsPage(): Obj | null {
  return Obj.where('_objClass', 'equals', 'SearchResults').first()
}
