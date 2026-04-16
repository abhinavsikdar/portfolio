import { Database, TrendingUp, Lightbulb } from "lucide-react"

const skills = [
  {
    icon: Database,
    title: "Advanced Excel",
    description: "Expert in data organization, analysis, and creating efficient spreadsheet solutions"
  },
  {
    icon: TrendingUp,
    title: "Data Organization & Analysis",
    description: "Skilled at structuring complex data and extracting meaningful insights"
  },
  {
    icon: Lightbulb,
    title: "Problem-Solving",
    description: "Creative approach to tackling real-world challenges with practical solutions"
  }
]

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-normal text-foreground mb-12">Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="p-8 border border-border rounded-2xl bg-white hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-foreground rounded-xl flex items-center justify-center mb-6">
                <skill.icon className="w-6 h-6 text-background" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{skill.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
