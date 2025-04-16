import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FileCheck, FileText } from "lucide-react"

type Document = {
  id: string
  title: string
  type: string
  status: "pending" | "in-review" | "completed" | "rejected"
  progress: number
  date: string
}

const documents: Document[] = [
  {
    id: "1",
    title: "Employment Contract",
    type: "Contract",
    status: "completed",
    progress: 100,
    date: "Mar 18, 2025",
  },
  {
    id: "2",
    title: "Non-Disclosure Agreement",
    type: "Agreement",
    status: "in-review",
    progress: 60,
    date: "Mar 20, 2025",
  },
  {
    id: "3",
    title: "Business Registration",
    type: "Legal Form",
    status: "pending",
    progress: 30,
    date: "Mar 22, 2025",
  },
]

export function DocumentStatus() {
  return (
    <div className="space-y-4">
      {documents.map((document) => (
        <div key={document.id} className="flex flex-col space-y-2 rounded-lg border p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/10 p-2">
                {document.status === "completed" ? (
                  <FileCheck className="h-4 w-4 text-primary" />
                ) : (
                  <FileText className="h-4 w-4 text-primary" />
                )}
              </div>
              <div>
                <h4 className="font-medium">{document.title}</h4>
                <p className="text-sm text-muted-foreground">{document.type}</p>
              </div>
            </div>
            <Badge
              variant={
                document.status === "completed" ? "default" : document.status === "in-review" ? "outline" : "secondary"
              }
            >
              {document.status === "completed"
                ? "Completed"
                : document.status === "in-review"
                  ? "In Review"
                  : "Pending"}
            </Badge>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span>{document.progress}%</span>
            </div>
            <Progress value={document.progress} className="h-2" />
          </div>
          <div className="text-xs text-muted-foreground">Last updated: {document.date}</div>
        </div>
      ))}
    </div>
  )
}

