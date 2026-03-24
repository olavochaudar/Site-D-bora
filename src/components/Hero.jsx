import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [tasks, setTasks] = useState([]);
  const [inputTask, setInputTask] = useState("");
  const [inputTime, setInputTime] = useState("");
  const [priority, setPriority] = useState("Média");
  const [mood, setMood] = useState("😊");

  // LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('@StudyApp:UltraCompactV3');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('@StudyApp:UltraCompactV3', JSON.stringify(tasks));
  }, [tasks]);

  // Funções de Drag & Drop
  const onDragStart = (e, id) => e.dataTransfer.setData("taskId", id);
  const onDragOver = (e) => e.preventDefault();
  const onDrop = (e, targetStatus) => {
    const id = e.dataTransfer.getData("taskId");
    setTasks(tasks.map(t => t.id.toString() === id ? { ...t, done: targetStatus } : t));
  };

  const addTask = () => {
    if (!inputTask) return;
    const newTask = {
      id: Date.now(),
      date: selectedDate,
      title: inputTask,
      time: inputTime || "--:--",
      priority,
      done: false
    };
    setTasks([...tasks, newTask]);
    setInputTask(""); setInputTime("");
  };

  const dailyTasks = tasks.filter(t => t.date === selectedDate);
  const todo = dailyTasks.filter(t => !t.done);
  const done = dailyTasks.filter(t => t.done);
  const progress = dailyTasks.length > 0 ? Math.round((done.length / dailyTasks.length) * 100) : 0;

  const getDays = () => {
    const days = [];
    for (let i = -3; i <= 3; i++) {
      const d = new Date(); d.setDate(d.getDate() + i);
      days.push({ full: d.toISOString().split('T')[0], num: d.getDate(), label: d.toLocaleDateString('pt-BR', { weekday: 'short' }).toUpperCase() });
    }
    return days;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;900&display=swap');
        .font-outfit { font-family: 'Outfit', sans-serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      <section className="min-h-screen bg-[#F7F9FC] py-6 px-4 font-outfit text-slate-800 flex flex-col items-center transition-all">

        {/* TOP BAR: MINIMALISTA */}
        <div className="w-full max-w-5xl flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
          <div className="flex items-center gap-4 bg-white p-2 pr-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-blue-100">💎</div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Status do Dia</p>
              <p className="text-xs font-bold text-slate-600">
                {todo.length > 0 ? `Você tem ${todo.length} pendências` : "Tudo limpo por aqui! ✨"}
              </p>
            </div>
          </div>

          {/* CALENDÁRIO COMPACTO */}
          <div className="flex gap-1 p-1 bg-white rounded-2xl border border-slate-100 shadow-sm">
            {getDays().map((day) => (
              <button key={day.full} onClick={() => setSelectedDate(day.full)}
                className={`flex flex-col items-center justify-center w-10 py-2 rounded-xl transition-all ${selectedDate === day.full ? 'bg-blue-600 text-white shadow-md scale-105' : 'text-slate-400 hover:bg-slate-50'}`}>
                <span className="text-[7px] font-bold mb-0.5">{day.label.replace('.', '')}</span>
                <span className="text-xs font-black">{day.num}</span>
              </button>
            ))}
          </div>

          {/* MOOD PICKER */}
          <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-2">
            <span className="text-[9px] font-bold text-slate-400 uppercase px-2">Mood:</span>
            {["😊", "🔥", "📚", "😴"].map(m => (
              <button key={m} onClick={() => setMood(m)} className={`text-sm p-1 rounded-lg transition-all ${mood === m ? 'bg-blue-50 scale-110' : 'opacity-40 hover:opacity-100'}`}>{m}</button>
            ))}
          </div>
        </div>

        {/* ÁREA DE RESUMO (DESCRIÇÃO DOS AFAZERES) */}
        <div className="w-full max-w-5xl mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 bg-gradient-to-r from-blue-600 to-blue-500 p-6 rounded-[2.5rem] text-white shadow-xl shadow-blue-100 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-lg font-bold mb-1">Resumo de Hoje {mood}</h2>
              <p className="text-xs text-blue-100 font-medium max-w-md leading-relaxed">
                Hoje o foco está em <span className="text-white font-black underline">{todo.length > 0 ? todo[0].title : "planejar"}</span>.
                Seu progresso atual é de {progress}%. Mantenha a constância!
              </p>
            </div>
            <div className="absolute -right-4 -bottom-4 text-8xl opacity-10 rotate-12">📝</div>
          </div>

          <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-center text-center">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Meta Batida</p>
            <p className="text-3xl font-black text-blue-600">{progress}%</p>
            <div className="w-full h-1.5 bg-slate-100 rounded-full mt-3 overflow-hidden">
              <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        </div>

        {/* INPUT DE TAREFA SLIM */}
        <div className="w-full max-w-5xl bg-white p-2 rounded-[2rem] shadow-sm border border-slate-100 mb-8 flex flex-wrap md:flex-nowrap items-center gap-2">
          <input placeholder="Nova tarefa..." value={inputTask} onChange={(e) => setInputTask(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addTask()}
            className="flex-1 bg-transparent px-4 py-2 text-xs font-bold outline-none border-none placeholder-slate-300" />

          <input type="time" value={inputTime} onChange={(e) => setInputTime(e.target.value)}
            className="bg-slate-50 px-3 py-2 rounded-xl text-[10px] font-black text-slate-500 outline-none border-none" />

          <select value={priority} onChange={(e) => setPriority(e.target.value)}
            className="bg-slate-50 px-3 py-2 rounded-xl text-[10px] font-black text-slate-500 outline-none border-none cursor-pointer">
            <option>Alta</option><option>Média</option><option>Baixa</option>
          </select>

          <button onClick={addTask} className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-[10px] font-black hover:bg-blue-700 transition-all shadow-md shadow-blue-100">ADICIONAR</button>
        </div>

        {/* DRAG & DROP COLUMNS */}
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* COLUNA A FAZER */}
          <div onDragOver={onDragOver} onDrop={(e) => onDrop(e, false)} className="bg-slate-200/30 rounded-[2.5rem] p-6 min-h-[300px] border border-dashed border-slate-200">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 px-2 flex justify-between">
              <span>Pendentes</span> <span>{todo.length}</span>
            </h3>
            <div className="space-y-3">
              {todo.map(t => (
                <div key={t.id} draggable onDragStart={(e) => onDragStart(e, t.id)}
                  className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group cursor-grab active:grabbing hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <div className={`w-1.5 h-1.5 rounded-full ${t.priority === 'Alta' ? 'bg-rose-500' : t.priority === 'Baixa' ? 'bg-blue-400' : 'bg-orange-400'}`}></div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-700">{t.title}</p>
                      <p className="text-[9px] font-black text-slate-300 uppercase">{t.time}</p>
                    </div>
                  </div>
                  <button onClick={() => setTasks(tasks.filter(x => x.id !== t.id))} className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-400 transition-all">✕</button>
                </div>
              ))}
            </div>
          </div>

          {/* COLUNA CONCLUÍDAS */}
          <div onDragOver={onDragOver} onDrop={(e) => onDrop(e, true)} className="bg-blue-50/50 rounded-[2.5rem] p-6 min-h-[300px] border border-blue-100/50">
            <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-6 px-2 flex justify-between">
              <span>Concluídas</span> <span>{done.length}</span>
            </h3>
            <div className="space-y-3">
              {done.map(t => (
                <div key={t.id} draggable onDragStart={(e) => onDragStart(e, t.id)}
                  className="bg-white/60 p-4 rounded-3xl border border-blue-50 shadow-sm flex items-center justify-between group cursor-grab opacity-60 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-[8px] text-white font-bold">✓</div>
                    <p className="text-[11px] font-bold text-slate-400 line-through">{t.title}</p>
                  </div>
                  <button onClick={() => setTasks(tasks.filter(x => x.id !== t.id))} className="text-blue-200 hover:text-red-400 transition-all">✕</button>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>
    </>
  );
};

export default Hero;