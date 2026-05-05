import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import { Demo } from "./pages/Demo";
import Tasks from "./pages/Tasks";
import Rewards from "./pages/Rewards";
import QRCode from "./pages/QRCode";
import Feed from "./pages/Feed";
import Profile from "./pages/Profile";
import WasteManagement from "./pages/WasteManagement";
import Onboarding from "./pages/Onboarding";
import Badges from "./pages/Badges";
import Leaderboard from "./pages/Leaderboard";
import Notifications from "./pages/Notifications";
import Messages from "./pages/Messages";
import Discover from "./pages/Discover";
import Clans from "./pages/Clans";
import Settings from "./pages/Settings";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Home as HomeIcon, CheckCircle, Gift, Zap, Users, User, Trash2, Award, Trophy, Settings as SettingsIcon } from "lucide-react";
import { getLoginUrl } from "@/const";

function Navigation() {
  const [location, setLocation] = useLocation();

  const navItems = [
    { path: "/", icon: HomeIcon, label: "Anasayfa" },
    { path: "/tasks", icon: CheckCircle, label: "Görevler" },
    { path: "/badges", icon: Award, label: "Rozetler" },
    { path: "/leaderboard", icon: Trophy, label: "Lider" },
    { path: "/feed", icon: Users, label: "Feed" },
    { path: "/profile", icon: User, label: "Profil" },
    { path: "/settings", icon: SettingsIcon, label: "Ayarlar" },
  ];

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-teal-200 shadow-lg"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-around items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;

            return (
              <motion.button
                key={item.path}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setLocation(item.path)}
                className={`flex flex-col items-center justify-center py-3 px-4 transition-colors ${
                  isActive
                    ? "text-green-600 border-t-2 border-green-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <Icon className="w-6 h-6 mb-1" />
                <span className="text-xs font-semibold hidden sm:inline">
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}

function Router() {
  const [location] = useLocation();
  const showNav = !['/onboarding', '/login'].includes(location);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1 pb-24">
        <Switch>
          <Route path={"/onboarding"} component={Onboarding} />
          <Route path={"/"} component={Home} />
          <Route path={"/tasks"} component={Tasks} />
          <Route path={"/qr-code"} component={QRCode} />
          <Route path={"/qr"} component={QRCode} />
          <Route path={"/rewards"} component={Rewards} />
          <Route path={"/feed"} component={Feed} />
          <Route path={"/profile"} component={Profile} />
          <Route path={"/waste"} component={WasteManagement} />
          <Route path={"/badges"} component={Badges} />
          <Route path={"/leaderboard"} component={Leaderboard} />
          <Route path={"/notifications"} component={Notifications} />
          <Route path={"/messages"} component={Messages} />
          <Route path={"/discover"} component={Discover} />
          <Route path={"/clans"} component={Clans} />
          <Route path="/settings" component={Settings} />
          <Route path="/demo" component={Demo} />
          <Route path={"/404"} component={NotFound} />
          {/* Final fallback route */}
          <Route component={NotFound} />
        </Switch>
      </div>
      {showNav && <Navigation />}
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
