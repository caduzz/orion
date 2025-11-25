"use client"

import { ScreenType } from "@/app/page"
import { AiOutlineUser } from "react-icons/ai"

interface HomeScreenProps {
  onNavigate: (screen: ScreenType) => void
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  const schedules = [
    { team: "ROMU A - EQUIPE A", date: "23/11/2025", type: "Plantão" },
    { team: "ROMU A - EQUIPE A", date: "28/11/2025", type: "Plantão" },
    { team: "ROMU A - EQUIPE A", date: "10/12/2025", type: "Plantão" },
  ]

  const teamMembers = [
    { name: "Marileide barbosa veloso", role: "Supervisor do plantão", avatar: "👩" },
    { name: "Paulo sergio torres da silva", role: "Motorista", avatar: "👨" },
    { name: "Marcos de barros tupina", role: "Patrulheiro", avatar: "👨" },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 py-6 flex justify-between items-center border-b border-slate-200">
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-[#0D1B2A]">ORION</h1>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-24">
        {/* Greeting */}
        <div className="w-full flex justify-between">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-[#0D1B2A]">Bom dia, ícaro!</h2>
            <p className="text-foreground/60 mt-2">Vamos conferir o que temos para hoje.</p>
          </div>
          <div>
            <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-foreground cursosr-pointer">
              <img src="/user-icon.png" />
            </button>
          </div>
        </div>

        {/* Agenda section */}
        <div className="mb-8">
          <div className="mb-4 space-y-2">
            <h3 className="text-lg font-semibold text-[#0D1B2A]">Agenda</h3>
            <p className="text-foreground/60">Confira sua agenda de hoje:</p>
          </div>
          <div className="space-y-3 bg-white p-3 rounded-lg">
            {schedules.map((schedule, idx) => (
              <div
                key={idx}
                className="bg-[#F2F2F2] p-4 rounded-lg flex items-center justify-between"
              >
                <div className="flex-1">
                  <p className="font-semibold text-foreground text-sm">{schedule.team} · {schedule.date}</p>
                  <p className="text-xs text-foreground/50 mt-1">{schedule.type}</p>
                </div>
                <div className="w-3 h-3 rounded-full bg-[#1f92d6]" />
              </div>
            ))}
          </div>
        </div>

        {/* Team section */}
        <div className="mb-4 bg-white p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-[#0D1B2A] mb-4">ROMU A - EQUIPE A</h3>
          <div className="space-y-3">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-[#F2F2F2] p-4 rounded-lg flex items-center gap-3">
                <div className="w-10 h-10 bg-[#0D1B2A] rounded-full flex items-center justify-center text-lg">
                  {member.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground text-sm">{member.name}</p>
                  <p className="text-xs text-foreground/60">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around items-center h-20 max-w-md mx-auto">
        <button
          onClick={() => onNavigate("home")}
          className="flex flex-col items-center justify-center w-16 h-16 text-[#0D1B2A]"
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
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </button>
      </div>
    </div>
  )
}
