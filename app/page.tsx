import { Guestbook } from 'app/components/guestbook'
import {
  Certificates,
  Contact,
  Hero,
  Highlights,
  Stack,
  Ticker,
  Vita,
  Work,
} from 'app/components/sections'

export default function Page() {
  return (
    <>
      <Hero />
      <Ticker />
      <Highlights />
      <Work />
      <Stack />
      <Vita />
      <Certificates />
      <Guestbook />
      <Contact />
    </>
  )
}
