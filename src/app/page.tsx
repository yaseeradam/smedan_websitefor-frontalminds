import {
  BrainCircuit,
  CodeXml,
  BarChart3,
  ShieldCheck,
  Lightbulb,
  TrendingUp,
  Target,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const services = [
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: "AI Strategy Consulting",
    description: "Navigate the complex AI landscape and build a roadmap for success with our expert guidance.",
    link: "/services#ai-strategy",
  },
  {
    icon: <CodeXml className="h-10 w-10 text-primary" />,
    title: "Custom AI Development",
    description: "Bespoke AI solutions tailored to your unique business needs, from machine learning models to generative AI.",
    link: "/services#custom-development",
  },
  {
    icon: <BarChart3 className="h-10 w-10 text-primary" />,
    title: "Data Analytics & Insights",
    description: "Turn your raw data into actionable intelligence and a competitive advantage.",
    link: "/services#data-analytics",
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: "AI Ethics & Governance",
    description: "Implement AI responsibly and build trust with our frameworks for ethical AI.",
    link: "/services#ai-ethics",
  },
];

const whyChooseUs = [
  {
    icon: <Lightbulb className="h-8 w-8 text-accent" />,
    title: "Innovative Solutions",
    description:
      "We stay at the forefront of AI research to bring you cutting-edge solutions that solve real-world problems.",
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-accent" />,
    title: "Measurable Results",
    description:
      "Our focus is on delivering tangible business outcomes, from increased efficiency to new revenue streams.",
  },
  {
    icon: <Target className="h-8 w-8 text-accent" />,
    title: "Collaborative Partnership",
    description:
      "We work as an extension of your team, ensuring our AI strategies align perfectly with your business goals.",
  },
];

const heroImage = PlaceHolderImages.find((img) => img.id === "hero");

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] w-full bg-primary/10">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline">
              Unlocking Potential, Engineering the Future with AI
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80">
              FrontalMinds Solutions partners with businesses to integrate
              cutting-edge artificial intelligence, driving innovation,
              efficiency, and sustainable growth.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                <Link href="/contact">Get Started</Link>
              </Button>
              <Button asChild variant="link" size="lg">
                <Link href="/services">
                  Learn More <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 sm:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
              Our Expertise
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              We provide a comprehensive suite of AI services to transform your
              business.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card
                key={service.title}
                className="transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <CardHeader className="items-center">
                  <div className="rounded-full bg-primary/10 p-4">
                    {service.icon}
                  </div>
                </CardHeader>
                <CardContent className="text-center">
                  <CardTitle className="mb-2 text-xl font-semibold">{service.title}</CardTitle>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 sm:py-32 bg-card">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
              The FrontalMinds Advantage
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Discover why leading companies partner with us to power their AI
              initiatives.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  {item.icon}
                </div>
                <h3 className="mt-5 text-xl font-semibold leading-7 text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Ready to Transform Your Business?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
            Let's discuss how our AI solutions can help you achieve your goals.
          </p>
          <div className="mt-10">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <Link href="/contact">Schedule a Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
