import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { CalButton } from "@/components/shared/CalButton";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Database,
  MessageSquare,
  FileText,
  LineChart,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

const products = [
  {
    id: "axio-text-to-sql",
    name: "Axio Text-to-SQL",
    tagline: "Ask Questions, Get Answers",
    icon: Database,
    description:
      "An AI-powered interface that allows users to ask questions about their database in natural language and automatically receive accurate SQL queries along with results in table or chart formats.",
    problems: [
      "Teams often rely on developers or data analysts to write SQL",
      "Non-technical users struggle to extract insights directly from databases",
      "Writing correct and optimized SQL can be time-consuming and error-prone",
      "Business insights get delayed due to long reporting cycles",
    ],
    features: [
      "Natural Language to SQL - Ask questions in plain English",
      "Automatic Query Execution - Validates and runs generated SQL",
      "Context & Memory Awareness - Uses past queries for accuracy",
      "Multi-Database Support - Query multiple databases seamlessly",
      "Data Feasibility Check - Ensures questions can be answered",
      "Result Visualization - Tables and auto-generated charts",
      "Scalable Architecture - Works with large datasets",
      "User-Friendly Chat Interface - GPT-style interaction",
    ],
    benefits: [
      "Faster Decision Making - Instant answers without waiting",
      "Reduces Engineering Load - No repetitive query writing",
      "Improves Data Accessibility - Anyone can access insights",
      "Enhances Productivity - Automatic charts speed up reporting",
    ],
    demoLinks: [
      { label: "View Demo", url: "https://x.com/i/status/1991445644507246854" },
    ],
    color: "bg-blue-500",
  },
  {
    id: "ai-sdr",
    name: "Ai-SDR",
    tagline: "Your AI Sales Development Representative",
    icon: MessageSquare,
    description:
      "An all-in-one lead generation and sales automation platform designed to help businesses find high-quality prospects, manage campaigns, and automate outreach. It acts like a virtual SDR, handling everything from discovering targeted leads to generating personalized emails.",
    problems: [
      "Finding the right leads is time-consuming",
      "Personalizing outreach at scale is challenging",
      "Managing manual workflows is inefficient",
      "Switching between multiple tools (CRM, email, lead finder, research tools)",
    ],
    features: [
      "Smart Lead Generation (CXO Finder) - Multiple filters for targeted leads",
      "Campaign Management - Create and track multiple campaigns",
      "Lead Research & Insights - Auto-generated company insights",
      "AI-Generated Email Outreach - Personalized emails based on role",
      "Lead Status Tracking - Organize your pipeline",
      "Mailbox Integration - Send from your own email",
      "Support & Billing - Simple, affordable pricing",
    ],
    benefits: [
      "Automates lead discovery with smart filtering",
      "Eliminates manual research with auto-generated insights",
      "Removes repetitive email writing with AI",
      "Centralizes everything in one platform",
    ],
    demoLinks: [{ label: "Visit Product", url: "https://ai-sdr.info" }],
    color: "bg-purple-500",
  },
  {
    id: "axio-parser",
    name: "Axio Parser",
    tagline: "AI-Powered Invoice Processing",
    icon: FileText,
    description:
      "An AI-powered invoice parsing system designed to extract structured information from unstructured invoice documents. Supports PDF, PNG, and JPEG formats with output in CSV or JSON.",
    problems: [
      "Inconsistent invoice formats make manual extraction slow",
      "Manual data entry is error-prone",
      "Difficult to scale invoice processing",
      "Backend code changes needed for prompt modifications",
    ],
    features: [
      "Multi-format file support - PDF, PNG, JPEG",
      "Bulk uploading of multiple invoices",
      "Two parsing modes - With PO / Without PO",
      "Admin Panel - Prompt and User Management",
      "Automatic retry mechanism for robust extraction",
      "Structured export - CSV or JSON",
    ],
    benefits: [
      "Reduce processing time from hours to minutes",
      "Eliminate repetitive manual entry",
      "Improve financial accuracy",
      "Standardize invoice data across vendors",
      "Scale operations without increasing workforce",
    ],
    demoLinks: [
      { label: "Try Demo", url: "https://invoice.vectorai.in" },
    ],
    color: "bg-green-500",
  },
  {
    id: "axio-insight",
    name: "Axio Insight",
    tagline: "Deep Analytics & Business Intelligence",
    icon: LineChart,
    description:
      "A powerful analytics platform that provides deep insights into your data, helping you uncover patterns, trends, and actionable intelligence to drive business decisions.",
    problems: [
      "Data is scattered across multiple sources",
      "Manual analysis is time-consuming",
      "Insights are often delayed or missed",
      "Difficult to correlate data from different systems",
    ],
    features: [
      "Unified data dashboard",
      "Real-time analytics and monitoring",
      "Custom report generation",
      "Trend analysis and forecasting",
      "Automated insight detection",
      "Integration with multiple data sources",
    ],
    benefits: [
      "Centralize all your data in one place",
      "Get actionable insights faster",
      "Make data-driven decisions confidently",
      "Identify opportunities and risks early",
    ],
    demoLinks: [
      { label: "View Demo", url: "https://bank-smart.lovable.app/" },
      {
        label: "Read More",
        url: "https://axiometryai.medium.com/axio-insight-just-gave-you-the-shovel-515c8e873747",
      },
    ],
    color: "bg-orange-500",
  },
];

