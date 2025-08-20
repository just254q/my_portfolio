import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, TrendingUp, Users, Database, Brain } from "lucide-react"
import Link from "next/link"

const experiences = [
  {
    title: "AI Research Assistant",
    company: "Perceive Now inc.",
    location: "Remote",
    period: "07/2024 - 04/2025",
    type: "ChatGPT Research",
    description:
      "Leading research initiatives in biostatistical modeling and AI applications in healthcare data analysis.",
    achievements: [
      "Developed machine learning models for predicting patient outcomes with 85% accuracy",
      "Collaborated with medical researchers on 3 published studies in peer-reviewed journals",
      "Implemented automated data preprocessing pipelines reducing analysis time by 60%",
      "Mentored 5 undergraduate students in statistical analysis and R programming",
    ],
    technologies: ["Python", "R", "TensorFlow", "Statistical Modeling", "Healthcare Data"],
  },
  {
    title: "Data Analyst Intern",
    company: "Kenya National Bureau of Statistics",
    location: "Nairobi, Kenya",
    period: "2022 - 2023",
    type: "Healthcare Analytics",
    description:
      "Analyzed clinical trial data and supported epidemiological research projects using advanced statistical methods.",
    achievements: [
      "Processed and analyzed data from 2 major clinical trials involving 1000+ participants",
      "Created interactive dashboards in Power BI for real-time monitoring of trial progress",
      "Performed survival analysis and time-to-event modeling for treatment efficacy studies",
      "Contributed to grant proposals that secured $50,000 in research funding",
    ],
    technologies: ["SPSS", "Power BI", "Excel", "Clinical Data", "Survival Analysis"],
  },
  {
    title: "Statistical Consultant",
    company: "Freelance Projects",
    location: "Remote",
    period: "2021 - Present",
    type: "Consulting",
    description:
      "Providing statistical analysis and data visualization services to various organizations and research institutions.",
    achievements: [
      "Completed 15+ projects ranging from market research to academic studies",
      "Developed custom R packages for specialized statistical analyses",
      "Created automated reporting systems saving clients 20+ hours per month",
      "Maintained 100% client satisfaction rate with repeat business from 80% of clients",
    ],
    technologies: ["R", "Python", "Power BI", "Statistical Consulting", "Data Visualization"],
  },
  {
    title: "Research Assistant",
    company: "Remotask",
    location: "Remote",
    period: "2020 - 2022",
    type: "Research",
    description:
      "Supported faculty research in applied statistics and contributed to undergraduate teaching activities.",
    achievements: [
      "Assisted in data collection and analysis for 4 research publications",
      "Tutored 50+ students in introductory statistics and data analysis",
      "Developed teaching materials and practical exercises for statistics courses",
      "Organized and led statistical software workshops for graduate students",
    ],
    technologies: ["R", "SPSS", "Statistical Theory", "Teaching", "Research Methods"],
  },
]

const keyMetrics = [
  {
    icon: TrendingUp,
    label: "Projects Completed",
    value: "25+",
    description: "Across healthcare, research, and business domains",
  },
  {
    icon: Users,
    label: "Students Mentored",
    value: "50+",
    description: "In statistics and data analysis",
  },
  {
    icon: Database,
    label: "Datasets Analyzed",
    value: "100+",
    description: "From small studies to large clinical trials",
  },
  {
    icon: Brain,
    label: "ML Models Deployed",
    value: "15+",
    description: "In production and research environments",
  },
]

export default function ExperiencePage() {
  return (
    <div className="container px-4 py-12">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4 font-serif text-4xl font-bold text-primary">Experience</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A journey through data science, research, and analytics across healthcare, academia, and consulting
            environments.
          </p>
        </div>

        {/* Key Metrics */}
        <section className="mb-16">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {keyMetrics.map((metric) => (
              <Card key={metric.label} className="text-center">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <metric.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div className="mb-2 font-serif text-2xl font-bold text-primary">{metric.value}</div>
                  <div className="font-medium text-sm">{metric.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">{metric.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="mb-16">
          <h2 className="mb-8 font-serif text-3xl font-bold text-primary">Professional Timeline</h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline line */}
                {index !== experiences.length - 1 && <div className="absolute left-6 top-16 h-full w-px bg-border" />}

                <div className="flex gap-6">
                  {/* Timeline dot */}
                  <div className="flex-shrink-0 mt-6">
                    <div className="h-3 w-3 rounded-full bg-accent" />
                  </div>

                  {/* Content */}
                  <Card className="flex-1">
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div>
                          <CardTitle className="text-xl">{exp.title}</CardTitle>
                          <CardDescription className="text-base font-medium text-accent">{exp.company}</CardDescription>
                        </div>
                        <div className="flex flex-col sm:items-end gap-1">
                          <Badge variant="secondary">{exp.period}</Badge>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {exp.location}
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="w-fit">
                        {exp.type}
                      </Badge>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{exp.description}</p>

                      <div className="mb-4">
                        <h4 className="font-medium mb-2">Key Achievements:</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-accent mt-1">•</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <Card className="bg-muted/50">
            <CardContent className="pt-6">
              <h3 className="mb-4 font-serif text-2xl font-bold text-primary">Ready for Your Next Project?</h3>
              <p className="mb-6 text-muted-foreground">
                With experience across healthcare analytics, research, and consulting, I'm ready to tackle your data
                challenges.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild>
                  <Link href="/contact">Discuss Your Project</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/projects">View My Work</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
