import { TextPage } from '@/components/TextPage'

export const metadata = {
  title: 'Sobre mí',
  description:
    'Yan Vallejo, desarrollador web con más de 13 años de experiencia y creador de AprendiendoAndo.',
  alternates: { canonical: 'https://www.aprendiendoando.com/about' },
}

export default function AboutPage() {
  return <TextPage page="about" />
}
