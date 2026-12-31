import { Brand } from '@/components/brand'
import { Laptop } from '@/components/laptop'

export function MissingPage() {
  return (
    <main className="missing">
      <Brand />
      <Laptop colour="purple" isOnLight />
      <h1>Page not found</h1>
      <a href="/">Go to the homepage</a>
    </main>
  )
}
