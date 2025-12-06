import { lazy, Suspense, useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { GraduationCap, User, BookOpen, BarChart3, MessageSquare, Settings, LogOut, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";
import { ProfileSkeleton, MaterialsSkeleton, ResultsSkeleton, ChatSkeleton } from "@/components/LoadingSkeleton";

const ProfileTab = lazy(() => import("@/components/dashboard/ProfileTab"));
const MaterialsTab = lazy(() => import("@/components/dashboard/MaterialsTab"));
const ResultsTab = lazy(() => import("@/components/dashboard/ResultsTab"));
const AITutorTab = lazy(() => import("@/components/dashboard/AITutorTab"));
const SettingsTab = lazy(() => import("@/components/dashboard/SettingsTab"));

export default function Dashboard() {
  const [location, setLocation] = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  
  const params = new URLSearchParams(location.split("?")[1] || "");
  const initialTab = params.get("tab") || "materials";
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const params = new URLSearchParams(location.split("?")[1] || "");
    const tab = params.get("tab");
    if (tab) {
      setActiveTab(tab);
    }
  }, [location]);

  const handleTabChange = (value: string) => {
    if (value === "tutor" && !isAuthenticated) {
      setShowAuthDialog(true);
      return;
    }
    if (value === "profile" && !isAuthenticated) {
      setShowAuthDialog(true);
      return;
    }
    if (value === "settings" && !isAuthenticated) {
      setShowAuthDialog(true);
      return;
    }
    setActiveTab(value);
    setLocation(`/dashboard?tab=${value}`);
  };

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl hidden sm:inline">JNTU EduAssist</span>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 px-2 gap-2" data-testid="button-user-menu">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:inline text-sm font-medium">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.hallTicket}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => handleTabChange("profile")}>
                    <User className="mr-2 h-4 w-4" />
                    My Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleTabChange("settings")}>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" data-testid="button-login">
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm" data-testid="button-signup">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 h-auto p-1">
            <TabsTrigger
              value="profile"
              className="flex items-center gap-2 py-3"
              data-testid="tab-profile"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Profile</span>
              {!isAuthenticated && <Lock className="h-3 w-3 text-muted-foreground" />}
            </TabsTrigger>
            <TabsTrigger
              value="materials"
              className="flex items-center gap-2 py-3"
              data-testid="tab-materials"
            >
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Materials</span>
            </TabsTrigger>
            <TabsTrigger
              value="results"
              className="flex items-center gap-2 py-3"
              data-testid="tab-results"
            >
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Results</span>
            </TabsTrigger>
            <TabsTrigger
              value="tutor"
              className="flex items-center gap-2 py-3 relative"
              data-testid="tab-tutor"
            >
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">AI Tutor</span>
              {!isAuthenticated && <Lock className="h-3 w-3 text-muted-foreground" />}
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="flex items-center gap-2 py-3"
              data-testid="tab-settings"
            >
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Settings</span>
              {!isAuthenticated && <Lock className="h-3 w-3 text-muted-foreground" />}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6">
            {isAuthenticated ? (
              <Suspense fallback={<ProfileSkeleton />}>
                <ProfileTab />
              </Suspense>
            ) : (
              <GuestRestriction feature="Profile" />
            )}
          </TabsContent>

          <TabsContent value="materials" className="mt-6">
            <Suspense fallback={<MaterialsSkeleton />}>
              <MaterialsTab />
            </Suspense>
          </TabsContent>

          <TabsContent value="results" className="mt-6">
            <Suspense fallback={<ResultsSkeleton />}>
              <ResultsTab />
            </Suspense>
          </TabsContent>

          <TabsContent value="tutor" className="mt-6">
            {isAuthenticated ? (
              <Suspense fallback={<ChatSkeleton />}>
                <AITutorTab />
              </Suspense>
            ) : (
              <GuestRestriction feature="AI Tutor" />
            )}
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            {isAuthenticated ? (
              <Suspense fallback={<ProfileSkeleton />}>
                <SettingsTab />
              </Suspense>
            ) : (
              <GuestRestriction feature="Settings" />
            )}
          </TabsContent>
        </Tabs>
      </main>

      <Dialog open={showAuthDialog} onOpenChange={setShowAuthDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-primary" />
              Sign In Required
            </DialogTitle>
            <DialogDescription>
              Create a free account to unlock premium features like AI Tutor, save your progress, and personalize your experience.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-5 w-5 text-chart-3" />
              <span className="text-sm">AI Tutor in multiple languages</span>
            </div>
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-primary" />
              <span className="text-sm">Save your profile and track progress</span>
            </div>
            <div className="flex items-center gap-3">
              <BarChart3 className="h-5 w-5 text-chart-2" />
              <span className="text-sm">Auto-load your results</span>
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setShowAuthDialog(false)}>
              Continue as Guest
            </Button>
            <Link href="/signup" className="w-full sm:w-auto">
              <Button className="w-full" onClick={() => setShowAuthDialog(false)}>
                Create Free Account
              </Button>
            </Link>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function GuestRestriction({ feature }: { feature: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-6">
        <Lock className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-semibold mb-2">{feature} requires an account</h3>
      <p className="text-muted-foreground mb-6 max-w-md">
        Create a free account to access {feature.toLowerCase()}, save your progress, and unlock all premium features.
      </p>
      <div className="flex gap-4">
        <Link href="/login">
          <Button variant="outline">Sign In</Button>
        </Link>
        <Link href="/signup">
          <Button>Create Account</Button>
        </Link>
      </div>
    </div>
  );
}
