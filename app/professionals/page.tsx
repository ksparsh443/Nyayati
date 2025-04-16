import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, Calendar, Star } from "lucide-react"

type Professional = {
  id: string
  name: string
  title: string
  specialty: string
  bio: string
  experience: string
  rating: number
  reviews: number
  availability: string
  avatar: string
  badges: string[]
}

const professionals: Professional[] = [
  {
    id: "sarah-miller",
    name: "Sarah Miller",
    title: "Senior Legal Counsel",
    specialty: "Business Law",
    bio: "Sarah specializes in business law with expertise in startups, corporate governance, and commercial contracts.",
    experience: "12 years",
    rating: 4.9,
    reviews: 124,
    availability: "Available next week",
    avatar: "/placeholder.svg?height=400&width=400",
    badges: ["Certified Mediator", "Top Rated"],
  },
  {
    id: "michael-chen",
    name: "Michael Chen",
    title: "Legal Advisor",
    specialty: "Contract Law",
    bio: "Michael is an expert in contract law, focusing on employment contracts, NDAs, and service agreements.",
    experience: "8 years",
    rating: 4.7,
    reviews: 98,
    availability: "Available tomorrow",
    avatar: "/placeholder.svg?height=400&width=400",
    badges: ["Contract Specialist"],
  },
  {
    id: "jessica-patel",
    name: "Jessica Patel",
    title: "Legal Consultant",
    specialty: "Intellectual Property",
    bio: "Jessica specializes in intellectual property law, helping clients protect their innovations and creative works.",
    experience: "10 years",
    rating: 4.8,
    reviews: 112,
    availability: "Available next week",
    avatar: "/placeholder.svg?height=400&width=400",
    badges: ["Patent Expert", "Top Rated"],
  },
  {
    id: "david-rodriguez",
    name: "David Rodriguez",
    title: "Compliance Specialist",
    specialty: "Regulatory Compliance",
    bio: "David helps businesses navigate complex regulatory environments and ensure compliance with industry standards.",
    experience: "15 years",
    rating: 4.9,
    reviews: 156,
    availability: "Available in 3 days",
    avatar: "/placeholder.svg?height=400&width=400",
    badges: ["Certified Compliance Professional"],
  },
  {
    id: "olivia-washington",
    name: "Olivia Washington",
    title: "Legal Consultant",
    specialty: "Employment Law",
    bio: "Olivia specializes in employment law, helping both employers and employees navigate workplace legal issues.",
    experience: "9 years",
    rating: 4.6,
    reviews: 87,
    availability: "Available next week",
    avatar: "/placeholder.svg?height=400&width=400",
    badges: ["Employment Specialist"],
  },
  {
    id: "james-kim",
    name: "James Kim",
    title: "Legal Advisor",
    specialty: "Tax Law",
    bio: "James provides expert guidance on tax law matters for businesses and high-net-worth individuals.",
    experience: "11 years",
    rating: 4.8,
    reviews: 103,
    availability: "Available in 2 days",
    avatar: "/placeholder.svg?height=400&width=400",
    badges: ["Tax Specialist", "Top Rated"],
  },
]

export default function ProfessionalsPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[800px] text-center">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Legal Professionals</h1>
        <p className="mt-4 text-muted-foreground md:text-xl">
          Connect with experienced legal experts specializing in various domains
        </p>
      </div>

      <Tabs defaultValue="all" className="mt-12">
        <div className="flex justify-center">
          <TabsList>
            <TabsTrigger value="all">All Professionals</TabsTrigger>
            <TabsTrigger value="business">Business Law</TabsTrigger>
            <TabsTrigger value="contract">Contract Law</TabsTrigger>
            <TabsTrigger value="other">Other Specialties</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="all" className="mt-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {professionals.map((professional) => (
              <ProfessionalCard key={professional.id} professional={professional} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="business" className="mt-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {professionals
              .filter((p) => p.specialty === "Business Law")
              .map((professional) => (
                <ProfessionalCard key={professional.id} professional={professional} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="contract" className="mt-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {professionals
              .filter((p) => p.specialty === "Contract Law")
              .map((professional) => (
                <ProfessionalCard key={professional.id} professional={professional} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="other" className="mt-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {professionals
              .filter((p) => !["Business Law", "Contract Law"].includes(p.specialty))
              .map((professional) => (
                <ProfessionalCard key={professional.id} professional={professional} />
              ))}
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-16 rounded-lg bg-muted p-8 text-center">
        <h2 className="text-2xl font-bold">Join Our Network of Legal Professionals</h2>
        <p className="mt-2 text-muted-foreground">
          Are you a legal professional interested in joining our platform? We're always looking for qualified experts.
        </p>
        <Button asChild className="mt-4 gap-1">
          <Link href="/professionals/join">
            Apply Now <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}

function ProfessionalCard({ professional }: { professional: Professional }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={professional.avatar} alt={professional.name} />
            <AvatarFallback>{professional.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle>{professional.name}</CardTitle>
            <CardDescription>
              {professional.title} • {professional.specialty}
            </CardDescription>
            <div className="mt-2 flex flex-wrap gap-2">
              {professional.badges.map((badge) => (
                <Badge key={badge} variant="secondary">
                  {badge}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground">{professional.bio}</p>
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="font-medium">Experience</p>
            <p className="text-muted-foreground">{professional.experience}</p>
          </div>
          <div>
            <p className="font-medium">Rating</p>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-primary text-primary" />
              <span>
                {professional.rating} ({professional.reviews} reviews)
              </span>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{professional.availability}</span>
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex w-full gap-2">
          <Button asChild variant="outline" className="flex-1">
            <Link href={`/professionals/${professional.id}`}>View Profile</Link>
          </Button>
          <Button asChild className="flex-1">
            <Link href={`/book/${professional.id}`}>Book Consultation</Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

