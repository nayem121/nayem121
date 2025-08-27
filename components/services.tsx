import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Globe, Smartphone, Settings, Search, Users, Wrench } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description:
        "Custom websites and web applications built with modern technologies, optimized for performance and SEO.",
      features: ["Responsive Design", "SEO Optimization", "Performance Tuning", "CMS Integration"],
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "Native Android applications with advanced features like GPS tracking, real-time communication, and cloud integration.",
      features: ["Android Development", "Firebase Integration", "WebRTC Communication", "Google Sign-In"],
    },
    {
      icon: Settings,
      title: "IT Support & Solutions",
      description:
        "Comprehensive technical support for hardware, software, and network issues to keep your systems running smoothly.",
      features: ["Hardware Troubleshooting", "Network Setup", "System Maintenance", "IoT Solutions"],
    },
    {
      icon: Search,
      title: "Digital Marketing & SEO",
      description:
        "Strategic digital marketing campaigns and SEO optimization to improve your online visibility and growth.",
      features: ["SEO Optimization", "Analytics Setup", "Growth Strategies", "Online Presence"],
    },
    {
      icon: Wrench,
      title: "Electronics Training",
      description:
        "Hands-on workshops and training programs for electronics fundamentals and mobile repair techniques.",
      features: ["Mobile Repair", "Electronics Basics", "Diagnostic Tools", "Hands-on Training"],
    },
    {
      icon: Users,
      title: "Business Consulting",
      description: "Strategic guidance for tech startups and businesses looking to leverage technology for growth.",
      features: ["Tech Strategy", "Business Planning", "Operations Management", "Client Relations"],
    },
  ]

  return (
    <section id="services" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Services
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-space-grotesk)] mb-6 text-balance">
            What I Can Do For You
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            From web development to IT support, I offer comprehensive tech solutions to help your business succeed in
            the digital landscape.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm"
            >
              <CardHeader>
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors w-fit">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="font-[family-name:var(--font-space-grotesk)] text-balance">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-pretty">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
