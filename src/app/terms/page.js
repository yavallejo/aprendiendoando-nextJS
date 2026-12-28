import { TextPage } from '@/components/TextPage'

export const metadata = {
  title: 'Términos de uso',
  description:
    'Condiciones de uso de aprendiendoando.com, sus tutoriales y sus juegos.',
  alternates: { canonical: 'https://www.aprendiendoando.com/terms' },
}

export default function TermsPage() {
  return <TextPage page="terms" />
}
