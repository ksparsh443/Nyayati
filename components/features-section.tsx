/*import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BrainCircuit, Clock, Lock, Users } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: <BrainCircuit className="h-12 w-12 text-primary" />,
      title: "AI-Powered Analysis",
      description:
        "Our advanced AI analyzes legal documents with high accuracy, identifying potential issues and suggesting improvements.",
    },
    {
      icon: <Users className="h-12 w-12 text-primary" />,
      title: "Expert Legal Network",
      description:
        "Connect with qualified legal professionals specializing in various domains for personalized assistance.",
    },
    {
      icon: <Clock className="h-12 w-12 text-primary" />,
      title: "Quick Turnaround",
      description: "Get faster results with our efficient processes, saving you valuable time on legal matters.",
    },
    {
      icon: <Lock className="h-12 w-12 text-primary" />,
      title: "Secure & Confidential",
      description:
        "Your data is protected with enterprise-grade security. We prioritize confidentiality in all interactions.",
    },
  ]

  return (
    <section className="bg-muted py-16">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Why Choose Us</h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Combining cutting-edge technology with legal expertise for superior results
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="bg-background">
              <CardHeader className="pb-2">
                <div className="mb-2">{feature.icon}</div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

*/

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BrainCircuit, Clock, Lock, Users } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: <BrainCircuit className="h-12 w-12 text-primary" />,
      title: "AI-Powered Analysis",
      description:
        "Our advanced AI analyzes legal documents with high accuracy, identifying potential issues and suggesting improvements.",
    },
    {
      icon: <Users className="h-12 w-12 text-primary" />,
      title: "Expert Legal Network",
      description:
        "Connect with qualified legal professionals specializing in various domains for personalized assistance.",
    },
    {
      icon: <Clock className="h-12 w-12 text-primary" />,
      title: "Quick Turnaround",
      description:
        "Get faster results with our efficient processes, saving you valuable time on legal matters.",
    },
    {
      icon: <Lock className="h-12 w-12 text-primary" />,
      title: "Secure & Confidential",
      description:
        "Your data is protected with enterprise-grade security. We prioritize confidentiality in all interactions.",
    },
  ];

  return (
    <section className="bg-muted py-16">
      <div className="container px-4 md:px-6">
        {/* Title Section */}
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Why Choose Us
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Combining cutting-edge technology with legal expertise for
              superior results
            </p>
          </div>
        </div>

        {/* Video Embed - Newly Added */}
        <div className="flex justify-center py-10">
          <div className="w-full max-w-[720px] aspect-video rounded-lg shadow-lg overflow-hidden">
            <iframe
              width="720"
              height="405"
              src="https://www.youtube.com/embed/f_1FlL7f_l8" // Replace with actual video ID
              title="Why Choose Us - Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
        {/* End of Video Embed */}

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="bg-background">
              <CardHeader className="pb-2">
                <div className="mb-2">{feature.icon}</div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
