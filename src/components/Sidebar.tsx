import { Coffee, Terminal, Code2, GraduationCap } from "lucide-react";
import { motion } from "motion/react";

interface SidebarProps {
  currentLanguage: string;
  onSetLanguage: (lang: string) => void;
}

const languages = [
  { id: "Python", icon: Terminal, color: "text-blue-400", bg: "bg-blue-600/10", border: "border-blue-600/20", dot: "bg-blue-500" },
  { id: "Java", icon: Coffee, color: "text-orange-400", bg: "bg-orange-600/10", border: "border-orange-600/20", dot: "bg-orange-500" },
  { id: "HTML", icon: Code2, color: "text-red-400", bg: "bg-red-600/10", border: "border-red-600/20", dot: "bg-red-500" },
];

export default function Sidebar({ currentLanguage, onSetLanguage }: SidebarProps) {
  return (
    <div className="w-64 h-full bg-slate-900/50 border-r border-slate-800 flex flex-col shrink-0">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/20">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-sans font-bold text-xl tracking-tight text-white uppercase">CodeMaster</h1>
        </div>

        <nav className="space-y-2">
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
            Learning Path
          </p>
          {languages.map((lang) => (
            <button
              key={lang.id}
              id={`btn-${lang.id}`}
              onClick={() => onSetLanguage(lang.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group border ${
                currentLanguage === lang.id
                  ? `${lang.bg} ${lang.color} ${lang.border} font-medium`
                  : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-slate-100"
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${currentLanguage === lang.id ? lang.dot : "bg-slate-700 group-hover:bg-slate-500"}`} />
              <lang.icon className={`w-5 h-5 ${currentLanguage === lang.id ? lang.color : "text-slate-500 group-hover:text-slate-300"}`} />
              <span className="font-sans">{lang.id}</span>
              {currentLanguage === lang.id && (
                <motion.div
                  layoutId="active-indicator"
                  className="ml-auto w-1 h-4 bg-white/20 rounded-full"
                />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
          <div className="text-[10px] uppercase font-bold text-slate-500 mb-2 tracking-widest">Progress</div>
          <div className="flex items-end justify-between mb-2 focus:ring-0">
            <div className="text-xl font-bold text-white leading-none">-</div>
            <div className="text-[10px] text-slate-400">-</div>
          </div>
          <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "0%" }}
              className="h-full bg-blue-500" 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
