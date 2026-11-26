import { isImage, UsesAi } from 'src/Objs/Image/ImageObjClass'

export function usesAiForObj(image: unknown): UsesAi {
  if (!isImage(image)) return 'no'

  return (image.get('usesAi') as UsesAi | null) || 'no'
}
