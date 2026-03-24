import React from 'react';

const Footer = () => {
  // Certifique-se de que os arquivos estão na pasta public
  const foto1 = "foto_1.png";
  const foto2 = "foto_2.png";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;900&display=swap');
        .font-outfit { font-family: 'Outfit', sans-serif; }
        
        @keyframes floatHeart {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          50% { opacity: 0.6; }
          100% { transform: translateY(-80px) rotate(15deg); opacity: 0; }
        }
        .heart-particle {
          position: absolute;
          animation: floatHeart 5s infinite ease-in;
          pointer-events: none;
        }
      `}</style>

      {/* --- DIVISÓRIA DE TRANSIÇÃO (O "Negócio" para separar) --- */}
      <div className="relative w-full h-24 bg-[#F8FAFC] flex items-center justify-center overflow-hidden">
        {/* Linha Fina com Gradiente */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent opacity-50"></div>

        {/* Ícone de Transição Central */}
        <div className="absolute bg-white px-6 py-2 rounded-full border border-blue-50 shadow-sm flex items-center gap-3 animate-bounce duration-[3000ms]">
          <span className="text-blue-400 text-xs font-black uppercase tracking-[0.3em]">Feito com</span>
          <span className="text-rose-400 text-lg">❤️</span>
        </div>
      </div>

      {/* --- CONTEÚDO DO FOOTER --- */}
      <footer className="w-full py-20 px-4 bg-gradient-to-b from-[#F8FAFC] to-[#FFF5F6] font-outfit flex flex-col items-center relative overflow-hidden">

        {/* Partículas de Amor Flutuantes */}
        <span className="heart-particle text-rose-200 left-[15%] bottom-40 text-2xl" style={{ animationDelay: '0s' }}>✨</span>
        <span className="heart-particle text-pink-300 left-[25%] bottom-10 text-xl" style={{ animationDelay: '2.5s' }}>❤️</span>
        <span className="heart-particle text-blue-200 right-[20%] bottom-32 text-2xl" style={{ animationDelay: '1.2s' }}>💖</span>
        <span className="heart-particle text-rose-300 right-[10%] bottom-5 text-xl" style={{ animationDelay: '3.8s' }}>✨</span>

        <div className="max-w-5xl w-full relative z-10">

          {/* GALERIA DE FOTOS POLAROID */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-12 mb-20">

            {/* Foto 1: Polaroid Clássica */}
            <div className="group relative transition-all duration-700 hover:-rotate-1 hover:scale-105">
              <div className="bg-white p-4 pb-14 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.12)] rounded-sm border border-slate-50 rotate-[-4deg] group-hover:rotate-0 transition-all duration-500">
                <div className="w-64 h-80 overflow-hidden rounded-sm ring-1 ring-slate-100">
                  <img src={foto1} alt="Memória 1" className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-4 left-0 w-full text-center">
                  <p className="font-bold text-slate-300 italic text-[11px] tracking-[0.3em] uppercase">Minha Inspiração</p>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 bg-white shadow-xl rounded-2xl w-12 h-12 flex items-center justify-center text-xl group-hover:animate-spin transition-all duration-1000">
                🧸
              </div>
            </div>

            {/* Foto 2: Polaroid Clássica */}
            <div className="group relative transition-all duration-700 hover:rotate-1 hover:scale-105">
              <div className="bg-white p-4 pb-14 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.12)] rounded-sm border border-slate-50 rotate-[4deg] group-hover:rotate-0 transition-all duration-500">
                <div className="w-64 h-80 overflow-hidden rounded-sm ring-1 ring-slate-100">
                  <img src={foto2} alt="Memória 2" className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-4 left-0 w-full text-center">
                  <p className="font-bold text-slate-300 italic text-[11px] tracking-[0.3em] uppercase">Meu Porto Seguro</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white shadow-xl rounded-2xl w-12 h-12 flex items-center justify-center text-xl group-hover:animate-bounce">
                🪄
              </div>
            </div>
          </div>

          {/* MENSAGEM FINAL: O CORAÇÃO DO SITE */}
          <div className="max-w-3xl mx-auto text-center space-y-10 relative">

            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-[1.1] tracking-tighter italic">
                "Você mudou a minha vida de uma forma que <span className="text-blue-600 not-italic">eu nunca imaginei</span>."
              </h2>
              <div className="flex justify-center gap-1">
                <div className="w-8 h-1 bg-blue-500 rounded-full"></div>
                <div className="w-2 h-1 bg-rose-400 rounded-full"></div>
              </div>
            </div>

            <p className="text-base md:text-xl font-semibold text-slate-500 leading-relaxed italic px-4">
              Sou muito grato por você ser exatamente quem é. Eu te amo muito e desejo, de todo o meu coração, que possamos crescer ainda mais juntos.
            </p>

            {/* BOX DE FÉ: CRISTO NO CENTRO */}
            <div className="inline-block relative px-10 py-8 bg-white/60 backdrop-blur-xl rounded-[3rem] border border-white shadow-2xl transition-all hover:shadow-pink-100">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-5 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.4em]">Propósito</span>
              <p className="text-sm md:text-lg font-bold text-slate-700 leading-relaxed max-w-lg">
                Que Cristo nos guie, nos fortaleça e abençoe cada passo da nossa caminhada juntos.
              </p>
              <div className="mt-4 flex flex-col items-center gap-1 opacity-40">
                <span className="text-blue-500 font-black">✝️</span>
              </div>
            </div>

            {/* ASSINATURA */}
            <div className="pt-10 flex flex-col items-center gap-3">
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.6em]">
                Para minha eterna Debora • {new Date().getFullYear()}
              </p>
            </div>
          </div>

        </div>

        {/* Efeito de Glow Romântico Final */}
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-[#F8FAFC] to-transparent pointer-events-none"></div>
      </footer>
    </>
  );
};

export default Footer;