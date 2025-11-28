import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Heart,
  GraduationCap,
  Factory,
  ShoppingCart,
  Plane,
  Shirt,
  Package,
  CheckCircle2,
} from "lucide-react";

const industries = [
  {
    id: "fintech",
    name: "FinTech",
    icon: Building2,
    description:
      "Transform financial services with AI-powered solutions for fraud detection, risk assessment, and automated trading.",
    capabilities: [
      "Fraud detection and prevention",
      "Credit scoring and risk assessment",
      "Algorithmic trading systems",
      "Regulatory compliance automation",
      "Customer service automation",
    ],
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    id: "healthtech",
    name: "HealthTech",
    icon: Heart,
    description:
      "Revolutionize healthcare with AI-driven diagnostics, patient management, and predictive health analytics.",
    capabilities: [
      "Medical image analysis",
      "Patient outcome prediction",
      "Drug discovery acceleration",
      "Electronic health records optimization",
      "Telemedicine solutions",
    ],
    color: "bg-red-500/10 text-red-600",
  },
  {
    id: "edtech",
    name: "Ed-Tech",
    icon: GraduationCap,
    description:
      "Enhance learning experiences with personalized education, intelligent tutoring, and automated assessment systems.",
    capabilities: [
      "Personalized learning paths",
      "Intelligent tutoring systems",
      "Automated grading and feedback",
      "Student performance analytics",
      "Content recommendation engines",
    ],
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: Factory,
    description:
      "Optimize production with predictive maintenance, quality control, and supply chain automation.",
    capabilities: [
      "Predictive maintenance",
      "Quality control automation",
      "Supply chain optimization",
      "Production planning AI",
      "Equipment monitoring systems",
    ],
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    id: "retail",
    name: "Retail & E-commerce",
    icon: ShoppingCart,
    description:
      "Elevate customer experiences with personalized recommendations, inventory optimization, and demand forecasting.",
    capabilities: [
      "Product recommendation engines",
      "Demand forecasting",
      "Dynamic pricing optimization",
      "Customer behavior analysis",
      "Inventory management AI",
    ],
    color: "bg-green-500/10 text-green-600",
  },
  {
    id: "travel",
    name: "Travel & Hospitality",
    icon: Plane,
    description:
      "Enhance guest experiences with smart booking systems, personalized travel recommendations, and operational efficiency.",
    capabilities: [
      "Dynamic pricing systems",
      "Personalized travel recommendations",
      "Chatbot customer service",
      "Revenue management optimization",
      "Guest experience personalization",
    ],
    color: "bg-cyan-500/10 text-cyan-600",
  },
  {
    id: "fashion",
    name: "Fashion & Consumer",
    icon: Shirt,
    description:
      "Transform retail with visual search, trend prediction, and personalized styling recommendations.",
    capabilities: [
      "Visual search and discovery",
      "Trend prediction and analysis",
      "Size recommendation systems",
      "Virtual try-on technology",
      "Supply chain optimization",
    ],
    color: "bg-pink-500/10 text-pink-600",
  },
  {
    id: "fmcg",
    name: "FMCG",
    icon: Package,
    description:
      "Optimize fast-moving consumer goods operations with demand sensing, route optimization, and consumer insights.",
    capabilities: [
      "Demand sensing and forecasting",
      "Route and delivery optimization",
      "Consumer behavior insights",
      "Shelf space optimization",
      "Promotional effectiveness analysis",
    ],
    color: "bg-amber-500/10 text-amber-600",
  },
];

export default function Industry() {
  return (
    <Layout>
      <PageHero
        title="Industry Solutions"
        subtitle="AI-powered solutions tailored to the unique challenges and opportunities of your industry."
        showCTA
        ctaText="Explore Solutions"
      />

      <section className="py-24 bg-background" data-testid="section-industries">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <AnimatedItem key={industry.id} index={index} baseDelay={100}>
                <Card
                  id={industry.id}
                  className="overflow-hidden hover-elevate h-full"
                >
                <CardHeader className="p-8 pb-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-lg ${industry.color} flex items-center justify-center flex-shrink-0`}
                    >
                      <industry.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <CardTitle
                        className="text-xl font-semibold mb-2"
                        data-testid={`text-industry-${industry.id}`}
                      >
                        {industry.name}
                      </CardTitle>
                      <p className="text-muted-foreground text-sm">
                        {industry.description}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                  <h4 className="text-sm font-medium text-foreground mb-4">
                    Key Capabilities
                  </h4>
                  <ul className="space-y-2">
                    {industry.capabilities.map((capability, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                </Card>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30" data-testid="section-why-us">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <h2
              className="font-display text-3xl md:text-4xl text-foreground mb-4"
              data-testid="text-why-us-title"
            >
              Why Choose Us
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Deep industry expertise combined with cutting-edge AI technology.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Domain Expertise",
                description:
                  "Our team has deep knowledge across multiple industries, ensuring solutions that truly fit your needs.",
              },
              {
                title: "Proven Track Record",
                description:
                  "We've delivered successful AI implementations for enterprises across all major sectors.",
              },
              {
                title: "Scalable Solutions",
                description:
                  "Our solutions are built to grow with your business, from startup to enterprise scale.",
              },
            ].map((item, index) => (
              <AnimatedItem key={item.title} index={index}>
                <Card className="border-0 shadow-none bg-background h-full">
                  <CardContent className="p-8">
                    <h3
                      className="font-semibold text-lg text-foreground mb-2"
                      data-testid={`text-benefit-${item.title.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background" data-testid="section-technologies">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2
              className="font-display text-3xl md:text-4xl text-foreground mb-4"
              data-testid="text-tech-title"
            >
              Technologies We Use
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              "OpenAI",
              "TensorFlow",
              "PyTorch",
              "React",
              "Node.js",
              "Python",
              "AWS",
              "Azure",
              "GCP",
              "Kubernetes",
              "Docker",
              "PostgreSQL",
              "MongoDB",
              "Redis",
              "Kafka",
            ].map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="px-4 py-2 text-sm"
                data-testid={`badge-tech-${tech.toLowerCase()}`}
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to transform your industry?"
        subtitle="Let's discuss how our AI solutions can address your specific industry challenges."
        buttonText="Schedule a Consultation"
      />
    </Layout>
  );
}
