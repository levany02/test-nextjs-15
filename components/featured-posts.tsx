import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const posts = [
  {
    id: 1,
    title: "Iceland's Hidden Waterfalls",
    excerpt: "Discover the most breathtaking waterfalls hidden in Iceland's remote landscapes",
    image: "/iceland-waterfall.jpg",
    date: "Dec 5, 2024",
    readTime: "8 min",
    category: "Nature",
  },
  {
    id: 2,
    title: "Ancient Streets of Kyoto",
    excerpt: "Wander through centuries of tradition in Japan's most cultural city",
    image: "/kyoto-temple-japan.jpg",
    date: "Dec 1, 2024",
    readTime: "6 min",
    category: "Culture",
  },
  {
    id: 3,
    title: "Sailing the Greek Islands",
    excerpt: "Experience Mediterranean bliss island hopping through Greece's stunning archipelago",
    image: "/greek-islands-sea.jpg",
    date: "Nov 28, 2024",
    readTime: "7 min",
    category: "Adventure",
  },
]

export default function FeaturedPosts() {
  return (
    <section id="stories" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Featured Stories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Handpicked travel narratives and insights from our latest expeditions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card
              key={post.id}
              className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <div className="h-56 bg-cover bg-center" style={{ backgroundImage: `url(${post.image})` }} />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">{post.category}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                  <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80">
                    Read More <ArrowRight size={16} className="ml-2" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
