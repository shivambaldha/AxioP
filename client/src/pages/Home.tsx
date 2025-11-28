import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CTASection } from "@/components/shared/CTASection";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { CalButton } from "@/components/shared/CalButton";
import { Link } from "wouter";
import {
  Brain,
  Code2,
  Cpu,
  Database,
  LineChart,
  MessageSquare,
  Zap,
  ArrowRight,
  Building2,
  GraduationCap,
  ShoppingCart,
  Plane,
  Factory,
  Heart,
} from "lucide-react";

const stats = [
  { value: "50+", label: "ENTERPRISE CLIENTS" },
  { value: "99%", label: "SUCCESS RATE" },
  { value: "24/7", label: "SUPPORT" },
  { value: "7+", label: "INDUSTRIES SERVED" },
];

const products = [
  {
    id: "axio-text-to-sql",
    name: "Axio Text-to-SQL",
    description:
      "Ask questions in plain English and get accurate SQL queries instantly. Transform how your team accesses data.",
    icon: Database,
    link: "/products#axio-text-to-sql",
  },
  {
    id: "ai-sdr",
    name: "Ai-SDR",
    description:
      "All-in-one lead generation and sales automation platform. Find prospects, manage campaigns, and automate outreach.",
    icon: MessageSquare,
    link: "/products#ai-sdr",
  },
  {
    id: "axio-parser",
    name: "Axio Parser",
    description:
      "AI-powered invoice parsing system. Extract structured data from unstructured documents in seconds.",
    icon: Zap,
    link: "/products#axio-parser",
  },
  {
    id: "axio-insight",
    name: "Axio Insight",
    description:
      "Deep analytics and insights platform. Uncover patterns and make data-driven decisions faster.",
    icon: LineChart,
    link: "/products#axio-insight",
  },
];

const industries = [
  { name: "FinTech", icon: Building2 },
  { name: "HealthTech", icon: Heart },
  { name: "Ed-Tech", icon: GraduationCap },
  { name: "Manufacturing", icon: Factory },
  { name: "Retail", icon: ShoppingCart },
  { name: "Travel", icon: Plane },
];

const features = [
  {
    title: "Generative AI Solutions",
    description: "LLMs, RAG, OpenAI integration for enterprise applications",
    icon: Brain,
  },
  {
    title: "Computer Vision",
    description: "OpenCV, video generation, and visual AI applications",
    icon: Cpu,
  },
  {
    title: "Custom Development",
    description: "Full-stack web and mobile applications tailored to your needs",
    icon: Code2,
  },
];

export default function Home() {
  return (
    <Layout>
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #1a1a2e 0%, #16213e 30%, #0f3460 60%, #1a1a2e 100%)",
        }}
        data-testid="section-hero"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 text-center py-32">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white/80 text-sm font-medium">
              ENTERPRISE AI SOLUTIONS
            </span>
          </div>

          <h1
            className="font-display text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight"
            data-testid="text-hero-title"
          >
            AI Solutions That
            <br />
            Transform Businesses.
          </h1>

          <p
            className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10"
            data-testid="text-hero-subtitle"
          >
            From generative AI to custom development, we deliver enterprise-grade
            solutions that drive real results.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <CalButton
              size="lg"
              className="rounded-full px-8 bg-white text-foreground hover:bg-white/90 text-base"
              data-testid="button-hero-talk-to-us"
            >
              Talk to us
            </CalButton>
            <Link href="/products">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm text-base"
                data-testid="button-hero-explore-products"
              >
                Explore Products
              </Button>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-8 mt-16 flex-wrap">
            {industries.map((industry) => (
              <div
                key={industry.name}
                className="flex items-center gap-2 text-white/50"
              >
                <industry.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{industry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background" data-testid="section-stats">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedItem key={stat.label} index={index} className="text-center">
                <div
                  className="font-display text-4xl md:text-5xl text-foreground mb-2"
                  data-testid={`text-stat-${stat.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {stat.value}
                </div>
                <div className="text-xs tracking-widest text-muted-foreground uppercase">
                  {stat.label}
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30" data-testid="section-features">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <h2
              className="font-display text-3xl md:text-4xl text-foreground mb-4"
              data-testid="text-features-title"
            >
              Built for Enterprise Scale
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our AI solutions are designed to handle complexity and scale with
              your business needs.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <AnimatedItem key={feature.title} index={index}>
                <Card className="border-0 shadow-none bg-background h-full">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3
                      className="font-semibold text-lg text-foreground mb-2"
                      data-testid={`text-feature-${feature.title.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background" data-testid="section-products">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-4">
            <div>
              <h2
                className="font-display text-3xl md:text-4xl text-foreground mb-4"
                data-testid="text-products-title"
              >
                Our Products
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Ready-to-deploy AI products that solve real business problems.
              </p>
            </div>
            <Link href="/products">
              <Button
                variant="ghost"
                className="text-primary hover:text-primary/80"
                data-testid="button-view-all-products"
              >
                View all products <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((product, index) => (
              <AnimatedItem key={product.id} index={index}>
                <Link href={product.link}>
                  <Card className="group cursor-pointer hover-elevate border transition-all h-full">
                    <CardContent className="p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <product.icon className="w-6 h-6 text-primary" />
                        </div>
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <h3
                        className="font-semibold text-xl text-foreground mb-2"
                        data-testid={`text-product-${product.id}`}
                      >
                        {product.name}
                      </h3>
                      <p className="text-muted-foreground">{product.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30" data-testid="section-industries">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <h2
              className="font-display text-3xl md:text-4xl text-foreground mb-4"
              data-testid="text-industries-title"
            >
              Industry Solutions
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We deliver AI solutions tailored to the unique challenges of your
              industry.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <AnimatedItem key={industry.name} index={index} baseDelay={50}>
                <Link href="/industry">
                  <Card className="group cursor-pointer hover-elevate border-0 bg-background h-full">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                        <industry.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3
                        className="font-medium text-foreground"
                        data-testid={`text-industry-${industry.name.toLowerCase()}`}
                      >
                        {industry.name}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
}
