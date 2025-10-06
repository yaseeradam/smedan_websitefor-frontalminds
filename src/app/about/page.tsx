import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const teamMembers = [
  {
    name: "Dr. Evelyn Reed",
    role: "CEO & Chief AI Scientist",
    bio: "With a Ph.D. in Machine Learning and over 15 years of experience, Evelyn leads our technical vision and research.",
    imageId: "team-evelyn",
  },
  {
    name: "Marcus Chen",
    role: "Chief Technology Officer",
    bio: "Marcus is a seasoned software architect who specializes in building scalable, enterprise-grade AI platforms.",
    imageId: "team-marcus",
  },
  {
    name: "Sofia Garcia",
    role: "Head of Ethics & Governance",
    bio: "A former tech policy advisor, Sofia ensures our solutions are developed and deployed responsibly and ethically.",
    imageId: "team-sofia",
  },
  {
    name: "Ben Carter",
    role: "Lead Data Scientist",
    bio: "Ben excels at transforming complex datasets into actionable insights and predictive models that drive business value.",
    imageId: "team-ben",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
            About FrontalMinds
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We are a team of passionate innovators dedicated to making advanced
            AI accessible and beneficial for businesses of all sizes.
          </p>
        </div>

        {/* Mission and Vision Section */}
        <div className="mt-20 grid grid-cols-1 gap-16 md:grid-cols-2">
          <div className="rounded-lg bg-card p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-primary font-headline">Our Mission</h2>
            <p className="mt-4 text-foreground/80">
              To empower businesses with transformative AI solutions that are
              innovative, ethical, and drive sustainable growth. We strive to
              be more than just a technology provider; we aim to be a long-term
              partner in our clients' success stories.
            </p>
          </div>
          <div className="rounded-lg bg-card p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-accent font-headline">Our Vision</h2>
            <p className="mt-4 text-foreground/80">
              To be a leading force in the AI revolution, democratizing access
              to advanced artificial intelligence and shaping a future where
              technology and humanity collaborate to solve the world's most
              pressing challenges.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
              Meet Our Team
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              The brilliant minds behind our innovative solutions.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => {
              const image = PlaceHolderImages.find(
                (img) => img.id === member.imageId
              );
              return (
                <Card
                  key={member.name}
                  className="transform text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <CardContent className="pt-6">
                    <Avatar className="mx-auto h-32 w-32 border-4 border-primary/20">
                      {image && (
                        <AvatarImage
                          src={image.imageUrl}
                          alt={member.name}
                          data-ai-hint={image.imageHint}
                        />
                      )}
                      <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <h3 className="mt-6 text-lg font-semibold leading-7 tracking-tight text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-sm font-semibold leading-6 text-primary">
                      {member.role}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
