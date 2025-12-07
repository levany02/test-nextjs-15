import { Card } from "@/components/ui/card"

const categories = [
  {
    name: "Nature & Landscapes",
    description: "Mountains, forests, and natural wonders",
    color: "bg-gradient-to-br from-green-100 to-green-50",
    textColor: "text-green-900",
  },
  {
    name: "Cultural Heritage",
    description: "Traditions, architecture, and history",
    color: "bg-gradient-to-br from-orange-100 to-orange-50",
    textColor: "text-orange-900",
  },
  {
    name: "Urban Adventures",
    description: "Cities, food, and modern experiences",
    color: "bg-gradient-to-br from-blue-100 to-blue-50",
    textColor: "text-blue-900",
  },
  {
    name: "Beach & Ocean",
    description: "Coastal getaways and island paradises",
    color: "bg-gradient-to-br from-cyan-100 to-cyan-50",
    textColor: "text-cyan-900",
  },
]

export default function CategoryGrid() {
  return (
    <section id="destinations" className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Explore by Category</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Find travel stories tailored to your interests and travel style
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category, idx) => (
            <Card key={idx} className={`p-8 cursor-pointer hover:shadow-md transition-shadow ${category.color}`}>
              <h3 className={`text-2xl font-bold mb-2 ${category.textColor}`}>{category.name}</h3>
              <p className={`${category.textColor} opacity-75`}>{category.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
