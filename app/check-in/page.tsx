import { CheckInGlobe } from 'app/components/check-in-globe'
import { SectionBar } from 'app/components/section-bar'
import { pool, ensureSchema, toCheckIn, type CheckInRow, type CheckIn } from 'app/lib/db'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Check in' }

async function getCheckIns(): Promise<CheckIn[]> {
  try {
    await ensureSchema()
    const { rows } = await pool.query<CheckInRow>(
      'select id, name, message, location_label, lat, lng, color, created_at from check_ins order by created_at desc limit 1000'
    )
    return rows.map(toCheckIn)
  } catch {
    return []
  }
}

export default async function Page() {
  const checkIns = await getCheckIns()

  return (
    <div>
      <h1 className="sr-only">Check in</h1>
      <SectionBar index="☺" title="Where you from?" aside={`(${checkIns.length} pins)`} />
      <p className="title border-b-2 border-ink p-4 text-[clamp(1.25rem,2.2vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em] md:p-6">
        Click anywhere on the globe, drop a pin, and let me know where
        you&apos;re saying hi from.
      </p>
      <div className="p-4 md:p-6">
        <CheckInGlobe initialCheckIns={checkIns} />
      </div>
    </div>
  )
}
