import { Hero } from "@/components/landing/hero"
import { Features } from "@/components/landing/features"
import { Audience } from "@/components/landing/audience"
import { HowItWorks } from "@/components/landing/how-it-works"
import { SignupForm } from "@/components/landing/signup-form"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <Audience />
      <HowItWorks />
      <SignupForm />
      <Footer />
    </main>
  )
}
