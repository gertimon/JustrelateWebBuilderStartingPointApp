import { useEffect, useState } from 'react'
import { canonicalUrl } from 'src/utils/canonicalUrl'

export function StagingBanner() {
  const [isStaging, setIsStaging] = useState(false)

  useEffect(() => {
    const canonical = canonicalUrl()
    setIsStaging(!!canonical && window.location.origin !== canonical)
  }, [])

  if (!isStaging) return null

  return (
    <div className="staging-banner" role="status">
      Test-/Staging-System
    </div>
  )
}
