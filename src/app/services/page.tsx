import {
  BrainCircuit,
  CodeXml,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const services = [
  {
    id: "ai-strategy",
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: "AI Strategy Consulting",
    shortDescription: "Navigate the complex AI landscape and build a roadmap for success.",
    description:
      "Our expert consultants work with you to understand your business objectives and identify opportunities where AI can deliver maximum impact. We help you develop a comprehensive AI strategy, from initial concept to full-scale implementation, ensuring alignment with your long-term goals.",
    details: [
      "AI readiness assessment and gap analysis",
      "Use case identification and prioritization",
      "Technology stack and vendor selection",
      "ROI analysis and business case development",
    ],
    imageId: "service-strategy",
  },
  {
    id: "custom-development",
    icon: <CodeXml className="h-8 w-8 text-primary" />,
    title: "Custom AI Development",
    shortDescription: "Bespoke AI solutions tailored to your unique business needs.",
    description:
      "We design, build, and deploy custom AI and machine learning models that solve your specific challenges. Our team of experienced engineers and data scientists leverages the latest technologies to create robust, scalable, and secure solutions.",
    details: [
      "Machine learning & deep learning models",
      "Natural Language Processing (NLP) solutions",
      "Computer vision systems",
      "Generative AI and large language model (LLM) applications",
    ],
    imageId: "service-development",
  },
  {
    id: "data-analytics",
    icon: <BarChart3 className="h-8 w-8 text-primary" />,
    title: "Data Analytics & Insights",
    shortDescription: "Turn your raw data into actionable intelligence.",
    description:
      "Unlock the hidden value in your data. We provide advanced data analytics services that help you understand trends, predict outcomes, and make data-driven decisions. From data warehousing to interactive dashboards, we cover the entire analytics pipeline.",
    details: [
      "Predictive analytics and forecasting",
      "Data visualization and business intelligence dashboards",
      "Data pipeline and ETL development",
      "Customer segmentation and behavior analysis",
    ],
    imageId: "service-analytics",
  },
  {
    id: "ai-ethics",
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "AI Ethics & Governance",
    shortDescription: "Implement AI responsibly and build trust.",
    description:
      "As AI becomes more integrated into business processes, ensuring ethical and responsible use is paramount. We help you establish robust governance frameworks to manage risks, ensure fairness and transparency, and comply with evolving regulations.",
    details: [
      "Responsible AI framework development",
      "Model bias detection and mitigation",
      "AI transparency and explainability (XAI) implementation",
      "Regulatory compliance and risk management",
    ],
    imageId: "service-ethics",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
            Our Services
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We offer a comprehensive suite of AI solutions designed to drive
            growth, efficiency, and innovation for your business.
          </p>
        </div>

        <div className="mt-20 space-y-24">
          {services.map((service, index) => {
            const image = PlaceHolderImages.find(
              (img) => img.id === service.imageId
            );
            const isReversed = index % 2 !== 0;

            return (
              <section id={service.id} key={service.id} className="scroll-mt-20">
                <Card className="overflow-hidden lg:grid lg:grid-cols-2 lg:items-center">
                  <div
                    className={`p-8 md:p-12 lg:p-16 ${isReversed ? "lg:order-last" : ""
                      }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="rounded-full bg-primary/10 p-3">
                        {service.icon}
                      </div>
                      <CardTitle className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
                        {service.title}
                      </CardTitle>
                    </div>
                    <p className="mt-6 text-muted-foreground">
                      {service.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex items-start">
                          <ShieldCheck className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                          <span className="text-sm text-foreground/90">
                            {detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`relative h-64 lg:h-full ${isReversed ? "lg:order-first" : ""
                      }`}
                  >
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        width={600}
                        height={400}
                        className="h-full w-full object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                  </div>
                </Card>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
