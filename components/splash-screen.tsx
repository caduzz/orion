"use client"

interface SplashScreenProps {
  onContinue: () => void
}

export default function SplashScreen({ onContinue }: SplashScreenProps) {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#0D1B2A] to-[#1a2a4a] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background elements */}


      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-6">
        {/* Logo Shield */}
        <div className="mb-8 animate-fadeIn">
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

        {/* Text content */}
        <h1 className="text-4xl font-bold text-white text-center mb-4">Seja Bem-Vindo!</h1>
        <p className="text-center text-white/80 max-w-xs leading-relaxed mb-12">
          Fique à vontade para navegar e descobrir todos os recursos feitos especialmente para facilitar sua vida.
        </p>
      </div>

      {/* Wave separator */}
      <div className="w-full h-24 relative">
        <svg
          className="w-full h-full"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,40 Q300,20 600,40 T1200,40 L1200,120 L0,120 Z" fill="white" />
        </svg>
      </div>

      {/* Bottom button */}
      <div className="w-full bg-white px-6 py-6 flex justify-end">
        <button
          onClick={onContinue}
          className="w-16 h-16 rounded-full bg-[#0D1B2A] flex items-center justify-center hover:bg-[#1a2a4a] transition-colors shadow-lg"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18l6-6-6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
      `}</style>
    </div>
  )
}
