import { Brand } from '@/components/brand'
import { Cast } from '@/components/day-night/actors'
import { Dark, Hero, LayerScreen, Morning, Whole } from '@/components/day-night/screens'
import { SunCord } from '@/components/day-night/sun-cord'
import { Tools } from '@/components/tools'
import { layers } from '@/content/layers'
import { netkoCloud } from '@/content/links'
import { useDayNight } from '@/hooks/use-day-night'
import { STOPS } from '@/lib/day-night/timeline'

export function LandingPage() {
  const page = useDayNight()

  return (
    <main ref={page}>
      <SunCord />
      <div className="show">
        <div className="stage">
          <Brand />
          <a className="door" href={netkoCloud}>
            netko.cloud
          </a>
          <i className="ruler" />
          <Cast />
          <Hero />
          <Dark />
          {layers.map((layer) => (
            <LayerScreen key={layer.id} layer={layer} />
          ))}
          <Whole />
          <Morning />
        </div>
        {STOPS.map((stop) => (
          <i key={stop} className="stop" style={{ top: `${stop * 100}svh` }} />
        ))}
      </div>
      <Tools />
    </main>
  )
}
