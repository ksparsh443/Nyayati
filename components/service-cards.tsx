import Link from "next/link";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  FileCheck,
  MessageSquare,
  Scale,
  Shield,
} from "lucide-react";

export function ServiceCards() {
  const services = [
    {
      icon: <FileCheck className="h-10 w-10 text-primary" />,
      title: "Contract Verification",
      description:
        "AI-powered contract analysis to identify risks and ensure compliance with legal standards.",
      link: "/services/contract-verification",
    },
    {
      icon: <MessageSquare className="h-10 w-10 text-primary" />,
      title: "Legal Consultation",
      description:
        "Connect with experienced legal professionals for personalized advice and guidance.",
      link: "https://legal-connect-omega.vercel.app", // Correct the href link here
    },
    {
      icon: <Scale className="h-10 w-10 text-primary" />,
      title: "Business Compliance",
      description:
        "Ensure your business meets all legal requirements and regulations in your industry.",
      link: "/services/business-compliance",
    },
    {
      icon: <Shield className="h-10 w-10 text-primary" />,
      title: "Legal Document Drafting",
      description:
        "Professional drafting of legal documents tailored to your specific needs and requirements.",
      link: "/services/document-drafting",
    },
    {
      icon: <Scale className="h-10 w-10 text-primary" />,
      title: "Court Fee Calculator",
      description:
        "Accurately calculate court fees based on your case type, jurisdiction, and filing specifics within seconds.",
      link: "/services/courtfee",
    },
  ];

  return (
    <section className="container px-4 md:px-6">
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our Services
          </h2>
          <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Comprehensive legal solutions powered by AI and backed by expert
            professionals
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <div className="mb-2">{service.icon}</div>
              <CardTitle>{service.title}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto pt-4">
              <Button
                asChild
                variant="ghost"
                className="w-full gap-1 group text-base font-medium hover:bg-accent hover:text-primary transition-all duration-200 ease-in-out hover:shadow-md"
              >
                <Link href={service.link} className="flex items-center">
                  Take a look
                  <ArrowRight className="h-4 w-4 ml-1 transform transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