export default function Products() {
  return (
    <Layout>
      <PageHero
        title="Our Products"
        subtitle="Ready-to-deploy AI products that solve real business problems and deliver immediate value."
        showCTA
        ctaText="Schedule a Demo"
      />

      <section className="py-24 bg-background" data-testid="section-products">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-24">
            {products.map((product, index) => (
              <AnimatedItem key={product.id} index={index} baseDelay={200}>
                <div
                  id={product.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`w-14 h-14 rounded-lg ${product.color} flex items-center justify-center`}
                    >
                      <product.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h2
                        className="font-display text-2xl md:text-3xl text-foreground"
                        data-testid={`text-product-${product.id}`}
                      >
                        {product.name}
                      </h2>
                      <p className="text-muted-foreground">{product.tagline}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-lg mb-8">
                    {product.description}
                  </p>

                  <div className="mb-8">
                    <h4 className="font-semibold text-foreground mb-4">
                      Problems It Solves
                    </h4>
                    <ul className="space-y-2">
                      {product.problems.map((problem, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-muted-foreground"
                        >
                          <span className="text-destructive mt-1">•</span>
                          <span>{problem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {product.demoLinks.map((link) => (
                      <Button
                        key={link.label}
                        variant="outline"
                        className="rounded-full"
                        onClick={() => window.open(link.url, "_blank")}
                        data-testid={`button-${product.id}-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                      >
                        {link.label}
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    ))}
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <Card className="overflow-hidden">
                    <CardContent className="p-8">
                      <h4 className="font-semibold text-foreground mb-6">
                        Key Features
                      </h4>
                      <ul className="space-y-3">
                        {product.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground text-sm">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8 pt-8 border-t">
                        <h4 className="font-semibold text-foreground mb-4">
                          Benefits
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {product.benefits.map((benefit, i) => (
                            <Badge
                              key={i}
                              variant="secondary"
                              className="text-xs"
                            >
                              {benefit.split(" - ")[0]}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-24 bg-muted/30"
        data-testid="section-deployment"
      >
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <h2
              className="font-display text-3xl md:text-4xl text-foreground mb-4"
              data-testid="text-deployment-title"
            >
              Full Deployment Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We provide complete product deployment including setup, integration,
              training, and ongoing support.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Implementation",
                description:
                  "Full setup and configuration tailored to your infrastructure and requirements.",
              },
              {
                title: "Integration",
                description:
                  "Seamless connection with your existing systems, databases, and workflows.",
              },
              {
                title: "Support",
                description:
                  "Ongoing maintenance, updates, and dedicated technical support.",
              },
            ].map((item, index) => (
              <AnimatedItem key={item.title} index={index}>
                <Card className="border-0 shadow-none bg-background h-full">
                  <CardContent className="p-8 text-center">
                    <h3
                      className="font-semibold text-lg text-foreground mb-2"
                      data-testid={`text-deployment-${item.title.toLowerCase()}`}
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

      <CTASection
        title="Ready to see our products in action?"
        subtitle="Schedule a personalized demo to see how our AI products can transform your business operations."
        buttonText="Book a Demo"
      />
    </Layout>
  );
}
