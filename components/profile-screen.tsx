"use client"

import { ScreenType } from "@/app/page"
import { ArrowLeft, Camera, Settings } from "lucide-react"
import { useState } from "react"

interface ProfileScreenProps {
  onNavigate: (screen: ScreenType) => void
}

export default function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false)

  const profileData = {
    name: "Ícaro Joel",
    matricula: "5414864",
    cargo: "Agente",
    email: "Joelpressao@gmail.com",
  }

  return (
    <div className="min-h-screen bg-background flex flex-col pb-20">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between">
      <div className="w-6" />
        <button onClick={() => onNavigate("home")} className="text-foreground/60">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold text-[#0D1B2A] flex-1 text-center">ORION</h1>
        <button onClick={() => onNavigate("settings")} className="text-foreground/60">
          <Settings size={20} />
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        {/* Avatar section */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-5xl relative">
            <img src="/user-icon.png" className="w-24 h-24 rounded-full" />
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#0D1B2A] rounded-full flex items-center justify-center text-white shadow-md">
              <img src="/camera-icon.png" className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Profile info */}
        <div className="h2 text-center font-semibold text-[#0D1B2A] mb-8">Perfil</div>

        <div className="space-y-4">
          {/* Name field */}
          <div className="bg-white p-4 rounded-lg border border-slate-200">
            <label className="text-xs text-foreground/60 font-medium">Nome</label>
            <input
              type="text"
              value={profileData.name}
              readOnly={!isEditing}
              className="w-full mt-2 bg-transparent text-foreground font-medium focus:outline-none"
            />
          </div>

          {/* Matrícula field */}
          <div className="bg-white p-4 rounded-lg border border-slate-200">
            <label className="text-xs text-foreground/60 font-medium">Nº de matrícula</label>
            <input
              type="text"
              value={profileData.matricula}
              readOnly={!isEditing}
              className="w-full mt-2 bg-transparent text-foreground font-medium focus:outline-none"
            />
          </div>

          {/* Cargo field */}
          <div className="bg-white p-4 rounded-lg border border-slate-200">
            <label className="text-xs text-foreground/60 font-medium">Cargo</label>
            <input
              type="text"
              value={profileData.cargo}
              readOnly={!isEditing}
              className="w-full mt-2 bg-transparent text-foreground font-medium focus:outline-none"
            />
          </div>

          {/* Email field */}
          <div className="bg-white p-4 rounded-lg border border-slate-200">
            <label className="text-xs text-foreground/60 font-medium">Email</label>
            <input
              type="email"
              value={profileData.email}
              readOnly={!isEditing}
              className="w-full mt-2 bg-transparent text-foreground font-medium focus:outline-none"
            />
          </div>
        </div>

        {/* Edit button */}
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="w-full mt-8 bg-[#0D1B2A] text-white font-semibold py-3 rounded-lg hover:bg-[#1a2a4a] transition-colors"
        >
          {isEditing ? "Salvar" : "Editar informações"}
        </button>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center h-20 max-w-md mx-auto">
        <button
          onClick={() => onNavigate("home")}
          className="flex flex-col items-center justify-center w-16 h-16 text-foreground/40 hover:text-foreground"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </svg>
        </button>
        <button
          onClick={() => onNavigate("agenda")}
          className="flex flex-col items-center justify-center w-16 h-16 text-foreground/40 hover:text-foreground"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </button>
        <button
          onClick={() => onNavigate("profile")}
          className="flex flex-col items-center justify-center w-16 h-16 text-[#0D1B2A]"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </button>
      </div>
    </div>
  )
}
