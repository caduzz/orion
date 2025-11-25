"use client"

import { useState } from "react"

interface LoginScreenProps {
  onLogin: () => void
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [login, setLogin] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {
    if (login && password) {
      onLogin()
    }
  }

  return (
    <div className="min-h-screen w-full bg-linear-to-b from-[#0D1B2A] to-[#1a2a4a] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-10 w-32 h-32 bg-blue-400/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center px-6 mb-12">
        {/* Logo */}
        <div className="mb-8">
          <svg width="184" height="220" viewBox="0 0 184 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M51 124L108.5 152" stroke="#F8F8F8" strokeWidth="5" strokeLinejoin="round"/>
            <path d="M135 87L112.5 154.5" stroke="#F8F8F8" strokeWidth="5" strokeLinejoin="round"/>
            <path d="M56 54.5L134 88.5" stroke="#F8F8F8" strokeWidth="5" strokeLinejoin="round"/>
            <path d="M92 5L5.5 29L5 126.5L9.5 143L18 159L32 176L52 190L72.5 203L92.5 214.5L109.5 204.5L121 197.5L132.5 190L141.5 183.5L150.5 176L158.5 168.5L164.5 162L170 153L174 144L177.5 134L179 124V29L92 5Z" stroke="#F8F8F8" strokeWidth="10" strokeLinejoin="round"/>
            <path d="M56 39L59.8167 50.0557H72.168L62.1756 56.8885L65.9923 67.9443L56 61.1115L46.0077 67.9443L49.8244 56.8885L39.832 50.0557H52.1833L56 39Z" fill="#F8F8F8"/>
            <path d="M134 71L137.817 82.0557H150.168L140.176 88.8885L143.992 99.9443L134 93.1115L124.008 99.9443L127.824 88.8885L117.832 82.0557H130.183L134 71Z" fill="#F8F8F8"/>
            <path d="M111 136L114.817 147.056H127.168L117.176 153.889L120.992 164.944L111 158.111L101.008 164.944L104.824 153.889L94.832 147.056H107.183L111 136Z" fill="#F8F8F8"/>
            <path d="M50 109L53.8167 120.056H66.168L56.1756 126.889L59.9923 137.944L50 131.111L40.0077 137.944L43.8244 126.889L33.832 120.056H46.1833L50 109Z" fill="#F8F8F8"/>
          </svg>

        </div>

        {/* Title */}
        <h2 className="text-white text-2xl font-bold mb-8">Acesse sua conta</h2>

        {/* Form */}
        <div className="w-full space-y-4 mb-6">
          {/* Login field */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                  stroke="#999"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="m22 6-10 7-10-7" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Login"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg pl-12 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
            />
          </div>

          {/* Password field */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M3 10h18v8c0 2-1 3-3 3H6c-2 0-3-1-3-3v-8z"
                  stroke="#999"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 10V6c0-2 1-3 3-3h4c2 0 3 1 3 3v4"
                  stroke="#999"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="16" r="1" fill="#999" />
              </svg>
            </div>
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg pl-12 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
            />
          </div>
        </div>

        {/* Forgot password link */}
        <button className="text-sm text-white/70 hover:text-white mb-8 transition-colors">Esqueceu a senha?</button>

        {/* Continue button */}
        <button
          onClick={handleLogin}
          disabled={!login || !password}
          className="w-full bg-white text-[#0D1B2A] font-semibold py-3 rounded-lg hover:bg-white/95 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Continue
        </button>
      </div>

      {/* Wave separator at bottom */}
      <div className="w-full h-20 relative mt-auto">
        <svg
          className="w-full h-full"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,40 Q300,20 600,40 T1200,40 L1200,120 L0,120 Z" fill="white" />
        </svg>
      </div>
    </div>
  )
}
