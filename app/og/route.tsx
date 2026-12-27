import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

const fontDir = join(process.cwd(), 'app/og/fonts')

const RAY_ANGLES = [6, 18, 31, 45, 60, 76]

export async function GET(request: Request) {
  let url = new URL(request.url)
  let title = url.searchParams.get('title') || 'Islam Asous'
  const [semibold, mono] = await Promise.all([
    readFile(join(fontDir, 'Geist-SemiBold.ttf')),
    readFile(join(fontDir, 'GeistMono-Regular.ttf')),
  ])

  return new ImageResponse(
    (
      <div tw="flex w-full h-full bg-white" style={{ fontFamily: 'Geist' }}>
        <div tw="flex relative w-[420px] h-full overflow-hidden" style={{ borderRight: '1px solid #000' }}>
          {RAY_ANGLES.map((angle) => (
            <div
              key={angle}
              tw="flex absolute bg-black"
              style={{
                right: 0,
                bottom: 0,
                width: 1400,
                height: 2,
                transformOrigin: '100% 50%',
                transform: `rotate(${angle}deg)`,
              }}
            />
          ))}
        </div>
        <div tw="flex flex-col flex-1 justify-between px-14 py-12">
          <div tw="flex justify-end text-[20px]" style={{ fontFamily: 'Geist Mono' }}>
            NEW GRAD · DEC 2026 · NEW YORK
          </div>
          <div tw="flex flex-col">
            <div tw="flex text-[92px] uppercase" style={{ lineHeight: 0.9, letterSpacing: '-0.05em' }}>
              {title}
            </div>
            <div
              tw="flex text-[92px]"
              style={{
                lineHeight: 0.95,
                letterSpacing: '-0.045em',
                color: '#fff',
                textShadow:
                  '2px 0 0 #000, -2px 0 0 #000, 0 2px 0 #000, 0 -2px 0 #000, 1.5px 1.5px 0 #000, -1.5px 1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px -1.5px 0 #000',
              }}
            >
              Software engineer
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Geist', data: semibold, weight: 600, style: 'normal' },
        { name: 'Geist Mono', data: mono, weight: 400, style: 'normal' },
      ],
    }
  )
}
