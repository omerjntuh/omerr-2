import { Link } from "wouter";
import { BookOpen, BarChart3, MessageSquare, Lock, GraduationCap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl">JNTU EduAssist</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {isAuthenticated ? (
              <Link href="/dashboard">
                <Button data-testid="button-dashboard">Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" data-testid="button-login">Sign In</Button>
                </Link>
                <Link href="/signup">
                  <Button data-testid="button-signup">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5Qzk4QjIiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-6">
            Trusted by 10,000+ JNTU Students
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Your Complete
            <span className="text-primary"> Academic Companion</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Access study materials, check your results, and get instant help from our AI tutor - all in one place. Available in multiple languages.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="h-14 px-8 text-lg" data-testid="button-get-started">
                <BookOpen className="mr-2 h-5 w-5" />
                Browse Materials
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg" data-testid="button-create-account">
                Create Free Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12">
            Everything You Need to Succeed
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="relative group">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Study Materials</CardTitle>
                <CardDescription>
                  Access syllabus, notes, and previous papers organized by semester and subject
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/dashboard?tab=materials">
                  <Button variant="secondary" className="w-full" data-testid="button-browse-materials">
                    Browse Now
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="relative group">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-chart-2" />
                </div>
                <CardTitle>Check Results</CardTitle>
                <CardDescription>
                  View your semester results, SGPA, CGPA, and track your academic progress
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/dashboard?tab=results">
                  <Button variant="secondary" className="w-full" data-testid="button-check-results">
                    View Results
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="relative group">
              <CardHeader>
                <div className="absolute top-4 right-4">
                  <Badge variant="outline" className="text-xs bg-accent/20">
                    <Lock className="h-3 w-3 mr-1" />
                    Login Required
                  </Badge>
                </div>
                <div className="h-12 w-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-chart-3" />
                </div>
                <CardTitle>AI Tutor</CardTitle>
                <CardDescription>
                  Get instant answers to your academic questions in your preferred language
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={isAuthenticated ? "/dashboard?tab=tutor" : "/login?redirect=/dashboard?tab=tutor"}>
                  <Button variant="secondary" className="w-full" data-testid="button-ai-tutor">
                    {isAuthenticated ? "Ask AI Tutor" : "Sign In to Access"}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                Access Anytime, Anywhere
              </h2>
              <p className="text-muted-foreground mb-6">
                Study materials and results are available 24/7. No need to wait in long queues or visit the university office.
              </p>
              <ul className="space-y-3">
                {["Instant access to syllabi and notes", "Previous year question papers", "CGPA and SGPA calculator", "Semester-wise result tracking"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg p-8 flex items-center justify-center min-h-[300px]">
              <BookOpen className="h-32 w-32 text-primary/40" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 bg-gradient-to-br from-chart-3/20 to-chart-4/20 rounded-lg p-8 flex items-center justify-center min-h-[300px]">
              <Globe className="h-32 w-32 text-chart-3/40" />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                Multi-language Support
              </h2>
              <p className="text-muted-foreground mb-6">
                Our AI tutor speaks your language. Get answers in English, Hindi, Telugu, or Urdu - whatever you're comfortable with.
              </p>
              <div className="flex flex-wrap gap-2">
                {["English", "Hindi", "Telugu", "Urdu"].map((lang) => (
                  <Badge key={lang} variant="secondary" className="px-4 py-2">
                    {lang}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="font-semibold">JNTU EduAssist</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Your trusted academic companion for JNTU students
          </p>
        </div>
      </footer>
    </div>
  );
}
