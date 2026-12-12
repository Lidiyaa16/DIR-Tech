import { createElement } from 'react'
import { ImageResponse } from 'next/og'
import OpenGraphImage, { size } from '@/components/site/open-graph-image'

export function GET() {
  return new ImageResponse(createElement(OpenGraphImage), size)
}
