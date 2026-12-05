import * as m from 'motion/react-m'
import FeaturedProjects from '../components/home/FeaturedProjects'
import FocusAreas from '../components/home/FocusAreas'
import HeroSection from '../components/home/HeroSection'
import KnowledgePreview from '../components/home/KnowledgePreview'
import { gridStagger } from '../components/motion/variants'

function HomePage() {
  return (
    <div className="flex flex-1 flex-col justify-center pb-4">
      <HeroSection />
      <m.div
        variants={gridStagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-12 py-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-0"
      >
        <FocusAreas />
        <FeaturedProjects />
        <KnowledgePreview />
      </m.div>
    </div>
  )
}

export default HomePage
