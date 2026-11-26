import { ImageTag as ScrivitoImageTag } from 'scrivito'
import { UsesAi } from '../../Objs/Image/ImageObjClass'
import AiGeneratedBadge from '../../assets/images/AI_Badges/LABEL_AI GENERATED_black.svg'
import AiModifiedBadge from '../../assets/images/AI_Badges/LABEL_AI MODIFIED_black.svg'

const aiBadges: Partial<Record<UsesAi, { src: string; alt: string }>> = {
  modified: { src: AiModifiedBadge, alt: 'Modified using AI' },
  generated: { src: AiGeneratedBadge, alt: 'Generated using AI' },
}

export function ImageTag({
  usesAi,
  ...imageTagProps
}: Parameters<typeof ScrivitoImageTag>[0] & { usesAi?: UsesAi | null }) {
  const badge = usesAi ? aiBadges[usesAi] : undefined

  return (
    <div className="image-ai-badge">
      <ScrivitoImageTag {...imageTagProps} />
      {badge && (
        <img
          className="image-ai-badge__badge"
          src={badge.src}
          alt={badge.alt}
        />
      )}
    </div>
  )
}
