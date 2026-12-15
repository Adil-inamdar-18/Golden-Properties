import HeroSection from '../components/home/HeroSection'
import StatisticsSection from '../components/home/StatisticsSection'
import PropertyCategories from '../components/home/PropertyCategories'
import ExploreProperties from '../components/home/ExploreProperties'
import WhyChooseUs from '../components/home/WhyChooseUs'
import LocationHighlights from '../components/home/LocationHighlights'
import BrandIntroduction from '../components/home/BrandIntroduction'
import FeaturedPropertyShowcase from '../components/home/FeaturedPropertyShowcase'
import HorizontalStory from '../components/home/HorizontalStory'
import FinalCta from '../components/home/FinalCta'
import HomeServices from '../components/home/HomeServices'
import PropertyInsights from '../components/home/PropertyInsights'

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatisticsSection />
      <BrandIntroduction />
      <PropertyCategories />
      <FeaturedPropertyShowcase />
      <HorizontalStory />
      <ExploreProperties />
      <WhyChooseUs />
      <HomeServices />
      <LocationHighlights />
      <PropertyInsights />
      <FinalCta />
    </>
  )
}
