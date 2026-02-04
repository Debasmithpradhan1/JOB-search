"use client"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Search,
  Send,
  Paperclip,
  MoreVertical,
  Phone,
  Video,
  Info,
  Check,
  CheckCheck,
  ImageIcon,
  Smile,
  Star,
  FileText,
} from "lucide-react"

interface Message {
  id: number
  content: string
  sender: "user" | "other"
  timestamp: string
  status: "sent" | "delivered" | "read"
}

interface Candidate {
  id: number
  name: string
  role: string
  appliedFor: string
  avatar: string
  lastMessage: string
  timestamp: string
  unread: number
  online: boolean
  matchScore: number
  messages: Message[]
}

const candidates: Candidate[] = [
  {
    id: 1,
    name: "John Doe",
    role: "Senior Software Engineer",
    appliedFor: "Senior Software Engineer",
    avatar: "JD",
    lastMessage: "Yes, that works perfectly for me!",
    timestamp: "10:00 AM",
    unread: 1,
    online: true,
    matchScore: 95,
    messages: [
      {
        id: 1,
        content: "Hi John! Thanks for applying to our Senior Software Engineer position.",
        sender: "user",
        timestamp: "9:00 AM",
        status: "read",
      },
      {
        id: 2,
        content: "Hi! Thank you for reaching out. I'm very excited about this opportunity.",
        sender: "other",
        timestamp: "9:15 AM",
        status: "read",
      },
      {
        id: 3,
        content: "Your profile looks great! We'd love to schedule a technical interview with you.",
        sender: "user",
        timestamp: "9:45 AM",
        status: "read",
      },
      {
        id: 4,
        content: "Would next Tuesday at 2 PM work for you?",
        sender: "user",
        timestamp: "9:46 AM",
        status: "read",
      },
      {
        id: 5,
        content: "Yes, that works perfectly for me!",
        sender: "other",
        timestamp: "10:00 AM",
        status: "delivered",
      },
    ],
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Full Stack Developer",
    appliedFor: "Senior Software Engineer",
    avatar: "SJ",
    lastMessage: "I have attached my portfolio",
    timestamp: "Yesterday",
    unread: 0,
    online: false,
    matchScore: 88,
    messages: [
      {
        id: 1,
        content: "Hi Sarah, we reviewed your application and would like to know more about your experience.",
        sender: "user",
        timestamp: "Yesterday",
        status: "read",
      },
      {
        id: 2,
        content: "I have attached my portfolio",
        sender: "other",
        timestamp: "Yesterday",
        status: "read",
      },
    ],
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Product Manager",
    appliedFor: "Product Manager",
    avatar: "MC",
    lastMessage: "Looking forward to hearing back",
    timestamp: "2 days ago",
    unread: 0,
    online: true,
    matchScore: 92,
    messages: [
      {
        id: 1,
        content: "Thank you for your interest in the Product Manager role at TechCorp!",
        sender: "user",
        timestamp: "2 days ago",
        status: "read",
      },
      {
        id: 2,
        content: "Looking forward to hearing back",
        sender: "other",
        timestamp: "2 days ago",
        status: "read",
      },
    ],
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "UX Designer",
    appliedFor: "UX Designer",
    avatar: "ED",
    lastMessage: "I can share my Figma portfolio",
    timestamp: "3 days ago",
    unread: 2,
    online: false,
    matchScore: 85,
    messages: [
      {
        id: 1,
        content: "Hi Emily, your design work looks impressive!",
        sender: "user",
        timestamp: "3 days ago",
        status: "read",
      },
      {
        id: 2,
        content: "I can share my Figma portfolio",
        sender: "other",
        timestamp: "3 days ago",
        status: "delivered",
      },
    ],
  },
]

export default function RecruiterMessagesPage() {
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(candidates[0])
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [selectedCandidate?.messages])

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedCandidate) return
    setMessageInput("")
  }

  const filteredCandidates = candidates.filter(
    (cand) =>
      cand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cand.role.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Messages</h1>
        <p className="mt-1 text-muted-foreground">
          Communicate with candidates
        </p>
      </div>

      <Card className="flex flex-1 overflow-hidden">
        {/* Candidates List */}
        <div className="flex w-full flex-col border-r border-border md:w-80 lg:w-96">
          <div className="border-b border-border p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search candidates..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            {filteredCandidates.map((candidate) => (
              <button
                key={candidate.id}
                type="button"
                className={`w-full border-b border-border p-4 text-left transition-colors hover:bg-secondary/50 ${
                  selectedCandidate?.id === candidate.id ? "bg-secondary" : ""
                }`}
                onClick={() => setSelectedCandidate(candidate)}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback>{candidate.avatar}</AvatarFallback>
                    </Avatar>
                    {candidate.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-green-500" />
                    )}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">{candidate.name}</span>
                      <span className="text-xs text-muted-foreground">{candidate.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-muted-foreground">{candidate.role}</p>
                      <span className="flex items-center gap-0.5 text-xs text-primary">
                        <Star className="h-3 w-3 fill-current" />
                        {candidate.matchScore}%
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm text-muted-foreground">
                      {candidate.lastMessage}
                    </p>
                  </div>
                  {candidate.unread > 0 && (
                    <Badge className="shrink-0">{candidate.unread}</Badge>
                  )}
                </div>
              </button>
            ))}
          </ScrollArea>
        </div>

        {/* Chat Area */}
        {selectedCandidate ? (
          <div className="hidden flex-1 flex-col md:flex">
            {/* Chat Header */}
            <div className="flex items-center justify-between border-b border-border p-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{selectedCandidate.avatar}</AvatarFallback>
                  </Avatar>
                  {selectedCandidate.online && (
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card bg-green-500" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{selectedCandidate.name}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {selectedCandidate.matchScore}% Match
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Applied for: {selectedCandidate.appliedFor}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon">
                  <FileText className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Phone className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Info className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {selectedCandidate.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                        message.sender === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <div
                        className={`mt-1 flex items-center justify-end gap-1 text-xs ${
                          message.sender === "user"
                            ? "text-primary-foreground/70"
                            : "text-muted-foreground"
                        }`}
                      >
                        <span>{message.timestamp}</span>
                        {message.sender === "user" && (
                          <>
                            {message.status === "read" && (
                              <CheckCheck className="h-3.5 w-3.5 text-blue-400" />
                            )}
                            {message.status === "delivered" && (
                              <CheckCheck className="h-3.5 w-3.5" />
                            )}
                            {message.status === "sent" && <Check className="h-3.5 w-3.5" />}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t border-border p-4">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Paperclip className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <ImageIcon className="h-5 w-5" />
                </Button>
                <Input
                  placeholder="Type a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                />
                <Button variant="ghost" size="icon">
                  <Smile className="h-5 w-5" />
                </Button>
                <Button size="icon" onClick={handleSendMessage}>
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="hidden flex-1 items-center justify-center md:flex">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Send className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">Select a conversation</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose a candidate to start messaging
              </p>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
