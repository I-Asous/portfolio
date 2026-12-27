import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

// Geist (OFL), copied from the geist package so the image matches the site.
const fontDir = join(process.cwd(), 'app/og/fonts')

export async function GET(request: Request) {
  let url = new URL(request.url)
  let title = url.searchParams.get('title') || 'Islam Asous'
  const [black, mono] = await Promise.all([
    readFile(join(fontDir, 'Geist-Black.ttf')),
    readFile(join(fontDir, 'GeistMono-Regular.ttf')),
  ])

  return new ImageResponse(
    (
      <div
        tw="flex flex-col w-full h-full bg-white"
        style={{ border: '16px solid #0a0a0a', fontFamily: 'Geist Mono' }}
      >
        <div tw="flex items-center justify-between px-10 py-6 text-2xl" style={{ borderBottom: '6px solid #0a0a0a' }}>
          <div tw="flex items-center">
            <div tw="w-6 h-6 mr-4" style={{ backgroundColor: '#3d2bff' }} />
            ISLAM ASOUS
          </div>
          <div>SOFTWARE ENGINEER · AI & FULL-STACK</div>
        </div>
        <div tw="flex flex-1 items-end px-10 pb-10">
          <div
            tw="flex text-[120px] font-black uppercase"
            style={{ fontFamily: 'Geist', lineHeight: 0.85, letterSpacing: '-0.05em' }}
          >
            {title}
            <span style={{ color: '#3d2bff' }}>.</span>
          </div>
        </div>
        <div tw="flex px-10 py-5 text-2xl text-white" style={{ backgroundColor: '#3d2bff' }}>
          NEW YORK, NY · CUNY HUNTER · MULTI-AGENT SYSTEMS · REINFORCEMENT LEARNING
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Geist', data: black, weight: 900, style: 'normal' },
        { name: 'Geist Mono', data: mono, weight: 400, style: 'normal' },
      ],
    }
  )
}
