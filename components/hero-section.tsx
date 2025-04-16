"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle,
  Mail,
  Phone,
  MessageSquare,
  MessageCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Legal Services <span className="text-primary">Reimagined</span>{" "}
                with AI
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Get expert legal assistance powered by AI. From contract
                verification to legal consultations, we've got you covered.
              </p>
            </div>
            <div className="flex flex-col gap-3 min-[400px]:flex-row">
              <Button asChild size="lg" className="gap-2">
                <Link href="/services">
                  Explore Services <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="lg" className="gap-2">
                    Contact Us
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
            <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-4">
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>AI-Powered Analysis</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Expert Legal Professionals</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Secure & Confidential</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="absolute inset-0 bg-transparent"></div>
            <img
              src="/Nyayatilogo.png"
              alt="Legal Services"
              className="w-full h-full object-contain border-4 border-black-300 rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
