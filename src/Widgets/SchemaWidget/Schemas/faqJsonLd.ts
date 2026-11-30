import { FaqItemWidgetInstance } from 'src/Widgets/FaqItemWidget/FaqItemWidgetClass'
import { SchemaWidgetInstance } from '../SchemaWidgetClass'

export const faqProperties = ['faqItems']

export const faqJson = (data: SchemaWidgetInstance) => {
  const faqItems = data.get('faqItems') as FaqItemWidgetInstance[]

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.get('question'),
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.get('answer'),
      },
    })),
  }
}
