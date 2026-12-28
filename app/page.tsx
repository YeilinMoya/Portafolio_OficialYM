import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/sections/hero'
import { Projects } from '@/components/sections/projects'
import { SiteHeader } from '@/components/layout/site-header'
import { SkipLink } from '@/components/layout/skip-link'
import { StackSection } from '@/components/sections/stack'

export default function Page() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <Projects />
        <StackSection />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
