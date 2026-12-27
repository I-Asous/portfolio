import { Guestbook } from 'app/components/guestbook'
import { About, Certificates, Contact, Experience, Stack, Work } from 'app/components/sections'

export default function Page() {
  return (
    <>
      <h1 className="sr-only">Islam Asous, software engineer</h1>
      <About />
      <Work />
      <Experience />
      <Stack />
      <Certificates />
      <Guestbook />
      <Contact />
    </>
  )
}
