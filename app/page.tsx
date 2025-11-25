"use client"

import { useState } from "react"
import SplashScreen from "@/components/splash-screen"
import LoginScreen from "@/components/login-screen"
import HomeScreen from "@/components/home-screen"
import AgendaScreen from "@/components/agenda-screen"
import ProfileScreen from "@/components/profile-screen"
import SettingsScreen from "@/components/settings-screen"
import PrivacyScreen from "@/components/privacy-screen"

export type ScreenType = "splash" | "login" | "home" | "agenda" | "profile" | "settings" | "privacy"

export default function Page() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>("splash")

  const handleNavigation = (screen: ScreenType) => {
    if(screen)
    setCurrentScreen(screen)
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "splash":
        return <SplashScreen onContinue={() => handleNavigation("login")} />
      case "login":
        return <LoginScreen onLogin={() => handleNavigation("home")} />
      case "home":
        return <HomeScreen onNavigate={handleNavigation} />
      case "agenda":
        return <AgendaScreen onNavigate={handleNavigation} />
      case "profile":
        return <ProfileScreen onNavigate={handleNavigation} />
      case "settings":
        return <SettingsScreen onNavigate={handleNavigation} />
      case "privacy":
        return <PrivacyScreen onNavigate={handleNavigation} />
      default:
        return <SplashScreen onContinue={() => handleNavigation("login")} />
    }
  }

  return renderScreen()
}
