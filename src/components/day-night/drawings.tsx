import type { ThingProps } from '@/types'

const line = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export function Mug() {
  return (
    <svg className="mug" viewBox="0 0 120 130">
      <g fill="none" stroke="var(--ink)" {...line}>
        <path strokeWidth="7" d="M34 34c-8-9 8-15 0-26M58 34c-8-9 8-15 0-26" />
        <path strokeWidth="10" d="M80 62h10a17 17 0 0 1 0 38H80" />
        <path
          fill="#f6c400"
          strokeWidth="7"
          d="M8 48h76v52a24 24 0 0 1-24 24H32a24 24 0 0 1-24-24z"
        />
      </g>
    </svg>
  )
}

function Sheet() {
  return (
    <svg className="thing page" viewBox="0 0 120 150">
      <path
        d="M18 6h64l32 32v94a12 12 0 0 1-12 12H18A12 12 0 0 1 6 132V18A12 12 0 0 1 18 6z"
        fill="#fff"
        stroke="#000"
        strokeWidth="7"
        {...line}
      />
      <path d="M82 6v32h32" fill="none" stroke="#000" strokeWidth="7" {...line} />
      <g strokeWidth="10" strokeLinecap="round">
        <path stroke="#ee8d5a" d="M28 58h64" />
        <path stroke="#ff9fc4" d="M28 80h64" />
        <path stroke="#ee8d5a" d="M28 102h64" />
        <path stroke="#ff9fc4" d="M28 124h36" />
      </g>
    </svg>
  )
}

function Cursor() {
  const arrow = 'M22 8v96l25-22 16 38 21-9-16-37h34z'
  return (
    <svg className="thing cursor" viewBox="0 0 120 130">
      <g strokeLinejoin="round">
        <path d={arrow} fill="none" stroke="var(--ground)" strokeWidth="26" />
        <path d={arrow} fill="var(--ink)" stroke="var(--ink)" strokeWidth="12" />
      </g>
    </svg>
  )
}

function Ask() {
  return (
    <svg className="thing ask" viewBox="0 0 140 120">
      <path
        d="M30 10h62a22 22 0 0 1 22 22v26l16 28-32-6H30A22 22 0 0 1 8 58V32A22 22 0 0 1 30 10z"
        fill="var(--ink)"
        stroke="var(--ink)"
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path
        d="M47 34c0-18 29-18 29 0 0 12-14 10-14 20"
        fill="none"
        stroke="var(--ground)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx="62" cy="68" r="6.5" fill="var(--ground)" />
    </svg>
  )
}

function Skid() {
  return (
    <svg className="thing skid" viewBox="0 0 120 60">
      <path
        d="M50 14h60M10 46h100"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  )
}

const DRAWINGS = { page: Sheet, cursor: Cursor, ask: Ask, skid: Skid }

export function Thing({ name }: ThingProps) {
  const Drawing = DRAWINGS[name]
  return <Drawing />
}
