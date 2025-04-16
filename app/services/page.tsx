"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowRight,
  CheckCircle,
  FileCheck,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  Scale,
  Shield,
} from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      id: "contract-verification",
      title: "Contract Verification",
      description:
        "AI-powered contract analysis to identify risks and ensure compliance with legal standards.",
      features: [
        "Automated risk assessment",
        "Legal compliance check",
        "Plain language explanation",
        "Suggested modifications",
        "Expert review option",
      ],
      icon: <FileCheck className="h-10 w-10 text-primary" />,
      price: "$99",
      popular: true,
    },
    {
      id: "consultation",
      title: "Legal Consultation",
      description:
        "Connect with experienced legal professionals for personalized advice and guidance.",
      features: [
        "30-minute video consultation",
        "Expert legal advice",
        "Document review",
        "Follow-up summary",
        "Secure communication",
      ],
      icon: <MessageSquare className="h-10 w-10 text-primary" />,
      price: "$149",
      popular: false,
    },
    {
      id: "business-compliance",
      title: "Business Compliance",
      description:
        "Ensure your business meets all legal requirements and regulations in your industry.",
      features: [
        "Regulatory assessment",
        "Compliance documentation",
        "Risk mitigation strategies",
        "Industry-specific guidance",
        "Ongoing compliance updates",
      ],
      icon: <Scale className="h-10 w-10 text-primary" />,
      price: "$199",
      popular: false,
    },
    {
      id: "document-drafting",
      title: "Legal Document Drafting",
      description:
        "Professional drafting of legal documents tailored to your specific needs and requirements.",
      features: [
        "Custom document creation",
        "Legal terminology review",
        "Clause optimization",
        "Digital signature support",
        "Secure document storage",
      ],
      icon: <Shield className="h-10 w-10 text-primary" />,
      price: "$129",
      popular: false,
    },

    {
      id: "court-fee-calculator",
      title: "Court Fee Calculator",
      description:
        "Easily determine accurate court fees based on your case type, jurisdiction, and filing specifics.",
      features: [
        "Real-time fee calculation",
        "Support for various case types",
        "Jurisdiction-based customization",
        "User-friendly interface",
        "Free and instant access",
      ],
      icon: <Scale className="h-10 w-10 text-primary" />,
      price: "$0",
      popular: true,
      link: "/services/courtfee",
    },
  ];

  return (
    <div className="container px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[800px] text-center">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Our Legal Services
        </h1>
        <p className="mt-4 text-muted-foreground md:text-xl">
          Comprehensive legal solutions powered by AI and backed by expert
          professionals
        </p>
      </div>

      <Tabs defaultValue="all" className="mt-12">
        <div className="flex justify-center">
          <TabsList>
            <TabsTrigger value="all">All Services</TabsTrigger>
            <TabsTrigger value="business">For Business</TabsTrigger>
            <TabsTrigger value="individual">For Individuals</TabsTrigger>
            <TabsTrigger value="professional">For Professionals</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="all" className="mt-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card key={service.id} className="flex flex-col">
                <CardHeader>
                  <div className="mb-2">{service.icon}</div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="mb-4 text-2xl font-bold">{service.price}</div>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full gap-1">
                    <Link href={`/services/${service.id}`}>
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="business" className="mt-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services
              .filter((s) =>
                ["business-compliance", "contract-verification"].includes(s.id)
              )
              .map((service) => (
                <Card key={service.id} className="flex flex-col">
                  <CardHeader>
                    <div className="mb-2">{service.icon}</div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="mb-4 text-2xl font-bold">
                      {service.price}
                    </div>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full gap-1">
                      <Link href={`/services/${service.id}`}>
                        Learn More <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="individual" className="mt-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services
              .filter((s) =>
                ["consultation", "document-drafting"].includes(s.id)
              )
              .map((service) => (
                <Card key={service.id} className="flex flex-col">
                  <CardHeader>
                    <div className="mb-2">{service.icon}</div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="mb-4 text-2xl font-bold">
                      {service.price}
                    </div>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full gap-1">
                      <Link href={`/services/${service.id}`}>
                        Learn More <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="professional" className="mt-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services
              .filter((s) =>
                ["contract-verification", "business-compliance"].includes(s.id)
              )
              .map((service) => (
                <Card key={service.id} className="flex flex-col">
                  <CardHeader>
                    <div className="mb-2">{service.icon}</div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="mb-4 text-2xl font-bold">
                      {service.price}
                    </div>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full gap-1">
                      <Link href={`/services/${service.id}`}>
                        Learn More <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-16 rounded-lg bg-muted p-8 text-center">
        <h2 className="text-2xl font-bold">Need a Custom Solution?</h2>
        <p className="mt-2 text-muted-foreground">
          Contact us for tailored legal services designed specifically for your
          unique needs
        </p>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="mt-4 gap-1">
              Contact Us <ArrowRight className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Contact Us</DialogTitle>
              <DialogDescription>
                Choose how you would like to get in touch with us.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <Button
                variant="outline"
                className="flex flex-col items-center justify-center gap-2 h-24"
                onClick={() =>
                  (window.location.href = "mailto:contact@example.com")
                }
              >
                <Mail className="h-8 w-8" />
                <span>Email</span>
              </Button>
              <Button
                variant="outline"
                className="flex flex-col items-center justify-center gap-2 h-24"
                onClick={() => (window.location.href = "tel:+1234567890")}
              >
                <Phone className="h-8 w-8" />
                <span>Call</span>
              </Button>
              <Button
                variant="outline"
                className="flex flex-col items-center justify-center gap-2 h-24"
                onClick={() => (window.location.href = "sms:+1234567890")}
              >
                <MessageSquare className="h-8 w-8" />
                <span>Message</span>
              </Button>
              <Button
                variant="outline"
                className="flex flex-col items-center justify-center gap-2 h-24"
                onClick={() =>
                  (window.location.href = "https://wa.me/1234567890")
                }
              >
                <MessageCircle className="h-8 w-8" />
                <span>WhatsApp</span>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
