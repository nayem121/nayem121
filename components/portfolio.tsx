import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Smartphone } from "lucide-react"
import Link from "next/link"

export function Portfolio() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.",
      image: "/modern-ecommerce-dashboard.png",
      tags: ["Next.js", "React", "Node.js", "MongoDB", "Stripe"],
      type: "web",
    },
    {
      title: "GPS Tracking Mobile App",
      description: "Android application with real-time GPS tracking, WebRTC communication, and Firebase backend.",
      image: "/mobile-app-gps-tracking-interface.png",
      tags: ["Android", "Java", "Firebase", "WebRTC", "Google Maps"],
      type: "mobile",
      playStoreUrl: "https://play.google.com/store/apps/dev?id=4867051574317379371",
    },
    {
      title: "Business Management System",
      description: "Comprehensive CRM and project management system for Tech For Tomorrow operations.",
      image: "/business-management-dashboard.png",
      tags: ["React", "TypeScript", "PostgreSQL", "Express", "Chart.js"],
      type: "web",
    },
    {
      title: "SEO Analytics Dashboard",
      description: "Custom analytics dashboard for tracking website performance and SEO metrics.",
      image: "/seo-analytics-dashboard-charts.png",
      tags: ["Vue.js", "Python", "Django", "Google Analytics API", "D3.js"],
      type: "web",
    },
    {
      title: "IoT Device Management",
      description: "Web platform for monitoring and controlling IoT devices with real-time data visualization.",
      image: "/iot-device-monitoring-dashboard.png",
      tags: ["React", "Socket.io", "MQTT", "InfluxDB", "Grafana"],
      type: "web",
    },
    {
      title: "Training Management Portal",
      description: "Learning management system for electronics and mobile repair training programs.",
      image: "/online-learning-platform.png",
      tags: ["Laravel", "PHP", "MySQL", "Bootstrap", "Video.js"],
      type: "web",
    },
  ]

  return (
    <section id="portfolio" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Portfolio
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-space-grotesk)] mb-6 text-balance">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            A showcase of my recent work spanning web development, mobile applications, and business solutions across
            various industries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)] mb-2 text-balance">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground text-pretty">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  {project.type === "mobile" && project.playStoreUrl ? (
                    <Button asChild size="sm" variant="outline" className="w-full bg-transparent">
                      <Link href={project.playStoreUrl} target="_blank" rel="noopener noreferrer">
                        <Smartphone className="w-4 h-4 mr-2" />
                        View on Play Store
                      </Link>
                    </Button>
                  ) : project.type === "web" ? (
                    <div className="w-full text-center py-2 text-sm text-muted-foreground">
                      Custom Web Development Project
                    </div>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
