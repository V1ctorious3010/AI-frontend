import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Users, Heart, TrendingUp } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight text-balance lg:text-6xl">
                Make a Difference Through Volunteering
              </h1>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                Connect with meaningful volunteer opportunities in your community. Join events, make an impact, and be
                part of something bigger.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-base">
                  <Link href="/register">Get Started</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-base bg-transparent">
                  <Link href="/events">Browse Events</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/diverse-group-of-volunteers-working-together-in-co.jpg"
                alt="Volunteers working together"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Volunteer With Us</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our platform makes it easy to find, join, and manage volunteer opportunities
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Easy Event Discovery</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Browse and filter events by date, location, and category to find the perfect opportunity
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Community Engagement</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Connect with other volunteers through event channels and share experiences
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Track Your Impact</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                View your participation history and see the difference you've made
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Real-time Updates</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Get instant notifications about event updates and new opportunities
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border">
        <div className="container mx-auto px-4 py-20">
          <div className="bg-card rounded-lg p-8 md:p-12 text-center border border-border">
            <h2 className="text-3xl font-bold mb-4">Ready to Make an Impact?</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of volunteers making a difference in their communities
            </p>
            <Button asChild size="lg" className="text-base">
              <Link href="/register">Create Your Account</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
