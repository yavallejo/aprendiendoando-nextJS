import { TextPage } from '@/components/TextPage'

export const metadata = {
  title: 'Política de privacidad y cookies',
  description:
    'Qué datos trata aprendiendoando.com, para qué, y cómo ejercer tus derechos.',
  alternates: { canonical: 'https://www.aprendiendoando.com/privacy' },
}

export default function PrivacyPage() {
  return <TextPage page="privacy" />
}
