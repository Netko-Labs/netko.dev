import type { LaptopProps } from '@/types'

export function Laptop({ colour, isOnLight = false, isShut = false }: LaptopProps) {
  return (
    <span
      className={`nk ${colour}${isOnLight ? ' on-light' : ''}`}
      data-shut={isShut ? '' : undefined}
      aria-hidden="true"
    >
      <span className="nk-lid">
        <span className="nk-screen">
          <span className="nk-eyes">
            <s />
            <s />
          </span>
        </span>
      </span>
    </span>
  )
}
