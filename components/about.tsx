import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Smartphone, Settings, TrendingUp, Users, Lightbulb } from "lucide-react"

export function About() {
  const expertise = [
    {
      icon: Settings,
      title: "IT Support & Technical Services",
      description:
        "Extensive experience in troubleshooting hardware, software, and network issues, ensuring smooth operation of computer systems and IoT devices.",
    },
    {
      icon: Code,
      title: "Website Development & Digital Marketing",
      description:
        "Designed, developed, and optimized websites with a focus on SEO and online visibility; implemented effective digital marketing strategies.",
    },
    {
      icon: Smartphone,
      title: "Android App Development",
      description:
        "Developed and maintained Android applications integrating GPS tracking, WebRTC communication, Firebase database management, and Google Sign-In authentication.",
    },
    {
      icon: TrendingUp,
      title: "Entrepreneurship & Business Management",
      description:
        "Founder of Tech For Tomorrow, managing operations, client communications, financial tracking, and delivering tech solutions.",
    },
    {
      icon: Lightbulb,
      title: "Electronics & Mobile Repair Training",
      description:
        "Conducted workshops and hands-on training programs covering electronics fundamentals, mobile repair techniques, and diagnostic tools.",
    },
    {
      icon: Users,
      title: "Community Engagement & Knowledge Sharing",
      description:
        "Active in mentoring, tech forums, and youth empowerment initiatives, providing guidance on technology and entrepreneurship.",
    },
  ]

  return (
    <section id="about" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            About Me
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-space-grotesk)] mb-6 text-balance">
            Passionate About Technology & Innovation
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            As the founder of Tech For Tomorrow, I bring together years of experience in web development, mobile
            applications, IT support, and digital marketing to help businesses thrive in the digital age.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertise.map((item, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)] mb-2 text-balance">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground text-pretty">{item.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
