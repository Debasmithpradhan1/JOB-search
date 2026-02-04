import { Brain, Target, FileSearch, MapPin, MessageSquare, Shield } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Matching",
    description: "Our intelligent algorithms analyze your profile to recommend jobs that perfectly match your skills and career goals.",
  },
  {
    icon: Target,
    title: "Skill Gap Analysis",
    description: "Identify missing skills for your dream role and get personalized learning recommendations to boost your career.",
  },
  {
    icon: FileSearch,
    title: "Resume Evaluation",
    description: "Get instant feedback on your resume with AI-powered scoring and suggestions for improvement.",
  },
  {
    icon: MapPin,
    title: "Location-Based Alerts",
    description: "Receive notifications for relevant opportunities in your preferred locations, whether remote or on-site.",
  },
  {
    icon: MessageSquare,
    title: "Real-Time Chat",
    description: "Connect directly with recruiters through our secure messaging system for faster communication.",
  },
  {
    icon: Shield,
    title: "Verified Profiles",
    description: "All companies and job postings are verified to ensure a safe and trustworthy job search experience.",
  },
]

export function FeaturesSection() {
  return (
    <section className="border-t border-border bg-card py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything You Need to Land Your Dream Job
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Powerful features designed to streamline your job search and connect you with the right opportunities.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-background p-6 transition-all hover:border-primary/50 hover:bg-secondary/50"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
