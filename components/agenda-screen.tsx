"use client"

import { ScreenType } from "@/app/page"
import { useState } from "react"

interface AgendaScreenProps {
  onNavigate: (screen: ScreenType) => void
}

export default function AgendaScreen({ onNavigate }: AgendaScreenProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 10))

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  const daysInMonth = getDaysInMonth(currentMonth)
  const firstDay = getFirstDayOfMonth(currentMonth)
  const markedDays = [3, 11, 15, 18, 22, 27]

  const monthName = currentMonth.toLocaleString("pt-BR", { month: "long", year: "numeric" })

  const schedules = [
    { team: "ROMU A - EQUIPE A", date: "16/11/2025", type: "Plantão" },
    { team: "ROMU A - EQUIPE A", date: "14/11/2025", type: "Plantão" },
    { team: "ROMU A - EQUIPE A", date: "15/11/2025", type: "Plantão" },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col pb-20">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-[#0F1B36]">ORION</h1>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Calendar */}
        <div className="bg-white rounded-lg p-4 mb-6 border border-slate-200">
          {/* Month navigation */}
          <div className="flex justify-between items-center mb-6">
            <button onClick={handlePrevMonth} className="text-foreground/60">
              ←
            </button>
            <h3 className="text-center font-semibold text-foreground capitalize">{monthName}</h3>
            <button onClick={handleNextMonth} className="text-foreground/60">
              →
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"].map((day) => (
              <div key={day} className="text-center text-xs font-semibold text-foreground/60 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const isMarked = markedDays.includes(day)
              return (
                <div
                  key={day}
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium ${
                    isMarked ? "bg-[#1f92d6] text-white" : "text-foreground hover:bg-slate-100"
                  }`}
                >
                  {day}
                </div>
              )
            })}
          </div>
        </div>

        {/* Schedules list */}
        <div className="space-y-3">
          {schedules.map((schedule, idx) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-lg border border-slate-200 flex items-center justify-between"
            >
              <div className="flex-1">
                <p className="font-semibold text-foreground text-sm">{schedule.team}</p>
                <p className="text-xs text-foreground/60 mt-1">{schedule.date}</p>
                <p className="text-xs text-foreground/50 mt-1">{schedule.type}</p>
              </div>
              <div className="w-3 h-3 rounded-full bg-[#1f92d6]" />
            </div>
          ))}
        </div>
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
          className="flex flex-col items-center justify-center w-16 h-16 text-[#0F1B36]"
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
