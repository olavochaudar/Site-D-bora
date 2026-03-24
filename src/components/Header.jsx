import React, { useState, useEffect } from 'react';

const Header = () => {
  const defaultFoto = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150";
  const [foto, setFoto] = useState(defaultFoto);

  useEffect(() => {
    const fotoSalva = localStorage.getItem('@agenda:foto-debora');
    if (fotoSalva) setFoto(fotoSalva);
  }, []);

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setFoto(base64String);
        localStorage.setItem('@agenda:foto-debora', base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    /* Removido o fundo da section externa para não "sujar" o vidro interno */
    <section className="sticky top-0 z-50 w-full px-4 py-3 bg-transparent">
      <div className="max-w-7xl mx-auto">

        {/* Header Principal: Agora com fundo mais cristalino e borda suave */}
        <div className="bg-white/70 backdrop-blur-md border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] rounded-[2.5rem] h-16 flex items-center justify-between px-8 transition-all duration-300 hover:bg-white/80">

          {/* Lado Esquerdo: LOGO */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200/50 transition-all duration-500 group-hover:rotate-6 group-hover:scale-105">
              <span className="text-white font-black text-xl italic">D</span>
            </div>
            <h1 className="text-lg font-black text-slate-800 tracking-tighter">
              Debora <span className="text-blue-500">Fedida</span>
            </h1>
          </div>

          {/* Centro: NAVEGAÇÃO */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-1">
              {['Matérias', 'Agenda', 'Tarefas'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="px-5 py-2 text-[11px] uppercase tracking-[0.2em] font-black text-slate-400 hover:text-blue-600 hover:bg-blue-50/50 rounded-full transition-all duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Lado Direito: PERFIL */}
          <div className="flex items-center gap-5 border-l border-slate-100 pl-6">
            <div className="hidden sm:flex flex-col items-end leading-none">
              <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1 animate-pulse">Online</span>
              <span className="text-xs font-black text-slate-700 tracking-tight">Débora</span>
            </div>

            {/* Componente de Foto */}
            <label className="relative cursor-pointer group active:scale-90 transition-all">
              <input type="file" className="hidden" accept="image/*" onChange={handleFotoChange} />

              <div className="relative w-11 h-11 rounded-2xl overflow-hidden ring-4 ring-white shadow-xl transition-all duration-500 group-hover:ring-blue-100">
                <img className="w-full h-full object-cover" src={foto} alt="Perfil" />
                <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                  <span className="text-[10px] text-white font-bold">Edit</span>
                </div>
              </div>

              {/* Status Dot */}
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white shadow-sm"></span>
              </span>
            </label>
          </div>
        </div>

        {/* NAVEGAÇÃO MOBILE */}
        <div className="flex md:hidden justify-center gap-6 mt-3 py-2.5 px-6 bg-white/60 backdrop-blur-lg rounded-full border border-white/40 shadow-sm overflow-x-auto no-scrollbar">
          {['Matérias', 'Agenda', 'Tarefas'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              {item}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Header;