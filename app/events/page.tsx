"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { Calendar, MapPin, Users, Search } from "lucide-react"

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")

  // Mock events data
  const events = [
    {
      id: 1,
      title: "Beach Cleanup Drive",
      description: "Join us for a morning of cleaning up our beautiful beaches and protecting marine life.",
      date: "2025-01-15",
      time: "09:00 AM",
      location: "Santa Monica Beach",
      category: "Environment",
      participants: 45,
      maxParticipants: 60,
      status: "open",
      image: "/beach-cleanup-volunteers.png",
    },
    {
      id: 2,
      title: "Food Bank Distribution",
      description: "Help distribute food packages to families in need in our community.",
      date: "2025-01-20",
      time: "02:00 PM",
      location: "Community Center",
      category: "Community",
      participants: 32,
      maxParticipants: 40,
      status: "open",
      image: "/food-bank-volunteers-helping.jpg",
    },
    {
      id: 3,
      title: "Senior Care Visit",
      description: "Spend quality time with seniors at the local care home, sharing stories and companionship.",
      date: "2025-01-18",
      time: "10:00 AM",
      location: "Sunshine Senior Home",
      category: "Healthcare",
      participants: 28,
      maxParticipants: 30,
      status: "open",
      image: "/volunteers-with-elderly-people.jpg",
    },
    {
      id: 4,
      title: "Youth Mentorship Program",
      description: "Mentor young students and help them with homework and life skills.",
      date: "2025-01-22",
      time: "04:00 PM",
      location: "Lincoln High School",
      category: "Education",
      participants: 54,
      maxParticipants: 50,
      status: "full",
      image: "/mentoring-students-education.jpg",
    },
    {
      id: 5,
      title: "Animal Shelter Support",
      description: "Help care for rescued animals and assist with shelter maintenance.",
      date: "2025-01-25",
      time: "11:00 AM",
      location: "Happy Paws Shelter",
      category: "Animals",
      participants: 19,
      maxParticipants: 25,
      status: "open",
      image: "/volunteers-at-animal-shelter.jpg",
    },
    {
      id: 6,
      title: "Tree Planting Initiative",
      description: "Plant trees in urban areas to improve air quality and create green spaces.",
      date: "2025-01-28",
      time: "08:00 AM",
      location: "Central Park",
      category: "Environment",
      participants: 89,
      maxParticipants: 100,
      status: "open",
      image: "/volunteers-planting-trees.jpg",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Discover Events</h1>
        <p className="text-muted-foreground">Find volunteer opportunities that match your interests</p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="environment">Environment</SelectItem>
                <SelectItem value="community">Community</SelectItem>
                <SelectItem value="healthcare">Healthcare</SelectItem>
                <SelectItem value="education">Education</SelectItem>
                <SelectItem value="animals">Animals</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Dates</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Events Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video relative overflow-hidden bg-muted">
              <img src={event.image || "/placeholder.svg"} alt={event.title} className="object-cover w-full h-full" />
              <Badge className="absolute top-3 right-3">{event.category}</Badge>
            </div>
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-lg leading-tight">{event.title}</CardTitle>
                {event.status === "full" && <Badge variant="secondary">Full</Badge>}
              </div>
              <CardDescription className="line-clamp-2 leading-relaxed">{event.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm text-muted-foreground">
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
                  <span>
                    {event.participants}/{event.maxParticipants} participants
                  </span>
                </div>
              </div>
              <Button asChild className="w-full" disabled={event.status === "full"}>
                <Link href={`/events/${event.id}`}>{event.status === "full" ? "Event Full" : "View Details"}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
