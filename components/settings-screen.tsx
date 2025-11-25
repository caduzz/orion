"use client"

import { ScreenType } from "@/app/page"
import { ArrowLeft } from "lucide-react"

interface SettingsScreenProps {
  onNavigate: (screen: ScreenType) => void
}

export default function SettingsScreen({ onNavigate }: SettingsScreenProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col pb-20">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between">
        <button onClick={() => onNavigate("profile")} className="text-foreground/60">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold text-[#0D1B2A] flex-1 text-center">ORION</h1>
        <div className="w-6" />
      </div>

      {/* Title */}
      <div className="px-6 py-6">
        <h2 className="text-2xl font-bold text-[#0D1B2A]">Configurações</h2>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto px-6">
        <div className="space-y-2">
          {/* Edit Information */}
          <button
            onClick={() => onNavigate("profile")}
            className="w-full bg-white p-4 rounded-lg border border-slate-200 flex items-center justify-between hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">✏️</div>
              <span className="font-medium text-foreground">Editar informações</span>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Privacy Policy */}
          <button
            onClick={() => onNavigate("privacy")}
            className="w-full bg-white p-4 rounded-lg border border-slate-200 flex items-center justify-between hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">📋</div>
              <span className="font-medium text-foreground">Política de privacidade</span>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Contact */}
          <button className="w-full bg-white p-4 rounded-lg border border-slate-200 flex items-center justify-between hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">📞</div>
              <span className="font-medium text-foreground">Contato</span>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Logout */}
          <button
            onClick={() => onNavigate("login")}
            className="w-full bg-white p-4 rounded-lg border border-slate-200 flex items-center justify-between hover:bg-red-50 transition-colors mt-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">🚪</div>
              <span className="font-medium text-red-600">Sair</span>
            </div>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-red-600"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
