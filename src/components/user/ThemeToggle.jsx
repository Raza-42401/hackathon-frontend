'use client';

import { FiMoon, FiSun } from 'react-icons/fi';
import {useStore }from '../../store/store'; // agar aapne default export kiya hai
// agar named export kiya tha -> import { useStore } from '@/store/store';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useStore();

  return (
    <button onClick={toggleTheme} className="text-xl text-black">
      {theme === 'light' ? <FiSun /> : <FiMoon />}
    </button>
  );
}
