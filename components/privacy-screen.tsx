"use client"

import { ScreenType } from "@/app/page"
import { ArrowLeft } from "lucide-react"

interface PrivacyScreenProps {
  onNavigate: (screen: ScreenType) => void
}

export default function PrivacyScreen({ onNavigate }: PrivacyScreenProps) {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col pb-20">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between">
        <button onClick={() => onNavigate("settings")} className="text-foreground/60">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl font-bold text-[#0D1B2A] flex-1 text-center">ORION</h1>
        <div className="w-6" />
      </div>

      {/* Title */}
      <div className="px-6 py-6">
        <h2 className="text-lg font-bold text-[#0D1B2A]">Política de privacidade</h2>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        <div className="prose prose-sm max-w-none">
          <h3 className="text-sm font-bold text-[#0D1B2A] mt-6 mb-3">POLÍTICA DE PRIVACIDADE DO APLICATIVO</h3>
          <p className="text-xs text-foreground leading-relaxed mb-4">
            Esta Política de Privacidade descreve como o nosso aplicativo coleta, utiliza, armazena e protege as
            informações dos usuários. Ao instalar ou utilizar o aplicativo, você concorda com os termos descritos a
            seguir.
          </p>

          <h4 className="text-sm font-semibold text-[#0D1B2A] mt-5 mb-2">1. COLETA DE INFORMAÇÕES</h4>
          <p className="text-xs text-foreground/80 mb-3">O aplicativo pode coletar:</p>
          <ul className="text-xs text-foreground/80 space-y-2 ml-4 mb-4">
            <li>
              • <strong>Informações fornecidas pelo usuário:</strong> nome, e-mail, telefone e demais dados cadastrados
              voluntariamente.
            </li>
            <li>
              • <strong>Informações automáticas:</strong> modelo do dispositivo, sistema operacional, endereço IP,
              identificadores únicos e dados de app.
            </li>
            <li>
              • <strong>Permissões específicas:</strong> câmera, localização, notificações, fotos ou armazenamento,
              quando estritamente necessárias para o funcionamento das funcionalidades do aplicativo. Todas as
              permissões serão solicitadas previamente.
            </li>
          </ul>

          <h4 className="text-sm font-semibold text-[#0D1B2A] mt-5 mb-2">2. COMO UTILIZAMOS AS INFORMAÇÕES</h4>
          <p className="text-xs text-foreground/80 mb-3">As informações coletadas são utilizadas para:</p>
          <ul className="text-xs text-foreground/80 space-y-2 ml-4 mb-4">
            <li>• Operar e melhorar as funcionalidades do aplicativo;</li>
            <li>• Personalizar a experiência do usuário;</li>
            <li>• Enviar avisos, alertas e comunicações;</li>
            <li>• Proteger a segurança e integridade do aplicativo;</li>
            <li>• Cumprir com obrigações legais.</li>
          </ul>

          <h4 className="text-sm font-semibold text-[#0D1B2A] mt-5 mb-2">3. SEGURANÇA E PROTEÇÃO</h4>
          <p className="text-xs text-foreground/80 mb-4">
            Implementamos medidas técnicas, administrativas e físicas para proteger as informações pessoais contra
            acessos, alterações, divulgações ou destruições não autorizadas. Porém, nenhuma transmissão pela internet é
            totalmente segura.
          </p>

          <h4 className="text-sm font-semibold text-[#0D1B2A] mt-5 mb-2">4. COMPARTILHAMENTO DE DADOS</h4>
          <p className="text-xs text-foreground/80 mb-4">
            Seus dados pessoais não serão compartilhados com terceiros, exceto quando exigido por lei ou quando você
            autorizar explicitamente.
          </p>

          <h4 className="text-sm font-semibold text-[#0D1B2A] mt-5 mb-2">5. DIREITOS DO USUÁRIO</h4>
          <p className="text-xs text-foreground/80 mb-4">
            Você possui o direito de acessar, corrigir ou solicitar a exclusão de suas informações pessoais, mediante
            solicitação formal.
          </p>

          <p className="text-xs text-foreground/60 mt-8 text-center border-t border-slate-200 pt-4">
            Última atualização: Novembro 2025
          </p>
        </div>
      </div>
    </div>
  )
}
