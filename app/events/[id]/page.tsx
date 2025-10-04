"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { Calendar, MapPin, Users, Clock, Heart, MessageCircle, Send } from "lucide-react"

export default function EventDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [isRegistered, setIsRegistered] = useState(false)
  const [newPost, setNewPost] = useState("")

  // Mock event data
  const event = {
    id: params.id,
    title: "Beach Cleanup Drive",
    description:
      "Join us for a morning of cleaning up our beautiful beaches and protecting marine life. We'll provide all necessary equipment including gloves, bags, and tools. This is a great opportunity to make a tangible difference in our local environment while meeting like-minded people.",
    fullDescription:
      "Our beaches are vital ecosystems that need our protection. In this event, we'll work together to remove plastic waste, debris, and other pollutants from the shoreline. All collected waste will be properly sorted for recycling where possible. We'll also conduct a brief educational session about marine conservation.",
    date: "2025-01-15",
    time: "09:00 AM - 12:00 PM",
    location: "Santa Monica Beach, Parking Lot 5",
    category: "Environment",
    participants: 45,
    maxParticipants: 60,
    organizer: "Green Earth Initiative",
    status: "approved",
    image: "/beach-cleanup-volunteers-working-together.jpg",
  }

  const posts = [
    {
      id: 1,
      author: "Sarah Johnson",
      avatar: "SJ",
      content:
        "Looking forward to this weekend! Who else is joining? This will be my third cleanup event and I love seeing the impact we make together.",
      likes: 12,
      comments: 5,
      time: "2 hours ago",
      liked: false,
    },
    {
      id: 2,
      author: "Mike Chen",
      avatar: "MC",
      content: "First time volunteering here. Any tips for newcomers? Should I bring anything specific?",
      likes: 8,
      comments: 3,
      time: "5 hours ago",
      liked: false,
    },
  ]

  const handleRegister = () => {
    setIsRegistered(true)
    toast({
      title: "Registration submitted",
      description: "Your registration is pending approval from the event manager.",
    })
  }

  const handlePost = () => {
    if (!newPost.trim()) return

    toast({
      title: "Post published",
      description: "Your post has been added to the event channel.",
    })
    setNewPost("")
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Event Header */}
          <Card>
            <div className="aspect-video relative overflow-hidden bg-muted">
              <img src={event.image || "/placeholder.svg"} alt={event.title} className="object-cover w-full h-full" />
            </div>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge>{event.category}</Badge>
                    <Badge variant="outline">{event.status}</Badge>
                  </div>
                  <CardTitle className="text-2xl mb-2">{event.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{event.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 text-sm">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Date</p>
                    <p className="text-muted-foreground">{event.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Time</p>
                    <p className="text-muted-foreground">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-muted-foreground">{event.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Participants</p>
                    <p className="text-muted-foreground">
                      {event.participants}/{event.maxParticipants} registered
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold mb-2">About This Event</h3>
                <p className="text-muted-foreground leading-relaxed">{event.fullDescription}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Organized By</h3>
                <p className="text-muted-foreground">{event.organizer}</p>
              </div>
            </CardContent>
          </Card>

          {/* Event Channel */}
          <Card>
            <CardHeader>
              <CardTitle>Event Channel</CardTitle>
              <CardDescription>Connect with other participants</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* New Post */}
              {isRegistered && (
                <div className="space-y-3">
                  <Textarea
                    placeholder="Share your thoughts or ask questions..."
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    rows={3}
                  />
                  <div className="flex justify-end">
                    <Button onClick={handlePost} size="sm">
                      <Send className="h-4 w-4 mr-2" />
                      Post
                    </Button>
                  </div>
                </div>
              )}

              {!isRegistered && (
                <div className="text-center py-8 text-muted-foreground">
                  <p>Register for this event to join the conversation</p>
                </div>
              )}

              {/* Posts */}
              <div className="space-y-4">
                {posts.map((post) => (
                  <div key={post.id} className="p-4 rounded-lg border border-border">
                    <div className="flex items-start gap-3 mb-3">
                      <Avatar>
                        <AvatarFallback>{post.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium">{post.author}</p>
                          <p className="text-xs text-muted-foreground">{post.time}</p>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{post.content}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground pl-12">
                      <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                        <Heart className="h-4 w-4" />
                        {post.likes}
                      </button>
                      <button className="flex items-center gap-1 hover:text-foreground transition-colors">
                        <MessageCircle className="h-4 w-4" />
                        {post.comments}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Registration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!isRegistered ? (
                <>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Join {event.participants} other volunteers for this event. Your registration will be reviewed by the
                    event manager.
                  </p>
                  <Button onClick={handleRegister} className="w-full">
                    Register for Event
                  </Button>
                </>
              ) : (
                <>
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-sm font-medium text-primary">Registration Pending</p>
                    <p className="text-xs text-muted-foreground mt-1">Waiting for manager approval</p>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    Cancel Registration
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Share Event</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full bg-transparent">
                Copy Link
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                Share on Social Media
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
