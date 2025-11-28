import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { CalButton } from "@/components/shared/CalButton";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Target,
  Eye,
  Heart,
  Users,
  Lightbulb,
  Shield,
  Rocket,
  Award,
} from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We constantly push the boundaries of what's possible with AI technology.",
  },
  {
    icon: Shield,
    title: "Trust",
    description:
      "We build secure, reliable solutions that our clients can depend on.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "We work closely with our clients to understand and solve their unique challenges.",
  },
  {
    icon: Rocket,
    title: "Excellence",
    description:
      "We strive for excellence in everything we do, from code to customer service.",
  },
];

const milestones = [
  {
    year: "Founded",
    title: "AxiometryAI Established",
    description:
      "Started with a vision to make AI accessible for businesses of all sizes.",
  },
  {
    year: "Growth",
    title: "50+ Enterprise Clients",
    description:
      "Expanded our reach across multiple industries and geographies.",
  },
  {
    year: "Products",
    title: "AI Product Suite",
    description:
      "Launched our suite of AI products including Text-to-SQL, Ai-SDR, and more.",
  },
  {
    year: "Today",
    title: "Global Presence",
    description:
      "Serving clients worldwide with enterprise-grade AI solutions.",
  },
];

export default function About() {
  return (
    <Layout>
      <PageHero
        title="About AxiometryAI"
        subtitle="We're on a mission to democratize AI and help businesses unlock their full potential through intelligent automation."
        showCTA
        ctaText="Get in Touch"
      />

      <section className="py-24 bg-background" data-testid="section-mission">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedItem index={0}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h2
                  className="font-display text-2xl md:text-3xl text-foreground"
                  data-testid="text-mission-title"
                >
                  Our Mission
                </h2>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                At AxiometryAI, we believe that every business deserves access to
                powerful AI solutions. Our mission is to bridge the gap between
                complex AI technology and practical business applications, making
                it easy for organizations of all sizes to harness the power of
                artificial intelligence.
              </p>
            </AnimatedItem>

            <AnimatedItem index={1}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h2
                  className="font-display text-2xl md:text-3xl text-foreground"
                  data-testid="text-vision-title"
                >
                  Our Vision
                </h2>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We envision a future where AI is seamlessly integrated into every
                aspect of business operations, enabling organizations to make
                smarter decisions, automate routine tasks, and focus on what truly
                matters—innovation and growth.
              </p>
            </AnimatedItem>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30" data-testid="section-values">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h2
              className="font-display text-3xl md:text-4xl text-foreground mb-4"
              data-testid="text-values-title"
            >
              Our Values
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide everything we do.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <AnimatedItem key={value.title} index={index}>
                <Card className="border-0 shadow-none bg-background h-full">
                  <CardContent className="p-8 text-center">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <value.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3
                      className="font-semibold text-lg text-foreground mb-2"
                      data-testid={`text-value-${value.title.toLowerCase()}`}
                    >
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background" data-testid="section-journey">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2
              className="font-display text-3xl md:text-4xl text-foreground mb-4"
              data-testid="text-journey-title"
            >
              Our Journey
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From a small team with big dreams to a global AI solutions provider.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="relative">
                <div className="text-5xl font-display text-primary/20 mb-4">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="text-sm font-medium text-primary uppercase tracking-wider mb-2">
                  {milestone.year}
                </div>
                <h3
                  className="font-semibold text-lg text-foreground mb-2"
                  data-testid={`text-milestone-${milestone.year.toLowerCase()}`}
                >
                  {milestone.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30" data-testid="section-why-us">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2
                className="font-display text-3xl md:text-4xl text-foreground mb-6"
                data-testid="text-why-work-title"
              >
                Why Work With Us
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                We combine deep technical expertise with a genuine understanding of
                business challenges. Our team of AI specialists, engineers, and
                consultants work together to deliver solutions that make a real
                difference.
              </p>

              <div className="space-y-4">
                {[
                  "Expert team with deep AI and ML expertise",
                  "Proven track record across multiple industries",
                  "Agile development methodology for faster delivery",
                  "Ongoing support and continuous improvement",
                  "Cost-effective solutions without compromising quality",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-background rounded-lg p-8">
              <h3 className="font-semibold text-xl text-foreground mb-6">
                Let's Connect
              </h3>
              <p className="text-muted-foreground mb-8">
                Ready to explore how AI can transform your business? Schedule a
                call with our team to discuss your specific needs and challenges.
              </p>
              <button
                data-cal-namespace="v1"
                data-cal-link="shivambaldha/v1"
                data-cal-config='{"layout":"month_view"}'
                className="w-full rounded-full px-6 py-3 bg-foreground text-background hover:bg-foreground/90 transition-colors text-base font-medium"
                data-testid="button-about-schedule-call"
              >
                Schedule a Call
              </button>

              <div className="mt-8 pt-8 border-t">
                <h4 className="font-medium text-foreground mb-4">Contact Us</h4>
                <div className="space-y-3 text-sm">
                  <p className="text-muted-foreground">
                    Email:{" "}
                    <a
                      href="mailto:info@axiometryai.com"
                      className="text-primary hover:text-primary/80 transition-colors"
                      data-testid="link-email"
                    >
                      info@axiometryai.com
                    </a>
                  </p>
                  <p className="text-muted-foreground mb-2">Follow us on social media</p>
                  <div className="flex gap-3">
                    <a
                      href="https://x.com/Axiometry_AI"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 transition-colors"
                      data-testid="link-twitter"
                    >
                      Twitter
                    </a>
                    <a
                      href="http://linkedin.com/company/axiometry-ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 transition-colors"
                      data-testid="link-linkedin"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to get started?"
        subtitle="Join the growing list of businesses transforming with AxiometryAI."
        buttonText="Talk to Our Team"
      />
    </Layout>
  );
}
