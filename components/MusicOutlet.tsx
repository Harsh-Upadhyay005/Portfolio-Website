"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// Keep the audio element mounted across navigation while the full controls live on /music.
export const MusicTarget = createContext<HTMLDivElement | null>(null);
const Register = createContext<(node: HTMLDivElement | null) => void>(() => {});

export function MusicOutletProvider({ children }: { children: ReactNode }) {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  return <Register.Provider value={setNode}>
    <MusicTarget.Provider value={node}>{children}</MusicTarget.Provider>
  </Register.Provider>;
}

export function MusicOutlet() {
  const register = useContext(Register);
  return <div ref={register}/>;
}
