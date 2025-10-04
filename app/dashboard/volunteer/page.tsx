import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Calendar, MapPin, Users, TrendingUp, Clock, CheckCircle2 } from "lucide-react"

export default function VolunteerDashboard() {
  // Mock data
  const upcomingEvents = [
    {
      id: 1,
      title: "Beach Cleanup Drive",
      date: "2025-01-15",
      time: "09:00 AM",
      location: "Santa Monica Beach",
      participants: 45,
      status: "approved",
    },
    {
      id: 2,
      title: "Food Bank Distribution",
      date: "2025-01-20",
      time: "02:00 PM",
      location: "Community Center",
      participants: 32,
      status: "pending",
    },
  ]

  const recentPosts = [
    {
      id: 1,
      event: "Beach Cleanup Drive",
      author: "Sarah Johnson",
      content: "Looking forward to this weekend! Who else is joining?",
      likes: 12,
      comments: 5,
      time: "2 hours ago",
    },
    {
      id: 2,
      event: "Food Bank Distribution",
      author: "Mike Chen",
      content: "First time volunteering here. Any tips for newcomers?",
      likes: 8,
      comments: 3,
      time: "5 hours ago",
    },
  ]

  const stats = [
    { label: "Events Joined", value: "12", icon: Calendar },
    { label: "Hours Volunteered", value: "48", icon: Clock },
    { label: "Events Completed", value: "8", icon: CheckCircle2 },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Volunteer!</h1>
        <p className="text-muted-foreground">Here's what's happening with your volunteer activities</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upcoming Events */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Your Upcoming Events</CardTitle>
                  <CardDescription>Events you've registered for</CardDescription>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href="/events">Browse More</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">{event.title}</h3>
                      <Badge variant={event.status === "approved" ? "default" : "secondary"}>{event.status}</Badge>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {event.date} at {event.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{event.participants} participants</span>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/events/${event.id}`}>View Details</Link>
                      </Button>
                      <Button size="sm" variant="ghost">
                        Cancel Registration
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest posts from your events</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentPosts.map((post) => (
                <div key={post.id} className="p-4 rounded-lg border border-border">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium">{post.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {post.event} • {post.time}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm mb-3">{post.content}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <button className="hover:text-foreground transition-colors">❤️ {post.likes}</button>
                    <button className="hover:text-foreground transition-colors">💬 {post.comments}</button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Trending Events</CardTitle>
              <CardDescription>Popular in your area</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { title: "Tree Planting Initiative", participants: 89 },
                { title: "Senior Care Visit", participants: 67 },
                { title: "Youth Mentorship Program", participants: 54 },
              ].map((event, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  <div className="flex-1">
                    <p className="font-medium text-sm">{event.title}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3" />
                      {event.participants} interested
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button asChild className="w-full bg-transparent" variant="outline">
                <Link href="/events">Find Events</Link>
              </Button>
              <Button asChild className="w-full bg-transparent" variant="outline">
                <Link href="/profile/history">View History</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
