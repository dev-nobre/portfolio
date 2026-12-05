import { useLocale } from './locale-context'
import type { Locale } from './locales'
import { en } from './messages/en'
import { pt, type Messages } from './messages/pt'

const messages: Record<Locale, Messages> = { pt, en }

export function useMessages() {
  return messages[useLocale()]
}
