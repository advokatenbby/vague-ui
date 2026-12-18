

export type CardVariant =
  | 'default'
  | 'outlined'
  | 'elevated'
  | 'ghost'

export interface CardProps {
  width?: string
  height?: string
  padding?: string
  gap?: string
  radius?: string
  variant?: CardVariant
  clickable?: boolean
}

