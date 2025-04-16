"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BrainCircuit, Send } from "lucide-react"

type Message = {
  id: string
  content: string
  sender: "user" | "ai"
  timestamp: Date
}

export function ChatbotWidget() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm your AI legal assistant. How can I help you today?",
      sender: "ai",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async () => {
    if (!input.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      sender: "user",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: getAIResponse(input),
        sender: "ai",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 1000)
  }

  const getAIResponse = (query: string): string => {
    // This is a simple mock response. In a real app, you would call an AI API
    if (query.toLowerCase().includes("contract")) {
      return "I can help with contract-related questions. Our AI can analyze contracts for potential issues and our legal professionals can provide detailed advice."
    } else if (query.toLowerCase().includes("business")) {
      return "For business-related legal matters, we offer compliance checks, registration assistance, and legal consultations with business law specialists."
    } else {
      return "I'd be happy to help with your legal questions. Could you provide more details about your specific situation?"
    }
  }

  return (
    <div className="flex h-[300px] flex-col">
      <div className="flex-1 space-y-4 overflow-y-auto p-1">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`flex max-w-[80%] items-start gap-2 rounded-lg px-3 py-2 ${
                message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
              }`}
            >
              {message.sender === "ai" && (
                <Avatar className="h-6 w-6">
                  <AvatarFallback className="bg-primary/20">
                    <BrainCircuit className="h-4 w-4 text-primary" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div>
                <p className="text-sm">{message.content}</p>
                <p className="mt-1 text-xs opacity-70">
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex max-w-[80%] items-center gap-2 rounded-lg bg-muted px-3 py-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="bg-primary/20">
                  <BrainCircuit className="h-4 w-4 text-primary" />
                </AvatarFallback>
              </Avatar>
              <div className="flex space-x-1">
                <div className="h-2 w-2 animate-bounce rounded-full bg-primary/50"></div>
                <div
                  className="h-2 w-2 animate-bounce rounded-full bg-primary/50"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div
                  className="h-2 w-2 animate-bounce rounded-full bg-primary/50"
                  style={{ animationDelay: "0.4s" }}
                ></div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center gap-2">
        <Input
          placeholder="Ask a legal question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSendMessage()
            }
          }}
          disabled={isLoading}
        />
        <Button size="icon" onClick={handleSendMessage} disabled={!input.trim() || isLoading}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

