import { Obj, connect, uiContext } from 'scrivito'
import { getMetadata } from '../../utils/getMetadata'
import './SocialCardPreviews.css'

export const OpenGraphPreview = connect(({ obj }: { obj: Obj }) => {
  const { theme } = uiContext() || { theme: null }
  if (!theme) return null

  return (
    <div className={`social-card-preview scrivito_${theme}`}>
      <div className="card og-card">
        <div className="social-card-img">
          <OptionalImage src={lookupMetadata(obj, 'og:image')} />
        </div>
        <div className="card-text">
          <h5>{lookupMetadata(obj, 'og:title')}</h5>
          <p>{lookupMetadata(obj, 'og:description')}</p>
        </div>
      </div>
    </div>
  )
})

function OptionalImage({ src }: { src: string }) {
  if (!src) return null

  return <img src={src} alt="seo-card-preview-img" />
}

function lookupMetadata(obj: Obj, value: string) {
  const metadata = getMetadata(obj)

  const ogData = metadata.find((x) => x.property === value)
  if (ogData) return ogData.content

  return ''
}
