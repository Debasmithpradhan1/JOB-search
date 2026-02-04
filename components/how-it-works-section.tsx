import { UserPlus, Search, CheckCircle, Rocket } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Create Your Profile",
    description: "Sign up and build your professional profile with your skills, experience, and career preferences.",
  },
  {
    icon: Search,
    step: "02",
    title: "AI Analyzes Your Profile",
    description: "Our AI evaluates your profile and matches you with relevant job opportunities based on your qualifications.",
  },
  {
    icon: CheckCircle,
    step: "03",
    title: "Get Matched",
    description: "Receive personalized job recommendations and skill gap insights to improve your employability.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Land Your Dream Job",
    description: "Apply to matched positions, connect with recruiters, and accelerate your career growth.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How JobMatch AI Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get started in minutes and let our AI do the heavy lifting for your job search.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <div key={item.step} className="relative">
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-8 hidden h-0.5 w-full bg-border lg:block lg:w-[calc(100%-3rem)]" style={{ left: "3rem" }} />
              )}
              <div className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-7 w-7 text-primary" />
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {item.step}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
