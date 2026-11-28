import {useEffect,useState} from 'react';

export default function ThemeToggle(){
  const [theme,setTheme]=useState<'dark'|'light'>(()=>{
    try { return localStorage.getItem('circuit-lens-theme')==='light'?'light':'dark'; }
    catch { return 'dark'; }
  });
  useEffect(()=>{
    document.documentElement.dataset.theme=theme;
    try { localStorage.setItem('circuit-lens-theme',theme); } catch { /* Theme still works without storage. */ }
  },[theme]);
  return <button className="theme-toggle" type="button" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={`Switch to ${theme==='dark'?'light':'dark'} mode`} title={`Switch to ${theme==='dark'?'light':'dark'} mode`}><span aria-hidden="true">{theme==='dark'?'☀':'☾'}</span><span>{theme==='dark'?'Light mode':'Dark mode'}</span></button>;
}
