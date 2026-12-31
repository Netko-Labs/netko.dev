import { LandingPage } from '@/components/landing-page'
import { MissingPage } from '@/components/missing-page'
import type { PageProps } from '@/types'

export default function App({ page }: PageProps) {
  return page.kind === 'home' ? <LandingPage /> : <MissingPage />
}
