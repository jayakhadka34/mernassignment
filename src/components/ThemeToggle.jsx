import { useEffect, useState } from "react";
import { CiDark } from "react-icons/ci";
import { GoSun } from "react-icons/go";

export default function ThemeToggle(){
    const[isDark, setIsDark]=useState(()=>
      localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
  );


  useEffect(() => {
    const root = window.document.documentElement;
    if(isDark) root.classList.add('dark');
    else root.classList.remove('dark');

    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch(e){}
  }, [isDark]);

  
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      try {
        if(!localStorage.getItem('theme')) setIsDark(e.matches);
      } catch(e){}
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return (
    <button
      aria-pressed={isDark}
      onClick={() => setIsDark(v => !v)}
      className="inline-flex items-center gap-3  rounded-lg px-3 py-2 bg-gray-100 dark:bg-gray-800 transition"
      title="Toggle theme"
    >
      <span className="text-lg">{isDark ?<CiDark /> : <GoSun />}</span>
      <div className="relative w-10 h-5 rounded-full bg-white/60 dark:bg-white/20 p-1">
        <div
          className={`h-3 w-3 rounded-full bg-blue-500 shadow transform transition-transform ${isDark ? 'translate-x-5 bg-blue-400' : 'translate-x-0'}`}
        />
      </div>
    </button>
  );
}


    
