import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ResumeButton } from "@/components/resume-button"
import { GraduationCap, Award, Target, Heart } from "lucide-react"
import Link from "next/link"

const education = [
  {
    degree: "Master of Science in Biostatistics",
    institution: "University of Eldoret",
    period: "2024 - Present",
    description:
      "Advanced statistical methods for biological and health data analysis, clinical trial design, and epidemiological research.",
    highlights: ["Statistical Modeling", "Clinical Trial Design", "Epidemiology", "R Programming"],
  },
  {
    degree: "Bachelor of Science in Applied Statistics",
    institution: "University of Eldoret",
    period: "2019 - 2023",
    description:
      "Comprehensive foundation in statistical theory, data analysis, and mathematical modeling with applications across various domains.",
    highlights: ["Statistical Theory", "Data Analysis", "Mathematical Modeling", "Research Methods"],
  },
]

const values = [
  {
    icon: Target,
    title: "Precision & Accuracy",
    description:
      "Every analysis is conducted with meticulous attention to detail, ensuring reliable and actionable insights.",
  },
  {
    icon: Heart,
    title: "Impact-Driven",
    description:
      "Focused on creating solutions that make a meaningful difference in healthcare, research, and business outcomes.",
  },
  {
    icon: Award,
    title: "Continuous Learning",
    description:
      "Committed to staying at the forefront of AI and statistical methodologies through ongoing education and research.",
  },
]

const technicalSkills = [
  { category: "Programming Languages", skills: ["Python", "R", "SQL", "JavaScript"] },
  { category: "Machine Learning", skills: ["TensorFlow", "PyTorch", "scikit-learn", "Keras"] },
  { category: "Data Visualization", skills: ["Power BI", "matplotlib", "seaborn", "ggplot2"] },
  { category: "Statistical Software", skills: ["SPSS", "SAS", "Stata", "Advanced Excel"] },
  { category: "AI & NLP", skills: ["OpenAI APIs", "Hugging Face", "NLTK", "spaCy"] },
  { category: "Tools & Platforms", skills: ["Jira", "Git", "Docker", "Google AI Platform"] },
]

export default function AboutPage() {
  return (
    <div className="container px-4 py-12">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4 font-serif text-4xl font-bold text-primary">About Me</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate about transforming complex data into meaningful insights that drive decision-making and create
            positive impact in healthcare and beyond.
          </p>
        </div>

        {/* Profile Summary */}
        <section className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-accent" />
                Professional Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                I am a dedicated Data Analyst and AI Researcher currently pursuing a Master's degree in Biostatistics.
                With a strong foundation in applied statistics and growing expertise in machine learning, I specialize
                in extracting actionable insights from complex datasets.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My work spans across healthcare analytics, natural language processing, and statistical modeling. I am
                particularly passionate about applying AI and statistical methods to solve real-world problems in
                biomedical research and public health.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Based in Nairobi, Kenya, I bring a unique perspective to data science projects, combining rigorous
                statistical training with practical experience in machine learning and data visualization.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Education */}
        <section className="mb-16">
          <h2 className="mb-8 font-serif text-3xl font-bold text-primary">Education</h2>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <CardTitle className="text-xl">{edu.degree}</CardTitle>
                    <Badge variant="secondary">{edu.period}</Badge>
                  </div>
                  <CardDescription className="text-base font-medium text-accent">{edu.institution}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{edu.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((highlight) => (
                      <Badge key={highlight} variant="outline" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Technical Skills Overview */}
        <section className="mb-16">
          <h2 className="mb-8 font-serif text-3xl font-bold text-primary">Technical Expertise</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {technicalSkills.map((skillGroup) => (
              <Card key={skillGroup.category}>
                <CardHeader>
                  <CardTitle className="text-lg">{skillGroup.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/skills">View Detailed Skills</Link>
            </Button>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <h2 className="mb-8 font-serif text-3xl font-bold text-primary">Core Values</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <value.icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <Card className="bg-muted/50">
            <CardContent className="pt-6">
              <h3 className="mb-4 font-serif text-2xl font-bold text-primary">Let's Work Together</h3>
              <p className="mb-6 text-muted-foreground">
                Interested in collaborating on a data science project or discussing opportunities? I'd love to hear from
                you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild>
                  <Link href="/contact">Get In Touch</Link>
                </Button>
                <ResumeButton variant="outline" />
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
