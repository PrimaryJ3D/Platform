import { template as guideLink } from './guide-link'
import { template as newsletterConfirmation } from './newsletter-confirmation'
import { template as contactAcknowledgement } from './contact-acknowledgement'
import { template as contactTeamAlert } from './contact-team-alert'
import type { ComponentType } from 'react'

export interface TemplateEntry {
  component: ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  displayName?: string
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail when set. */
  to?: string
}

/**
 * Template registry — maps template names to their React Email components.
 * Import and register new templates here after creating them in this directory.
 *
 * Example:
 *   import { template as welcomeTemplate } from './welcome'
 *   // then add to TEMPLATES: 'welcome': welcomeTemplate
 */
export const TEMPLATES: Record<string, TemplateEntry> = {
  'guide-link': guideLink,
  'newsletter-confirmation': newsletterConfirmation,
  'contact-acknowledgement': contactAcknowledgement,
  'contact-team-alert': contactTeamAlert,
}
