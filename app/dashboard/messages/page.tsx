"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  FileText,
  Smile,
} from "lucide-react"

interface Message {
  id: number
  content: string
  sender: "user" | "other"
  timestamp: string
  status: "sent" | "delivered" | "read"
  type: "text" | "file" | "image"
}

interface Conversation {
  id: number
  name: string
  company: string
  role: string
  avatar: string
  lastMessage: string
  timestamp: string
  unread: number
  online: boolean
  messages: Message[]
}

const conversations: Conversation[] = [
  {
    id: 1,
    name: "Sarah Miller",
    company: "TechCorp Inc.",
    role: "HR Manager",
    avatar: "SM",
    lastMessage: "Looking forward to the interview!",
    timestamp: "10:30 AM",
    unread: 2,
    online: true,
    messages: [
      {
        id: 1,
        content: "Hi John! Thanks for applying to our Senior Software Engineer position.",
        sender: "other",
        timestamp: "9:00 AM",
        status: "read",
        type: "text",
      },
      {
        id: 2,
        content: "Hi Sarah! Thank you for reaching out. I'm very excited about this opportunity.",
        sender: "user",
        timestamp: "9:15 AM",
        status: "read",
        type: "text",
      },
      {
        id: 3,
        content: "Your profile looks great! We'd love to schedule a technical interview with you.",
        sender: "other",
        timestamp: "9:45 AM",
        status: "read",
        type: "text",
      },
      {
        id: 4,
        content: "Would next Tuesday at 2 PM work for you?",
        sender: "other",
        timestamp: "9:46 AM",
        status: "read",
        type: "text",
      },
      {
        id: 5,
        content: "Yes, that works perfectly for me! Should I prepare anything specific?",
        sender: "user",
        timestamp: "10:00 AM",
        status: "read",
        type: "text",
      },
      {
        id: 6,
        content: "Great! Please review our tech stack (React, Node.js, AWS). The interview will cover system design and coding.",
        sender: "other",
        timestamp: "10:15 AM",
        status: "read",
        type: "text",
      },
      {
        id: 7,
        content: "Looking forward to the interview!",
        sender: "other",
        timestamp: "10:30 AM",
        status: "delivered",
        type: "text",
      },
    ],
  },
  {
    id: 2,
    name: "Michael Chen",
    company: "StartupXYZ",
    role: "CTO",
    avatar: "MC",
    lastMessage: "Can you share your portfolio?",
    timestamp: "Yesterday",
    unread: 0,
    online: false,
    messages: [
      {
        id: 1,
        content: "Hi John, I saw your application for the Full Stack role.",
        sender: "other",
        timestamp: "Yesterday",
        status: "read",
        type: "text",
      },
      {
        id: 2,
        content: "Can you share your portfolio?",
        sender: "other",
        timestamp: "Yesterday",
        status: "read",
        type: "text",
      },
    ],
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    company: "Digital Agency Co.",
    role: "Talent Acquisition",
    avatar: "ER",
    lastMessage: "Thanks for your interest!",
    timestamp: "2 days ago",
    unread: 0,
    online: true,
    messages: [
      {
        id: 1,
        content: "Thank you for applying to our Frontend Engineer position!",
        sender: "other",
        timestamp: "2 days ago",
        status: "read",
        type: "text",
      },
      {
        id: 2,
        content: "Thanks for your interest!",
        sender: "other",
        timestamp: "2 days ago",
        status: "read",
        type: "text",
      },
    ],
  },
  {
    id: 4,
    name: "David Kim",
    company: "CloudScale Systems",
    role: "Engineering Lead",
    avatar: "DK",
    lastMessage: "Your technical assessment results are in",
    timestamp: "3 days ago",
    unread: 1,
    online: false,
    messages: [
      {
        id: 1,
        content: "Hi John! Hope you're doing well.",
        sender: "other",
        timestamp: "3 days ago",
        status: "read",
        type: "text",
      },
      {
        id: 2,
        content: "Your technical assessment results are in",
        sender: "other",
        timestamp: "3 days ago",
        status: "delivered",
        type: "text",
      },
    ],
  },
]

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0])
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [selectedConversation?.messages])

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedConversation) return
    setMessageInput("")
  }

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.company.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Messages</h1>
        <p className="mt-1 text-muted-foreground">
          Chat with recruiters and hiring managers
        </p>
      </div>

      <Card className="flex flex-1 overflow-hidden">
        {/* Conversations List */}
        <div className="flex w-full flex-col border-r border-border md:w-80 lg:w-96">
          <div className="border-b border-border p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            {filteredConversations.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                className={`w-full border-b border-border p-4 text-left transition-colors hover:bg-secondary/50 ${
                  selectedConversation?.id === conversation.id ? "bg-secondary" : ""
                }`}
                onClick={() => setSelectedConversation(conversation)}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback>{conversation.avatar}</AvatarFallback>
                    </Avatar>
                    {conversation.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-green-500" />
                    )}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">{conversation.name}</span>
                      <span className="text-xs text-muted-foreground">{conversation.timestamp}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{conversation.company}</p>
                    <p className="mt-1 truncate text-sm text-muted-foreground">
                      {conversation.lastMessage}
                    </p>
                  </div>
                  {conversation.unread > 0 && (
                    <Badge className="shrink-0">{conversation.unread}</Badge>
                  )}
                </div>
              </button>
            ))}
          </ScrollArea>
        </div>

        {/* Chat Area */}
        {selectedConversation ? (
          <div className="hidden flex-1 flex-col md:flex">
            {/* Chat Header */}
            <div className="flex items-center justify-between border-b border-border p-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{selectedConversation.avatar}</AvatarFallback>
                  </Avatar>
                  {selectedConversation.online && (
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card bg-green-500" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{selectedConversation.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedConversation.role} at {selectedConversation.company}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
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
                {selectedConversation.messages.map((message) => (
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
                Choose a conversation from the list to start messaging
              </p>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
