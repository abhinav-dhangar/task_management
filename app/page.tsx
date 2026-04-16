import { redirect } from 'next/navigation'
import Navbar from '@/components/landing/Navbar'
import HeroSection from '@/components/landing/HeroSection'
import FeaturesSection from '@/components/landing/FeaturesSection'
import ManifestoSection from '@/components/landing/ManifestoSection'
import PricingSection from '@/components/landing/PricingSection'
import Footer from '@/components/landing/Footer'

// If Supabase drops a ?code= here (wrong Site URL config), forward it to the callback
export default async function LandingPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>
}) {
  const params = await searchParams
  if (params.code) {
    redirect(`/api/auth/callback?code=${params.code}`)
  }

  return (
    <main>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <ManifestoSection />
      <PricingSection />
      <Footer />
    </main>
  )
}
