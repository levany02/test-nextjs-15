import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import FeaturedPosts from "@/components/featured-posts"
import CategoryGrid from "@/components/category-grid"
import Newsletter from "@/components/newsletter"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <FeaturedPosts />
      <CategoryGrid />
      <Newsletter />
      <Footer />
    </main>
  )
}
