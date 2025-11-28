import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { CalButton } from "@/components/shared/CalButton";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Brain,
  Code2,
  Blocks,
  HeadphonesIcon,
  Bot,
  Eye,
  TrendingUp,
  MessageCircle,
  Building2,
  Smartphone,
  Layers,
  Rocket,
  Palette,
  Gauge,
  Users,
  Calendar,
} from "lucide-react";

const services = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description:
      "Cutting-edge artificial intelligence and machine learning solutions to transform your business operations.",
    icon: Brain,
    subServices: [
      {
        title: "Generative AI Solutions",
        description: "LLMs, RAG, OpenAI integration for enterprise applications",
        icon: Bot,
      },
      {
        title: "Computer Vision",
        description: "OpenCV, video generation, and visual AI applications",
        icon: Eye,
      },
      {
        title: "Predictive Analytics & Maintenance",
        description:
          "Advanced analytics and PdM solutions for proactive decision-making",
        icon: TrendingUp,
      },
      {
        title: "Conversational Agents",
        description: "AI virtual assistants and chatbots for customer engagement",
        icon: MessageCircle,
      },
      {
        title: "Industry-specific AI",
        description:
          "Tailored AI solutions for healthcare, finance, retail, and more",
        icon: Building2,
      },
    ],
  },
  {
    id: "custom-dev",
    title: "Custom Application Development",
    description:
      "Full-stack development services to build scalable, modern applications tailored to your needs.",
    icon: Code2,
    subServices: [
      {
        title: "Web App Development",
        description:
          "Full stack with React, Angular, Next.js, Node.js, Python, Java, Spring Boot",
        icon: Layers,
      },
      {
        title: "Mobile App Development",
        description:
          "Cross-platform, React Native, Android, and iOS applications",
        icon: Smartphone,
      },
      {
        title: "SaaS Platform Development",
        description: "Scalable software-as-a-service solutions",
        icon: Building2,
      },
      {
        title: "MVP & Product Engineering",
        description: "Rapid prototyping and product development",
        icon: Rocket,
      },
      {
        title: "UI/UX Design",
        description: "User-centered design for exceptional experiences",
        icon: Palette,
      },
    ],
  },
  {
    id: "low-code",
    title: "Low-Code & No-Code Development",
    description:
      "Rapid application development using modern low-code and no-code platforms.",
    icon: Blocks,
    subServices: [
      {
        title: "Adalo Solutions",
        description: "Custom mobile and web apps without writing code",
        icon: Smartphone,
      },
      {
        title: "FlutterFlow Development",
        description: "Visual development for Flutter applications",
        icon: Layers,
      },
      {
        title: "Platform Integration",
        description: "Connecting low-code solutions with existing systems",
        icon: Building2,
      },
    ],
  },
  {
    id: "support",
    title: "Product Support & Agile Delivery",
    description:
      "Comprehensive support and agile methodologies to ensure project success.",
    icon: HeadphonesIcon,
    subServices: [
      {
        title: "Performance Tuning & Optimization",
        description: "Improve application speed and efficiency",
        icon: Gauge,
      },
      {
        title: "Agile Software Development",
        description: "Iterative development with continuous delivery",
        icon: Users,
      },
      {
        title: "Consultative Guidance",
        description: "Regular updates and strategic project guidance",
        icon: Calendar,
      },
    ],
  },
];

export default function Services() {
  return (
    <Layout>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive AI and development services to accelerate your digital transformation journey."
        showCTA
        ctaText="Get Started"
      />

      <section className="py-24 bg-background" data-testid="section-services">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-16">
            {services.map((service, index) => (
              <AnimatedItem key={service.id} index={index} baseDelay={150}>
                <div id={service.id}>
                  <Card className="overflow-hidden">
                    <CardHeader className="bg-muted/30 p-8">
                      <div className="flex items-start gap-6">
                        <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <service.icon className="w-7 h-7 text-primary" />
                        </div>
                        <div>
                          <CardTitle
                            className="text-2xl font-display mb-2"
                            data-testid={`text-service-${service.id}`}
                          >
                            {service.title}
                          </CardTitle>
                          <p className="text-muted-foreground">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-8">
                      <Accordion type="single" collapsible className="w-full">
                        {service.subServices.map((subService, subIndex) => (
                          <AccordionItem
                            key={subIndex}
                            value={`item-${subIndex}`}
                            className="border-b last:border-b-0"
                          >
                            <AccordionTrigger className="hover:no-underline py-4">
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                                  <subService.icon className="w-5 h-5 text-primary" />
                                </div>
                                <span
                                  className="font-medium text-left"
                                  data-testid={`text-subservice-${subService.title.toLowerCase().replace(/\s/g, "-")}`}
                                >
                                  {subService.title}
                                </span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="pl-14 pb-4">
                              <p className="text-muted-foreground">
                                {subService.description}
                              </p>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                  </Card>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30" data-testid="section-process">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <h2
              className="font-display text-3xl md:text-4xl text-foreground mb-4"
              data-testid="text-process-title"
            >
              Our Process
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A proven methodology that delivers results consistently.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description:
                  "We analyze your requirements and identify the best approach.",
              },
              {
                step: "02",
                title: "Design",
                description:
                  "We create detailed plans and architecture for your solution.",
              },
              {
                step: "03",
                title: "Develop",
                description:
                  "Our team builds your solution using agile methodologies.",
              },
              {
                step: "04",
                title: "Deploy",
                description:
                  "We launch and provide ongoing support for your solution.",
              },
            ].map((process, index) => (
              <AnimatedItem key={process.step} index={index} baseDelay={100}>
                <div className="text-center">
                  <div
                    className="font-display text-5xl text-primary/20 mb-4"
                    data-testid={`text-step-${process.step}`}
                  >
                    {process.step}
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    {process.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {process.description}
                  </p>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to start your project?"
        subtitle="Let's discuss how our services can help you achieve your business goals."
        buttonText="Schedule a Call"
      />
    </Layout>
  );
}
