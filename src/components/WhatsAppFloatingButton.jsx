import React from 'react';
import { companyInfo } from '../data/content';

export default function WhatsAppFloatingButton() {
  const defaultMessage = "Bonjour Global Softworks Innovation ! Je viens de visiter votre site web et je souhaite échanger avec vous concernant un projet.";
  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp || '237691862447'}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <aside aria-label="Contact WhatsApp" className="fixed bottom-6 right-6 z-40 group">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter sur WhatsApp Business"
        className="flex items-center gap-3 bg-[#0B2A6B] hover:bg-[#071F52] text-white pl-3.5 pr-4 py-2.5 rounded-full shadow-2xl hover:shadow-[#0B2A6B]/40 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer border border-white/20 backdrop-blur-md"
      >
        <div className="relative w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center text-white shrink-0 shadow-md">
          <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.044.102-.115.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824z" />
          </svg>
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#0B2A6B] rounded-full" />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[10px] text-slate-300 font-semibold tracking-wide uppercase leading-tight">Support Direct</span>
          <span className="text-xs font-bold text-white group-hover:text-[#FBBF24] transition-colors leading-tight">WhatsApp Pro</span>
        </div>
      </a>
    </aside>
  );
}
