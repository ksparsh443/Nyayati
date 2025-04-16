import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Video } from "lucide-react"

type Appointment = {
  id: string
  title: string
  date: string
  time: string
  duration: string
  type: "video" | "in-person" | "phone"
  professional: {
    name: string
    specialty: string
    avatar?: string
  }
}

const appointments: Appointment[] = [
  {
    id: "1",
    title: "Initial Consultation",
    date: "Tomorrow",
    time: "2:00 PM",
    duration: "30 min",
    type: "video",
    professional: {
      name: "Sarah Miller",
      specialty: "Business Law",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  },
  {
    id: "2",
    title: "Contract Review Discussion",
    date: "Mar 25, 2025",
    time: "10:30 AM",
    duration: "45 min",
    type: "in-person",
    professional: {
      name: "Michael Chen",
      specialty: "Contract Law",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  },
]

export function UpcomingAppointments() {
  return (
    <div className="space-y-4">
      {appointments.length > 0 ? (
        appointments.map((appointment) => (
          <div key={appointment.id} className="flex flex-col space-y-3 rounded-lg border p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={appointment.professional.avatar} alt={appointment.professional.name} />
                  <AvatarFallback>{appointment.professional.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-medium">{appointment.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    with {appointment.professional.name}, {appointment.professional.specialty}
                  </p>
                </div>
              </div>
              {appointment.type === "video" && (
                <Button size="sm" variant="outline" className="h-8 gap-1">
                  <Video className="h-3.5 w-3.5" />
                  <span>Join</span>
                </Button>
              )}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{appointment.date}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>
                  {appointment.time} ({appointment.duration})
                </span>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
          <div className="rounded-full bg-primary/10 p-3">
            <Calendar className="h-6 w-6 text-primary" />
          </div>
          <h3 className="mt-4 text-lg font-medium">No upcoming appointments</h3>
          <p className="mt-2 text-sm text-muted-foreground">Schedule a consultation with a legal professional.</p>
          <Button className="mt-4">Schedule Now</Button>
        </div>
      )}
    </div>
  )
}

