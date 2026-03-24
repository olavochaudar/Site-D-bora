import React, { useState, useEffect } from 'react';

const Materias = () => {
  // --- INICIALIZAÇÃO DO LOCALSTORAGE ---
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('@StudyApp:MateriasV1');
    return saved ? JSON.parse(saved) : [];
  });

  const [newSubName, setNewSubName] = useState("");
  const [selectedSub, setSelectedSub] = useState(null);
  const [topicInput, setTopicInput] = useState("");

  // --- SALVAMENTO ---
  useEffect(() => {
    localStorage.setItem('@StudyApp:MateriasV1', JSON.stringify(subjects));
  }, [subjects]);

  // --- CÁLCULOS PARA O GRÁFICO DE DESEMPENHO ---
  const totalTopics = subjects.reduce((acc, sub) => acc + sub.topics.length, 0);
  const totalDone = subjects.reduce((acc, sub) => acc + sub.topics.filter(t => t.done).length, 0);
  const totalPending = totalTopics - totalDone;
  const globalPercent = totalTopics > 0 ? Math.round((totalDone / totalTopics) * 100) : 0;

  // Funções de Ação
  const addSubject = () => {
    if (!newSubName) return;
    const colors = ['bg-blue-500', 'bg-emerald-500', 'bg-violet-500', 'bg-pink-500', 'bg-amber-500'];
    const newSub = {
      id: Date.now(),
      name: newSubName,
      color: colors[subjects.length % colors.length],
      topics: []
    };
    setSubjects([...subjects, newSub]);
    setNewSubName("");
  };

  const addTopic = (subId) => {
    if (!topicInput) return;
    const updated = subjects.map(s => {
      if (s.id === subId) {
        return { ...s, topics: [...s.topics, { id: Date.now(), text: topicInput, done: false }] };
      }
      return s;
    });
    setSubjects(updated);
    setTopicInput("");
  };

  const toggleTopic = (subId, topicId) => {
    const updated = subjects.map(s => {
      if (s.id === subId) {
        const newTopics = s.topics.map(t => t.id === topicId ? { ...t, done: !t.done } : t);
        return { ...s, topics: newTopics };
      }
      return s;
    });
    setSubjects(updated);
  };

  const deleteSubject = (id) => {
    if (window.confirm("Excluir esta matéria apagará todo o progresso dela. Continuar?")) {
      setSubjects(subjects.filter(s => s.id !== id));
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;900&display=swap');
        .font-outfit { font-family: 'Outfit', sans-serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* AJUSTE AQUI: pb-40 adiciona o espaçamento generoso no final com o footer */}
      <section className="min-h-screen bg-[#F8FAFC] pt-8 pb-40 px-4 font-outfit text-slate-800 flex flex-col items-center">

        {/* --- DASHBOARD DE DESEMPENHO --- */}
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="md:col-span-1 bg-white p-6 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-white flex flex-col items-center justify-center relative overflow-hidden">
            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-4">Domínio de Conteúdo</span>
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-50" />
                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent"
                  strokeDasharray={364} strokeDashoffset={364 - (364 * globalPercent) / 100}
                  strokeLinecap="round" className="text-blue-600 transition-all duration-1000" />
              </svg>
              <span className="absolute text-2xl font-black text-slate-800">{globalPercent}%</span>
            </div>
          </div>

          <div className="md:col-span-2 bg-slate-900 rounded-[2.5rem] p-8 text-white flex flex-col justify-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-8 opacity-10 text-6xl">📊</div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Status Total das Matérias</h3>
            <div className="flex gap-8">
              <div>
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Realizado</p>
                <p className="text-4xl font-black italic">{totalDone}</p>
                <p className="text-[9px] text-slate-500 font-bold mt-1">Tópicos Concluídos</p>
              </div>
              <div className="w-px h-16 bg-white/10"></div>
              <div>
                <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-1">Pendente</p>
                <p className="text-4xl font-black italic text-rose-100">{totalPending}</p>
                <p className="text-[9px] text-slate-500 font-bold mt-1">Ainda não estudado</p>
              </div>
            </div>
          </div>
        </div>

        {/* HEADER DE ADIÇÃO */}
        <div className="w-full max-w-5xl flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight tracking-tighter italic">Minhas <span className="text-blue-600 tracking-normal not-italic">Disciplinas</span></h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Gestão Individual de Conteúdo</p>
          </div>
          <div className="flex gap-2 bg-white p-2 rounded-[2rem] shadow-sm border border-slate-100 w-full md:w-auto">
            <input
              placeholder="Nome da matéria..."
              value={newSubName}
              onChange={(e) => setNewSubName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addSubject()}
              className="bg-transparent px-4 py-2 text-xs font-bold outline-none flex-1 md:w-48"
            />
            <button onClick={addSubject} className="bg-blue-600 text-white px-6 py-2 rounded-2xl text-[10px] font-black shadow-lg shadow-blue-100 active:scale-95 transition-all">
              CRIAR
            </button>
          </div>
        </div>

        {/* GRID DE MATÉRIAS */}
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map(sub => {
            const sDone = sub.topics.filter(t => t.done).length;
            const sTotal = sub.topics.length;
            const sPercent = sTotal > 0 ? Math.round((sDone / sTotal) * 100) : 0;
            return (
              <div key={sub.id} className="bg-white rounded-[2.5rem] p-6 border border-slate-50 shadow-xl shadow-slate-200/40 flex flex-col group hover:-translate-y-1 transition-all">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-10 h-10 ${sub.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                    <span className="text-sm font-black italic">{sub.name.substring(0, 2).toUpperCase()}</span>
                  </div>
                  <button onClick={() => deleteSubject(sub.id)} className="text-slate-200 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all text-xs">✕</button>
                </div>
                <h3 className="text-lg font-black text-slate-800 mb-1">{sub.name}</h3>
                <div className="mb-6">
                  <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">
                    <span>Progresso</span>
                    <span className="text-blue-600">{sPercent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                    <div className={`h-full ${sub.color} transition-all duration-700`} style={{ width: `${sPercent}%` }}></div>
                  </div>
                </div>
                <div className="flex gap-2 mb-4 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
                  <input
                    placeholder="Novo tópico..."
                    value={selectedSub === sub.id ? topicInput : ""}
                    onFocus={() => setSelectedSub(sub.id)}
                    onChange={(e) => setTopicInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addTopic(sub.id)}
                    className="flex-1 bg-transparent px-3 py-2 text-[10px] font-bold text-slate-600 outline-none"
                  />
                  <button onClick={() => addTopic(sub.id)} className="bg-slate-800 text-white w-8 h-8 rounded-xl font-bold flex items-center justify-center">+</button>
                </div>
                <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1 no-scrollbar">
                  {sub.topics.length === 0 ? (
                    <p className="text-[10px] text-slate-300 font-bold italic py-4 text-center">Nenhum conteúdo listado</p>
                  ) : (
                    sub.topics.map(topic => (
                      <div key={topic.id} onClick={() => toggleTopic(sub.id, topic.id)} className={`flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-pointer ${topic.done ? 'bg-emerald-50/50 border-transparent opacity-50' : 'bg-white border-slate-50 shadow-sm'}`}>
                        <div className={`w-4 h-4 rounded-lg border-2 flex items-center justify-center transition-all ${topic.done ? 'bg-emerald-500 border-transparent text-white' : 'border-slate-200'}`}>
                          {topic.done && <span className="text-[8px] font-bold">✓</span>}
                        </div>
                        <span className={`text-[11px] font-bold ${topic.done ? 'text-slate-300 line-through' : 'text-slate-600'}`}>{topic.text}</span>
                      </div>
                    ))
                  )}
                </div>
                <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
                  <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{sTotal - sDone} Restantes</span>
                  {sPercent === 100 && <span className="text-[9px] font-black text-emerald-500 uppercase">Zeradão! 💎</span>}
                </div>
              </div>
            );
          })}
        </div>

        {subjects.length === 0 && (
          <div className="mt-20 text-center opacity-30">
            <div className="text-5xl mb-4">📚</div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Nenhuma matéria planejada</p>
          </div>
        )}

      </section>
    </>
  );
};

export default Materias;