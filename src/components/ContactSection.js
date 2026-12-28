'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useLanguage } from '@/components/LanguageProvider'
import { CheckCircle, AlertCircle } from 'lucide-react'

const fieldClass = 'h-12 rounded-[10px] bg-card'

export function ContactSection() {
  const { t, lang } = useLanguage()
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, lang }),
      })

      if (!response.ok) {
        throw new Error(t('contact.submitErrorClient'))
      }

      setSubmitStatus('success')
      setFormData({ name: '', email: '', company: '', message: '' })

      // GA4 conversion event: lead generated from contact form
      if (
        measurementId &&
        typeof window !== 'undefined' &&
        typeof window.gtag === 'function'
      ) {
        window.gtag('event', 'generate_lead', {
          send_to: measurementId,
          lead_source: 'contact_form',
        })
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-[clamp(4rem,9vw,8rem)]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 px-6 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5 lg:pr-12">
          <h2 className="text-[clamp(2rem,3.2vw,3rem)] leading-[1.05]">
            {t('home.contactTitle')}
          </h2>
          <p className="mt-4 max-w-[46ch] text-[1.0625rem] leading-[1.6] text-muted-foreground">
            {t('contact.intro')}
          </p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="font-medium">{t('contact.emailTitle')}</dt>
              <dd className="text-muted-foreground">{t('contact.emailSubtitle')}</dd>
            </div>
            <div>
              <dt className="font-medium">{t('contact.freelanceTitle')}</dt>
              <dd className="text-muted-foreground">{t('contact.freelanceSubtitle')}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-7">
          <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">{t('contact.labelName')}</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                  required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t('contact.placeholderName')}
                    className={fieldClass}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">{t('contact.labelEmail')}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                  required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('contact.placeholderEmail')}
                    className={fieldClass}
                  />
                </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="company">
              {t('contact.labelCompany')}{' '}
              <span className="text-muted-foreground">{t('contact.labelCompanyOptional')}</span>
            </Label>
            <Input
              id="company"
              name="company"
              type="text"
              value={formData.company}
              onChange={handleChange}
              placeholder={t('contact.placeholderCompany')}
              className={fieldClass}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">{t('contact.labelMessage')}</Label>
            <Textarea
              id="message"
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              placeholder={t('contact.placeholderMessage')}
              rows={5}
              className="resize-none rounded-[10px] bg-card"
            />
          </div>

          <div>
            {/* The live regions stay mounted so screen readers announce changes */}
            <div role="status">
              {submitStatus === 'success' && (
                <p className="mb-4 flex items-center gap-3 rounded-[10px] border border-green-700/40 bg-green-500/10 p-4 text-green-900 dark:text-green-300">
                  <CheckCircle size={20} aria-hidden className="shrink-0" />
                  {t('contact.success')}
                </p>
              )}
            </div>
            <div role="alert">
              {submitStatus === 'error' && (
                <p className="mb-4 flex items-center gap-3 rounded-[10px] border border-red-700/40 bg-red-500/10 p-4 text-red-800 dark:text-red-300">
                  <AlertCircle size={20} aria-hidden className="shrink-0" />
                  {t('contact.error')}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 w-full rounded-[10px] bg-[hsl(var(--accent-brand))] px-8 text-base text-[#0A2233] hover:bg-[hsl(var(--accent-brand))]/90 sm:w-auto"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full border-2 border-[#0A2233]/30 border-t-[#0A2233] motion-safe:animate-spin" />
                  {t('contact.sending')}
                </span>
              ) : (
                t('contact.submit')
              )}
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            {t('contact.consent')}{' '}
            <Link
              href="/privacy"
              className="rounded-sm underline underline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {t('contact.consentLink')}
            </Link>.
          </p>
        </form>
      </div>
    </section>
  )
}
